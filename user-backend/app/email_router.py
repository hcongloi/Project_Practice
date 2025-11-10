from fastapi import APIRouter, BackgroundTasks, Depends, HTTPException, status
from sqlalchemy.orm import Session
from typing import List, Dict, Any

from . import models, email_schemas, email_crud, email_utils, auth, crud
from .database import get_db

router = APIRouter(
    prefix="/email-templates",
    tags=["Email Templates (Aadmin)"]
)

@router.post("/", response_model=email_schemas.EmailTemplateOut, status_code=status.HTTP_201_CREATED)
def create_email_template(
    template: email_schemas.EmailTemplateCreate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    db_template = email_crud.get_email_template(db, template.name)
    if db_template:
        raise HTTPException(status_code=status.HTTP_409_CONFLICT, detail="Email template with this name already exists")
    return email_crud.create_email_template(db, template)

@router.get("/", response_model=List[email_schemas.EmailTemplateOut])
def get_all_email_templates(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    return email_crud.get_email_templates(db, skip=skip, limit=limit)

@router.put("/{template_name}", response_model=email_schemas.EmailTemplateOut)
def update_email_template(
    template_name: str,
    template_update: email_schemas.EmailTemplateUpdate,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    db_template = email_crud.update_email_template(db, template_name, template_update)
    if not db_template:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Email template not found")
    return db_template

@router.delete("/{template_name}", status_code=status.HTTP_204_NO_CONTENT)
def delete_email_template(
    template_name: str,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    db_template = email_crud.delete_email_template(db, template_name)
    if not db_template:
        raise HTTPException(status_code=status.HTTP_404_NOT_FOUND, detail="Email template not found")
    return {"message": "Email template deleted successfully"}

@router.post("/send-test", status_code=status.HTTP_202_ACCEPTED)
async def send_test_email(
    email_request: email_schemas.EmailTestRequest,
    background_tasks: BackgroundTasks,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    try:
        # Get user by email
        user = crud.get_user_by_email(db, email=email_request.recipient)
        if not user:
            # Return success message anyway for security (don't reveal if email exists)
            return {"message": "If the email is registered, a password reset link has been sent"}
        
        # Generate token
        token = auth.create_email_token({
            "user_id": user.id, 
            "purpose": email_request.template_name
        })
        
        # Create token link
        if email_request.template_name == "user_verification": 
            token_link = f"http://localhost:3000/verify-email?token={token}"
            variables = {
                "username": user.username,
                "verification_link": token_link
            }
        else: 
            token_link = f"http://localhost:3000/reset-password?token={token}"
            variables = {
                "username": user.username,
                "reset_link": token_link
            }
        
        
        await email_utils.send_templated_email(
            email_request.template_name,
            email_request.recipient,
            variables,
            db,
            background_tasks
        )

        return {"message": "Email sending initiated"}
    except ValueError as ve:
        raise HTTPException(status_code=status.HTTP_400_BAD_REQUEST, detail=str(ve))
    except Exception as e:
        raise HTTPException(status_code=status.HTTP_500_INTERNAL_SERVER_ERROR, detail=f"Failed to initiate email sending: {e}")
    
@router.get("/logs/", response_model=List[email_schemas.EmailLogOut])
def get_email_logs(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db),
    current_user: models.User = Depends(auth.RoleChecker([models.UserRole.ADMIN]))
):
    return email_crud.get_email_logs(db, skip=skip, limit=limit)
