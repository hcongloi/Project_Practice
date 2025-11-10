# User Management System

A full-stack user management system built with FastAPI, React, PostgreSQL and Docker. This system provides comprehensive user management capabilities including authentication, email verification, and admin controls.

## Features

- 👥 User Authentication (Register/Login)
- ✉️ Email Verification System
- 🔑 Password Reset Functionality
- 👑 Admin Dashboard
  - User Management
  - Email Template Management
  - System Statistics
- 👤 User Profile Management
- 📧 Email Template System
  - Custom Template Creation
  - Template Preview
  - Test Email Sending
- 🔒 Role-based Access Control (Admin/User)
- 🎨 Modern UI with Tailwind CSS
- 🐳 Docker Containerization
- 📱 Responsive Design
- 🔐 Secure Password Handling
- ✨ Real-time Form Validation

## Tech Stack

### Backend

- FastAPI (Python 3.9+)
- PostgreSQL Database
- SQLAlchemy ORM
- JWT Authentication
- Pydantic for data validation
- pytest for testing

### Frontend

- React 18
- Vite for build tooling
- Tailwind CSS
- React Router v6
- Axios for API calls
- React Hook Form
- React Toastify

### Infrastructure

- Docker & Docker Compose
- Nginx as reverse proxy
- PostgreSQL 15
- Git for version control

## Prerequisites

Before you begin, ensure you have the following installed:

- [Docker](https://www.docker.com/get-started) (version 20.10.0 or higher)
- [Docker Compose](https://docs.docker.com/compose/install/) (version 2.0.0 or higher)
- Git for cloning the repository

## Getting Started

1. **Clone the repository**

```bash
git clone <repository-url>
cd <project-directory>
```

2. **Environment Setup**

Create a `.env` file in the root directory with the following configurations:

```env
# Database Configuration
POSTGRES_USER=postgres
POSTGRES_PASSWORD=your_password
POSTGRES_DB=mydb
POSTGRES_DB_TEST=mydb_test
POSTGRES_HOST=db
POSTGRES_PORT=5432

# Database URLs
DATABASE_URL=postgresql+psycopg2://postgres:your_password@db:5432/mydb
DATABASE_URL_TEST=postgresql+psycopg2://postgres:your_password@db:5432/mydb_test

# JWT Configuration
SECRET_KEY="your_secret_key"
ALGORITHM="HS256"
ACCESS_TOKEN_EXPIRE_MINUTES=30

# SMTP Configuration
SMTP_HOST="smtp.gmail.com"
SMTP_PORT=587
SMTP_USERNAME="your_email@gmail.com"
SMTP_PASSWORD="your_app_password"

# Email Token Configuration
EMAIL_TOKEN_SECRET="your_email_token_secret"
EMAIL_TOKEN_EXPIRE_MINUTES=60
```

3. **Build and Start the Application**

```bash
# Build and start all services
docker-compose up --build

# To run in detached mode
docker-compose up -d --build
```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- API Documentation: http://localhost:8000/docs
- API Redoc: http://localhost:8000/redoc

4. **First Time Setup**

- Access the frontend at http://localhost:3000
- Register a new admin user
- Verify your email using the verification link
- Log in to access the admin dashboard

## Application Structure

```
.
├── docker-compose.yml          # Docker compose configuration
├── .env                       # Environment variables
├── init/
│   └── init.sql              # Database initialization script
├── user-backend/
│   ├── app/
│   │   ├── main.py          # FastAPI application entry
│   │   ├── auth.py          # Authentication logic
│   │   ├── models.py        # Database models
│   │   ├── schemas.py       # Pydantic schemas
│   │   ├── crud.py         # Database operations
│   │   ├── email_*.py      # Email related modules
│   │   └── routes/         # API routes
│   ├── test/               # Test suite
│   ├── Dockerfile          # Backend container config
│   └── requirements.txt    # Python dependencies
└── user-frontend/
    ├── src/
    │   ├── components/     # React components
    │   ├── pages/         # Page components
    │   ├── api/           # API integration
    │   └── utils/         # Utility functions
    ├── Dockerfile         # Frontend container config
    └── package.json       # Node.js dependencies
```

## Development

### Running Tests

```bash
# Backend tests
docker-compose exec backend pytest

# With coverage report
docker-compose exec backend pytest --cov=app
```

### Common Docker Commands

```bash
# View logs
docker-compose logs -f

# Restart a service
docker-compose restart [service_name]

# Stop all services
docker-compose down

# Remove volumes (clean slate)
docker-compose down -v
```

### Database Management

```bash
# Access PostgreSQL CLI
docker-compose exec db psql -U postgres -d mydb

# Backup database
docker-compose exec db pg_dump -U postgres mydb > backup.sql

# Restore database
cat backup.sql | docker-compose exec -T db psql -U postgres -d mydb
```

## API Documentation

### Authentication Endpoints

- `POST /api/register` - User registration
- `POST /api/login` - User login
- `POST /api/verify-email/{token}` - Email verification
- `POST /api/forgot-password` - Request password reset
- `POST /api/reset-password/{token}` - Reset password

### User Management Endpoints

- `GET /api/users/me` - Get current user profile
- `PUT /api/users/me` - Update current user
- `GET /api/users` - List all users (admin only)
- `DELETE /api/users/{user_id}` - Delete user (admin only)

### Email Template Endpoints

- `GET /api/email-templates` - List templates
- `POST /api/email-templates` - Create template
- `PUT /api/email-templates/{template_id}` - Update template
- `DELETE /api/email-templates/{template_id}` - Delete template
- `POST /api/email-templates/{template_id}/test` - Send test email

## Troubleshooting

### Common Issues

1. **Connection Refused**

   - Ensure all containers are running: `docker-compose ps`
   - Check logs: `docker-compose logs -f [service_name]`

2. **Database Issues**

   - Verify database connection: `docker-compose exec backend python -c "from app.database import engine; engine.connect()"`
   - Reset database: `docker-compose down -v && docker-compose up -d`

3. **Email Not Sending**
   - Verify SMTP settings in `.env`
   - Check email logs in the admin dashboard
   - Ensure proper email template configuration

### Security Notes

1. Always change default credentials in production
2. Use strong passwords for all services
3. Keep your Docker and dependencies updated
4. Regularly backup your database
5. Monitor your logs for suspicious activity

## Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the LICENSE file for details.
