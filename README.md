# Task Management Application

Full-stack task management with Django REST API + Angular frontend.

## Features
- User registration and authentication (JWT)
- Create, read, update, delete tasks
- Filter tasks by status and priority
- Assign tasks to users
- Real-time updates

## Tech Stack
- **Backend**: Django 4.2, Django REST Framework, JWT, SQLite
- **Frontend**: Angular 16, TypeScript, Bootstrap
- **Database**: SQLite (local development)

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```
API: `http://localhost:8000`

### Frontend
```bash
cd frontend
npm install
ng serve
```
App: `http://localhost:4200`

## API Endpoints
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login
- `GET /api/tasks/` - List tasks
- `POST /api/tasks/` - Create task
- `PUT /api/tasks/{id}/` - Update task
- `DELETE /api/tasks/{id}/` - Delete task

## Git Commits
1. Django models, serializers, views
2. Angular setup with task list component
3. Task CRUD operations
4. Authentication and filtering
5. Docker setup
6. Final integration and testing
