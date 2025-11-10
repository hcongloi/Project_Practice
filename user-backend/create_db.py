from app.email_models import Base as EmailBase
from app.models import Base as UserBase
from app.database import engine, testEngine

# ✅ Tạo bảng cho DB chính
UserBase.metadata.create_all(bind=engine)
EmailBase.metadata.create_all(bind=engine)

# ✅ Tạo bảng cho DB test
UserBase.metadata.create_all(bind=testEngine)
EmailBase.metadata.create_all(bind=testEngine)

print("✅ Databases created successfully!")
