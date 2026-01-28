# Smart Job Portal & Applicant Tracking System

A full-stack job portal application built with Spring Boot and React.

## Technology Stack

- **Backend**: Java 17, Spring Boot 3, Spring Security, JWT, Spring Data JPA, MySQL.
- **Frontend**: React (Vite), Tailwind CSS, React Router, Axios.
- **Database**: MySQL.

## Features

- **Authentication**: Secure JWT-based login/signup with Roles (ADMIN, RECRUITER, JOB_SEEKER).
- **Recruiter Dashboard**: Post jobs, view applications, shortlist/reject candidates.
- **Job Seeker Dashboard**: Browse jobs, apply with resume link, track application status.
- **Responsive Design**: Modern UI with Tailwind CSS.

## Setup Instructions

### Prerequisites
- Java 17+ installed.
- Node.js (v18+) and npm installed.
- MySQL Server running.

### 1. Database Setup
Create a MySQL database named `jobportal_db`.
```sql
CREATE DATABASE jobportal_db;
```
Update `backend/src/main/resources/application.properties` with your MySQL username and password.

### 2. Backend Setup
Navigate to the `backend` folder:
```bash
cd backend
./mvnw clean install
./mvnw spring-boot:run
```
The backend will start at `http://localhost:8080`.
Default Swagger Docs: `http://localhost:8080/swagger-ui/index.html`

### 3. Frontend Setup
Navigate to the `frontend` folder:
```bash
cd frontend
npm install
npm run dev
```
The frontend will start at `http://localhost:5173`.

## Deployment

### Backend (Railway/Render)
- Build the JAR: `./mvnw clean package`
- Deploy the JAR or connect the repository to Railway/Render.
- Set environment variables for database credentials.

### Frontend (Vercel/Netlify)
- Connect the repository to Vercel/Netlify.
- Set Build Command: `npm run build`
- Set Output Directory: `dist`
- Configure Rewrite Rules for SPA (check `vercel.json` or `_redirects` if needed).

## API Endpoints

- `POST /api/auth/register` - SignUp
- `POST /api/auth/login` - Login
- `GET /api/jobs` - List Jobs
- `POST /api/jobs` - Create Job (Recruiter)
- `POST /api/applications/{jobId}` - Apply (Seeker)
