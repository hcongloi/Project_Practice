from sqlalchemy import Column, Integer, String, DateTime, Boolean
from sqlalchemy.orm import declarative_base
from sqlalchemy import Enum
import enum
from datetime import datetime

Base = declarative_base()

class UserRole(enum.Enum):
    ADMIN = "admin"
    USER = "user"

class User(Base):
    __tablename__ = 'users'
    
    id = Column(Integer, primary_key=True, index=True)
    username = Column(String(255), unique=True, index=True, nullable=False)
    email = Column(String(255), unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    created_at = Column(DateTime, default=datetime.utcnow)
    role = Column(
            Enum(UserRole, values_callable=lambda x: [e.value for e in x], name="userrole"),
            default=UserRole.USER,
            nullable=False
        )   
    is_verified = Column(Boolean, default=False, nullable=False)

    def __repr__(self):
        return f"<User(username={self.username}, email={self.email})>, role={self.role.value.lower()}"