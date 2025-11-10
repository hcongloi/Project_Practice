import pytest
from unittest.mock import patch
from app import auth, crud
from app.models import User


@pytest.mark.asyncio
async def test_registration_and_email_verification(client, session):
    # 1️⃣ Đăng ký user mới
    with patch("app.email_utils.send_templated_email", return_value=None):
        response = await client.post(
            "/register",
            json={
                "username": "flow_user",
                "email": "flow_user@gmail.com",
                "password": "flowuser123",
            },
        )
    assert response.status_code == 201
    data = response.json()
    assert data["username"] == "flow_user"

    # 2️⃣ Kiểm tra user có trong DB và chưa verify
    db_user = session.query(User).filter_by(email="flow_user@gmail.com").first()
    assert db_user is not None
    assert db_user.is_verified is False

    # 3️⃣ Giả lập token xác thực email
    token = auth.create_email_token(
        {"user_id": str(db_user.id), "purpose": "email_verification"}
    )

    # 4️⃣ Gửi request verify email (GET với token)
    verify_res = await client.get(f"/verify-email?token={token}")
    assert verify_res.status_code == 200
    assert verify_res.json()["message"] == "Email verified successfully"

    # 5️⃣ Kiểm tra user đã verify
    db_user = session.query(User).filter_by(email="flow_user@gmail.com").first()
    assert db_user.is_verified is True
