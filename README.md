# Task Management Application

Full-stack task management with Django REST API + Angular frontend.

## Features
- User registration and authentication (JWT)
- Create, read, update, delete tasks
- Filter tasks by status and priority
- Assign tasks to users
- JWT-protected task workspace

## Tech Stack
- **Backend**: Django 4.2, Django REST Framework, JWT, SQLite
- **Frontend**: Angular 16, TypeScript, responsive CSS
- **Database**: SQLite (local development)

## Quick Start

### Backend
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
python -m pip install -r requirements.txt
python manage.py makemigrations tasks
python manage.py migrate
python manage.py runserver
```
API: `http://localhost:8000`

### Frontend
```powershell
cd frontend
npm install
npm start
```
App: `http://localhost:4200`

## API Endpoints
- `GET /api/health/` - Health check
- `POST /api/auth/register/` - Register user
- `POST /api/auth/login/` - Login
- `GET /api/auth/me/` - Current user
- `GET /api/users/` - Assignable users
- `GET /api/tasks/` - List tasks
- `POST /api/tasks/` - Create task
- `PATCH /api/tasks/{id}/` - Update task
- `DELETE /api/tasks/{id}/` - Delete task

## Docker

```powershell
docker compose up --build
```

Backend: `http://localhost:8000`
Frontend: `http://localhost:4200`

## Git Commits
1. Django models, serializers, views
2. Angular setup with task list component
3. Task CRUD operations
4. Authentication and filtering
5. Docker setup
6. Final integration and testing
