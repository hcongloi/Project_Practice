# tests/test_api.py
import pytest
from httpx import AsyncClient
from sqlalchemy.orm import Session
from app.models import User, UserRole
from app.email_models import EmailTemplate
from app.crud import get_password_hash


# ---------- REGISTER ----------
@pytest.mark.asyncio
async def test_register_user_success(client: AsyncClient, session: Session):
    response = await client.post(
        "/register",
        json={
            "username": "test_new_user",
            "email": "test_new_user@gmail.com",
            "password": "testnewuser123"
        }
    )
    assert response.status_code == 201
    data = response.json()
    assert data["username"] == "test_new_user"
    assert data["email"] == "test_new_user@gmail.com"
    assert data["role"] == "user"

    user_in_db = session.query(User).filter(User.username == "test_new_user").first()
    assert user_in_db is not None
    assert user_in_db.email == "test_new_user@gmail.com"
    assert user_in_db.role == UserRole.USER


# ---------- LOGIN ----------
@pytest.mark.asyncio
async def test_login_success(client: AsyncClient, session: Session):
    user = User(
        username="login_user",
        email="login_user@gmail.com",
        hashed_password=get_password_hash("loginuser123")
    )
    session.add(user)
    session.commit()
    session.refresh(user)

    response = await client.post(
        "/login",
        data={"username": "login_user", "password": "loginuser123"},
        headers={"Content-Type": "application/x-www-form-urlencoded"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"


# ---------- USER CRUD ----------
@pytest.mark.asyncio
async def test_get_users_authorized(client: AsyncClient, session: Session, admin_auth):
    response = await client.get("/users/", headers=admin_auth)
    assert response.status_code in [200, 204]


@pytest.mark.asyncio
async def test_get_users_unauthorized(client: AsyncClient):
    response = await client.get("/users/")
    assert response.status_code == 401


@pytest.mark.asyncio
async def test_update_user_forbidden(client: AsyncClient, session: Session, admin_auth):
    new_user = User(
        username="other_user",
        email="other_user@gmail.com",
        hashed_password=get_password_hash("otherpass")
    )
    session.add(new_user)
    session.commit()
    session.refresh(new_user)

    update_data = {"username": "hacker_try"}
    response = await client.put(
        f"/users/{new_user.id}", json=update_data, headers=admin_auth
    )
    assert response.status_code == 403


# ---------- EMAIL TEMPLATE MANAGEMENT ----------
@pytest.mark.asyncio
async def test_create_email_template_success(client: AsyncClient, session: Session, admin_auth):
    response = await client.post(
        "/email-templates/",
        json={"name": "welcome_template", "subject": "Welcome", "body": "Hello user!"},
        headers=admin_auth
    )
    assert response.status_code == 201
    data = response.json()
    assert data["name"] == "welcome_template"
    assert data["subject"] == "Welcome"

    template_in_db = session.query(EmailTemplate).filter_by(name="welcome_template").first()
    assert template_in_db is not None


@pytest.mark.asyncio
async def test_get_all_email_templates(client: AsyncClient, session: Session, admin_auth):
    # Add one template before calling
    template = EmailTemplate(name="test_tmpl", subject="Hi", body="Test Body")
    session.add(template)
    session.commit()
    session.refresh(template)

    response = await client.get("/email-templates/", headers=admin_auth)
    assert response.status_code == 200
    assert isinstance(response.json(), list)
    assert any(t["name"] == "test_tmpl" for t in response.json())


@pytest.mark.asyncio
async def test_update_email_template(client: AsyncClient, session: Session, admin_auth):
    template = EmailTemplate(name="update_tmpl", subject="Old", body="Body")
    session.add(template)
    session.commit()
    session.refresh(template)

    response = await client.put(
        f"/email-templates/{template.name}",
        json={"subject": "Updated subject", "body": "Updated body"},
        headers=admin_auth
    )
    assert response.status_code == 200
    data = response.json()
    assert data["subject"] == "Updated subject"


@pytest.mark.asyncio
async def test_delete_email_template(client: AsyncClient, session: Session, admin_auth):
    template = EmailTemplate(name="delete_tmpl", subject="Delete", body="Body")
    session.add(template)
    session.commit()
    session.refresh(template)

    response = await client.delete(f"/email-templates/{template.name}", headers=admin_auth)
    assert response.status_code == 204
    assert session.query(EmailTemplate).filter_by(name="delete_tmpl").first() is None
