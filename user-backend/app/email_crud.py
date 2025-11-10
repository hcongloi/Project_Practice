from sqlalchemy.orm import Session
from .email_models import EmailLog, EmailTemplate
from .email_schemas import EmailTemplateCreate, EmailTemplateUpdate

def get_email_template(db: Session, template_name: str):
    return db.query(EmailTemplate).filter(EmailTemplate.name == template_name).first()

def get_email_templates(db: Session, skip: int = 0, limit: int = 100):
    return db.query(EmailTemplate).offset(skip).limit(limit).all()

def create_email_template(db: Session, template: EmailTemplateCreate):
    db_template = EmailTemplate(
        name=template.name,
        subject=template.subject,
        body=template.body,
        status=True
    )
    db.add(db_template)
    db.commit()
    db.refresh(db_template)
    return db_template

def update_email_template(db: Session, template_name: str, template_update: EmailTemplateUpdate):
    db_template = get_email_template(db, template_name)
    if not db_template:
        return None
    update_data = template_update.dict(exclude_unset=True)
    for key, value in update_data.items():
        setattr(db_template, key, value)
    db.commit()
    db.refresh(db_template)
    return db_template

def delete_email_template(db: Session, template_name: str):
    db_template = get_email_template(db, template_name)
    if not db_template:
        return None
    db.delete(db_template)
    db.commit()
    return db_template

def get_email_logs(db: Session, skip: int = 0, limit: int = 100):
    return db.query(EmailLog).offset(skip).limit(limit).all()