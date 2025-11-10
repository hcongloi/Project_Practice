from fastapi import FastAPI, Depends, HTTPException, status, BackgroundTasks, Request, Body
from fastapi.security import OAuth2PasswordRequestForm
from sqlalchemy.orm import Session
from typing import List, Optional
from datetime import timedelta
from . import schemas, models, database, crud, auth, email_utils, email_router, email_models
from .database import get_db, engine
from .config import settings
from fastapi.middleware.cors import CORSMiddleware

app = FastAPI(
    title="User Management API",
    description="API for managing users with CRUD operations",
    version="1.0.0"
)

origins = [
    "http://localhost:5173",
    "http://127.0.0.1:5173",
]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,          # allow specific origins
    allow_credentials=True,
    allow_methods=["*"],            # allow all HTTP methods (GET, POST, etc.)
    allow_headers=["*"],            # allow all headers
)

app.include_router(email_router.router)


@app.get("/ping")
def ping():
    return {"status": "ok"}

models.Base.metadata.create_all(bind=database.engine)
models.Base.metadata.create_all(bind=database.testEngine)


@app.post("/users/", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED, tags=["Users"])
def create_user(
    user: schemas.UserCreate, 
    db: Session = Depends(get_db), 
    current_user: models.User = Depends(auth.get_current_user)):
    
    if not current_user:
        raise HTTPException(status_code=403, detail="Not authorized to create users")
    
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=400, detail="Email already registered")
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=400, detail="Username already taken")
    return crud.create_user(db=db, user=user)

@app.get("/users/{user_id}", response_model=schemas.UserOut, tags=["Users"])
def read_user(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if not current_user:
        raise HTTPException(status_code=403, detail="Not authorized to view users")
    
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@app.get("/users/{user_id}", response_model=schemas.UserInDB, tags=["Users"])
def read_user_in_db(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if not current_user:
        raise HTTPException(status_code=403, detail="Not authorized to view users")
    db_user = crud.get_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@app.get("/users/", response_model=List[schemas.UserOut], tags=["Users"])
def read_users(skip: int = 0, limit: int = 100, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if not current_user:
        raise HTTPException(status_code=403, detail="Not authorized to view users")
    users = crud.get_users(db, skip=skip, limit=limit)
    return users


@app.put("/users/{user_id}", response_model=schemas.UserOut, tags=["Users"])
def update_user(
    user_id: int, 
    user_update: schemas.UserUpdate, 
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.get_current_user)):
        
    if current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to update this user")
    db_user = crud.update_user(db, user_id=user_id, user_update=user_update)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user

@app.delete("/users/{user_id}", response_model=schemas.UserOut, tags=["Users"])
def delete_user(user_id: int, db: Session = Depends(get_db), current_user: models.User = Depends(auth.get_current_user)):
    if current_user.id != user_id:
        raise HTTPException(status_code=403, detail="Not authorized to delete this user")
    db_user = crud.delete_user(db, user_id=user_id)
    if db_user is None:
        raise HTTPException(status_code=404, detail="User not found")
    return db_user


@app.post("/register", response_model=schemas.UserOut, status_code=status.HTTP_201_CREATED, tags=["Authentication"])
async def register_user(
    user: schemas.UserCreate, 
    background_tasks: BackgroundTasks,
    request: Request,
    db: Session = Depends(get_db)):
    
    # if user.role and user.role != models.UserRole.USER:
    #     raise HTTPException(status_code=status.HTTP_403_FORBIDDEN, detail="Cannot register with elevated roles")
    db_user = crud.get_user_by_email(db, email=user.email)
    if db_user:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email already registered")
    db_user = crud.get_user_by_username(db, username=user.username)
    if db_user:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Username already taken")
    db_user =  crud.create_user(db=db, user=user)

    try:
        verifycation_token = auth.create_email_token({"user_id": db_user.id, "purpose": "user_verification"})
        # base_url = str(request.base_url).rstrip("/")
        # verification_link = f"{base_url}/verify-email?token={verifycation_token}"
        verification_link = f"http://localhost:3000/verify-email?token={verifycation_token}"
        
        await email_utils.send_templated_email(
            "user_verification",  
            db_user.email,        
            {                     
                "username": db_user.username,
                "verification_link": verification_link
            },
            db,                   
            background_tasks      
        )
    except ValueError as ve:
        print(f"Failed to send verification email: {str(ve)}")
    except Exception as e:
        print(f"Error sending verification email: {str(e)}")
    return db_user

@app.post("/login", response_model=schemas.Token, tags=["Authentication"])
async def login_for_access_token(form_data: OAuth2PasswordRequestForm = Depends(), db: Session = Depends(get_db)):
    user = crud.get_user_by_username(db, username=form_data.username)
    if not user or not crud.verify_password(form_data.password, user.hashed_password):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Incorrect username or password",
            headers={"WWW-Authenticate": "Bearer"},
        )
    access_token_expires = timedelta(minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES)
    access_token = auth.create_access_token(
        data={"sub": user.username}, expires_delta=access_token_expires
    )
    return {"access_token": access_token, "token_type": "bearer"}

@app.get("/users/me/", response_model=schemas.UserOut, tags=["Authentication"])
async def read_users_me(current_user: models.User = Depends(auth.get_current_user)):
    return current_user 

@app.post("/verify-email", tags=["Authentication"], status_code=status.HTTP_200_OK)
async def verify_email(
    data: dict = Body(...),
    db: Session = Depends(get_db)):
    
    token = data.get("token")
    
    if not token:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Token are required",
        )
    try:
        user_id = auth.verify_email_token(token, "user_verification")

        user = crud.get_user(db, user_id=user_id)
        if not user:
            raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

        if user.is_verified:
            return {"message": "Email already verified"}

        user.is_verified = True
        db.commit()
        return {"message": "Email verified successfully"}

    except auth.HTTPException as te:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(te))

    
@app.post("/request-password-reset", tags=["Authentication"], status_code=status.HTTP_200_OK)
async def request_password_reset(
    # email: schemas.EmailStr,
    background_tasks: BackgroundTasks,
    # request: Request,
    data: dict = Body(...),
    db: Session = Depends(get_db)):
    
    email = data.get("email")
    
    if not email:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Email are required",
        )
    
    
    user = crud.get_user_by_email(db, email=email)
    if not user:
        return {"message": "If the email is registered, a password reset link has been sent."}
    
    try:
        reset_token = auth.create_email_token({"user_id": user.id, "purpose": "password_reset"})
        # base_url = str(request.base_url).rstrip("/")
        # reset_link = f"{base_url}/reset-password?token={reset_token}"
        reset_link = f"http://localhost:3000/reset-password?token={reset_token}"
        
        await email_utils.send_templated_email(
            "password_reset",  
            user.email,        
            {                  
                "username": user.username,
                "reset_link": reset_link
            },
            db,               
            background_tasks 
        )
    except ValueError as ve:
        print(f"Failed to send password reset email: {str(ve)}")
    except Exception as e:
        print(f"Error sending password reset email: {str(e)}")
    return {"message": "If the email is registered, a password reset link has been sent."}


@app.post("/reset-password", tags=["Authentication"], status_code=status.HTTP_200_OK)
async def reset_password(
    data: dict = Body(...),
    db: Session = Depends(get_db)):
    
    token = data.get("token")
    new_password = data.get("new_password")
    
    if not token or not new_password:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail="Token and new password are required",
        )
    
    user_id = auth.verify_email_token(token, "password_reset")
    user = crud.get_user(db, user_id=user_id)
    if not user:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="User not found")

    user_update = schemas.UserUpdate(password=new_password)
    update_user = crud.update_user(db, user_id=user.id, user_update=user_update)
    if not update_user:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail="Failed to update password")
    return {"message": "Password reset successfully"}