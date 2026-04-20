# Task Management Application

Django REST API + Angular Frontend for task management

## Features
- User authentication (JWT)
- CRUD tasks
- Filter by status/category
- Assign tasks to users
- Real-time updates via WebSockets

## Tech Stack
- Backend: Django 4.2, Django REST Framework, SQLite
- Frontend: Angular 16, TypeScript

## Quick Start

### Backend
```bash
cd backend
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
```

### Frontend
```bash
cd frontend
npm install
ng serve
```

## API Endpoints
- POST /api/auth/register
- POST /api/auth/login
- GET/POST /api/tasks
- PUT/DELETE /api/tasks/{id}
- GET /api/tasks/filter
