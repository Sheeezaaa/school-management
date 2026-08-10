# Apex Horizon University — Laravel PHP Backend API

This directory contains the production-ready **Laravel PHP Backend API** for the University & College Portal System.

## 🚀 Getting Started

### Requirements
- PHP >= 8.2
- Composer
- MySQL / PostgreSQL / SQLite

### Installation Steps

1. **Install Dependencies**:
   ```bash
   composer install
   ```

2. **Environment Configuration**:
   ```bash
   cp .env.example .env
   php artisan key:generate
   ```

3. **Database Migration & Seeding**:
   ```bash
   php artisan migrate:fresh --seed
   ```

4. **Serve API Backend**:
   ```bash
   php artisan serve --port=8000
   ```

The API will run on `http://127.0.0.1:8000/api/`.

---

## 📡 API Endpoints Overview

| Method | Endpoint | Access | Description |
| :--- | :--- | :--- | :--- |
| `POST` | `/api/login` | Public | Authenticate user & issue Sanctum token |
| `GET` | `/api/courses` | Public | Get list of all academic courses & degree programs |
| `GET` | `/api/events` | Public | Get list of upcoming university events |
| `POST` | `/api/admissions/apply` | Public | Submit online student admission application |
| `GET` | `/api/student/dashboard` | Student | Fetch student CGPA, attendance & portal stats |
| `POST` | `/api/teacher/attendance` | Teacher | Upload class attendance |
| `POST` | `/api/teacher/results` | Teacher | Upload semester student results & grades |
| `POST` | `/api/teacher/events` | Teacher | Post new event globally |
| `GET` | `/api/admin/admissions` | Admin | Get list of pending admission applications |
| `POST` | `/api/admin/admissions/{id}/approve` | Admin | Approve applicant admission |

---

## 🔐 Default Seeded Test Credentials

- **Student Login**: `student@apex.edu` / `password123`
- **Teacher Login**: `teacher@apex.edu` / `password123`
- **Admin Login**: `admin@apex.edu` / `password123`
