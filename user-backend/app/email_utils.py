import aiosmtplib
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from jinja2 import Template, Environment, FileSystemLoader, select_autoescape
from fastapi import BackgroundTasks
from sqlalchemy.orm import Session
from datetime import datetime, timedelta
from typing import Dict, Any

from .config import settings
from .email_models import EmailTemplate, EmailLog
from . import crud

template_env = Environment(
    loader=FileSystemLoader("email_templates"),
    autoescape=select_autoescape(['html', 'xml'])
)

async def send_email(
    recipient: str,
    subject: str,
    body: str,
    db: Session,
    template_name: str
):
    message = MIMEMultipart("alternative")
    message["From"] = settings.SMTP_USERNAME
    message["To"] = recipient
    message["Subject"] = subject

    message.attach(MIMEText(body, "html"))

    status = False
    error_message = None
    
    try:
        await aiosmtplib.send(
            message,
            hostname=settings.SMTP_HOST,
            port=settings.SMTP_PORT,
            username=settings.SMTP_USERNAME,
            password=settings.SMTP_PASSWORD,
            start_tls=True,  
            use_tls=False,
        )
        status = True
        print(f"Email sent successfully to {recipient} with template {template_name}")
        
    except aiosmtplib.SMTPException as e:
        error_message = str(e)
        print(f"Failed to send email to {recipient} with template {template_name}: {error_message}")
        
    except Exception as e:
        error_message = str(e)
        print(f"Unexpected error sending email to {recipient} with template {template_name}: {error_message}")
        
    finally:
        log_entry = EmailLog(
            template_name=template_name,
            recipient=recipient,
            subject=subject,
            body=body,
            sent_at=datetime.utcnow(),
            status = True if status else False,
            error_message=error_message
        )
        db.add(log_entry)
        db.commit()
        db.refresh(log_entry)

async def send_templated_email(
    template_name: str,
    recipient: str,
    variables: Dict[str, Any],
    db: Session,
    background_tasks: BackgroundTasks
):
    template_record = db.query(EmailTemplate).filter(EmailTemplate.name == template_name, EmailTemplate.status == True).first()
    if not template_record:
        print(f"Email template '{template_name}' not found or inactive.")
        log_entry = EmailLog(
            template_name=template_name,
            recipient=recipient,
            subject=f"Template '{template_name}' not found",
            body="",
            sent_at=datetime.utcnow(),
            status=False,
            error_message=f"Template '{template_name}' not found or inactive."
        )
        db.add(log_entry)
        db.commit()
        raise ValueError(f"Email template '{template_name}' not found or inactive.")
    
    try: 
        rendered_subject = Template(template_record.subject).render(**variables)
        rendered_body = Template(template_record.body).render(**variables)
    except Exception as e:
        error_message = str(e)
        print(f"Error rendering template '{template_name}': {error_message}")
        log_entry = EmailLog(
            template_name=template_name,
            recipient=recipient,
            subject=f"Error rendering template '{template_name}'",
            body="",
            sent_at=datetime.utcnow(),
            status=False,
            error_message=error_message
        )
        db.add(log_entry)
        db.commit()
        raise ValueError(f"Error rendering template '{template_name}': {error_message}")
    
    background_tasks.add_task(
        send_email,
        recipient,
        rendered_subject,
        rendered_body,
        db,
        template_name
    )