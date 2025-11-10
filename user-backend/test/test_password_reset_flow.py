import pytest
from unittest.mock import patch
from app import auth, crud
from app.models import User
from app.crud import verify_password


@pytest.mark.asyncio
async def test_password_reset_flow(client, session):
    # 1️⃣ Tạo user có sẵn trong DB
    user = User(
        username="reset_user",
        email="reset_user@gmail.com",
        hashed_password=crud.get_password_hash("oldpassword123"),
        is_verified=True,
    )
    session.add(user)
    session.commit()
    session.refresh(user)

    # 2️⃣ Mock gửi email (không gửi thật)
    with patch("app.email_utils.send_templated_email", return_value=None):
        res = await client.post(
           f"/request-password-reset?email={user.email}",
        )
    assert res.status_code == 200
    assert res.json()["message"] == "If the email is registered, a password reset link has been sent."

    # 3️⃣ Giả lập token reset password
    token = auth.create_email_token(
        {"user_id": str(user.id), "purpose": "password_reset"}
    )

    # 4️⃣ Gửi request đổi mật khẩu (POST đúng method)
    new_password = "newpassword123"
    reset_res = await client.post(
        "/reset-password",
        json={"token": token, "new_password": new_password},
    )
    assert reset_res.status_code == 200
    assert reset_res.json()["message"] == "Password reset successfully"

    # 5️⃣ Kiểm tra mật khẩu đã đổi
    updated_user = session.query(User).filter_by(email="reset_user@gmail.com").first()
    assert verify_password(new_password, updated_user.hashed_password)
