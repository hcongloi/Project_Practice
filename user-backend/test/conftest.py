import pytest, pytest_asyncio
from httpx import AsyncClient, ASGITransport
from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker
from sqlalchemy_utils import database_exists, create_database, drop_database


from app.main import app
from app.database import Base, get_db
from app.config import settings
from app.models import User, UserRole
from app.email_models import EmailTemplate
from app.crud import get_password_hash

TEST_DATABASE_URL = settings.DATABASE_URL_TEST

@pytest.fixture(scope="session")
def test_db_engine():
    if not database_exists(TEST_DATABASE_URL):
        create_database(TEST_DATABASE_URL)
        
    engine = create_engine(TEST_DATABASE_URL)
    Base.metadata.create_all(engine)
        
    yield engine
    
    Base.metadata.drop_all(engine)
    engine.dispose()
        

@pytest.fixture(scope="function")
def session(test_db_engine):
    
    connection = test_db_engine.connect()
    transaction = connection.begin()
    TestingSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=connection)
    db = TestingSessionLocal()
    
    app.dependency_overrides[get_db] = lambda:db
    
    yield db
    db.close()
    transaction.rollback()
    connection.close()
    app.dependency_overrides.clear()
    
@pytest_asyncio.fixture(scope="function")
async def client(session):
    transport = ASGITransport(app=app)
    async with AsyncClient(transport=transport, base_url="http://test") as ac:
        yield ac
    
@pytest_asyncio.fixture(scope="function")
async def admin_auth(client: AsyncClient, session):
    #create user with role admin
    admin_user = User(
        username="test_admin",
        email="test_admin@gmail.com",
        hashed_password = get_password_hash("testadmin123"),
        role=UserRole.ADMIN
    )
    session.add(admin_user)
    session.commit()
    session.refresh(admin_user)
    
    #login to get token by user with role admin
    response = await client.post(
        "/login",
        data={"username": "test_admin", "password": "testadmin123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"}
    )
    assert response.status_code == 200
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}    

@pytest_asyncio.fixture(scope="function")
async def user_auth(client: AsyncClient, session):
    #create user with role user
    ex_user = User(
        username="test_user",
        email="test_user@gail.com",
        hashed_password = get_password_hash("testuser123"),
        role=UserRole.USER
    )
    session.add(ex_user)
    session.commit()
    session.refresh(ex_user)
    
    #login to get token by user with role user
    response = await client.post(
        "/login",
        data={"username": "test_user", "password": "testuser123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"}
    )
    assert response.status_code == 200
    token = response.json()["access_token"]
    return {"Authorization": f"Bearer {token}"}    

@pytest_asyncio.fixture(scope="function")
def create_default_email(session):
    templates_data = [
        {
            "name": "user_verification",
            "subject": "",
            "body": ""
        },
        {
            "name": "password_reset",
            "subject": "",
            "body": ""
        }
    ]
    for data in templates_data:
        template = EmailTemplate(**data)
        session.add(template)
        session.commit()