from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import Optional, Dict, Any
from datetime import datetime

class EmailTemplateBase(BaseModel):
    name: str = Field(..., description="Name of the email template", min_length=1)
    subject: str = Field(..., description="Subject of the email", min_length=1)
    body: str = Field(..., description="Body of the email template", min_length=1)
    
class EmailTemplateCreate(EmailTemplateBase):
    pass

class EmailTemplateUpdate(BaseModel):
    name: str | None = None
    subject: str | None = None
    body: str | None = None
    
class EmailTemplateOut(EmailTemplateBase):
    id: int
    status: bool
    created_at: datetime
    updated_at: Optional[datetime] = None

    model_config = ConfigDict(from_attributes=True)

        
class EmailTestRequest(BaseModel):
    template_name: str = Field(..., description="Name of the email template to use", min_length=1)
    recipient: EmailStr = Field(..., description="Recipient email address")
    # variables: Optional[Dict[str, Any]] = Field(default_factory=dict, description="Variables to populate the template")
    
class EmailLogBase(BaseModel):
    template_name: str
    recipient: EmailStr
    subject: str
    status: bool
    error_message: Optional[str] = None

class EmailLogOut(EmailLogBase):
    id: int
    sent_at: datetime
    
    model_config = ConfigDict(from_attributes=True)
