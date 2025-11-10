from sqlalchemy import create_engine
from sqlalchemy.orm import sessionmaker, declarative_base

# import os
from .config import settings
from dotenv import load_dotenv
load_dotenv()

# DATABASE_URL = os.getenv("DATABASE_URL")
DATABASE_URL = settings.DATABASE_URL
DATABASE_URL_TEST = settings.DATABASE_URL_TEST

engine = create_engine(DATABASE_URL)
SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

testEngine = create_engine(DATABASE_URL_TEST)
TestSessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=testEngine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
def get_db_test():
    db_test = TestSessionLocal()
    try:
        yield db_test
    finally:
        db_test.close()