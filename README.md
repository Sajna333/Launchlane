# LaunchLane 🚀

A full-featured Job & Internship Portal built with the MERN stack, featuring role-based access control (Student / Employer / Admin), JWT authentication, job search & filtering, and an admin moderation workflow.

## Live Demo
- Frontend: _add your Vercel link here after deploying_
- Backend API: _add your Render link here after deploying_

## Features

**Students**
- Register/login, build a profile (skills, resume link)
- Search and filter jobs by keyword, type, work mode, location
- Apply to jobs with an optional cover letter
- Track application status (Applied → Shortlisted → Hired/Rejected)

**Employers**
- Post job/internship listings (go live only after admin approval)
- Manage listings and view/update applicant status
- Edit or delete their own listings

**Admin**
- Approve or reject pending job listings before they go public
- View platform-wide stats (users, jobs, pending approvals)
- Block/unblock user accounts

## Tech Stack

| Layer | Tech |
|---|---|
| Frontend | React (Vite), React Router, Context API, Axios |
| Backend | Node.js, Express.js |
| Database | MongoDB with Mongoose (schema design, indexes) |
| Auth | JWT, bcrypt password hashing, Role-Based Access Control |
| Tooling | Postman (API testing), Git/GitHub, Vercel, Render |

## Project Structure

```
LaunchLane/
├── backend/
│   ├── config/          # DB connection
│   ├── models/          # User, Job, Application schemas
│   ├── middleware/       # JWT auth + role check
│   ├── routes/           # auth, jobs, applications, admin
│   └── server.js
└── frontend/
    └── src/
        ├── api/           # Axios instance with interceptors
        ├── context/       # AuthContext (Context API)
        ├── components/    # Navbar, ProtectedRoute
        └── pages/         # Login, Register, JobList, JobDetail, etc.
```

## Getting Started (Local Setup)

### 1. Backend Setup
```bash
cd backend
npm install
cp .env.example .env
# Fill in your MongoDB Atlas URI and JWT secret in .env
npm run dev
```
Backend runs on `http://localhost:5000`

### 2. Frontend Setup
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Frontend runs on `http://localhost:5173`

### 3. Create your first admin user
There's no public admin signup (by design — admins shouldn't be self-registered). After registering a normal user, manually update their role in MongoDB Atlas or Compass:
```js
db.users.updateOne({ email: "you@example.com" }, { $set: { role: "admin" } })
```

## API Overview

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/register` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/jobs` | Public (search/filter/pagination) |
| POST | `/api/jobs` | Employer |
| GET | `/api/jobs/employer/my-jobs` | Employer |
| POST | `/api/applications/:jobId` | Student |
| GET | `/api/applications/my-applications` | Student |
| GET | `/api/applications/job/:jobId` | Employer |
| GET | `/api/admin/jobs/pending` | Admin |
| PUT | `/api/admin/jobs/:id/moderate` | Admin |

Full Postman collection: import `LaunchLane.postman_collection.json` from the repo.

## What This Project Demonstrates
- REST API design with proper resource modeling
- JWT-based authentication with protected routes
- Role-based access control across 3 user types
- MongoDB schema design with relationships (ref/populate) and indexes (text search, unique compound index)
- React Context API for global auth state (no prop drilling)
- Clean separation of concerns (routes/middleware/models)
- Input validation and centralized error handling

## Roadmap / Future Improvements
- Email notifications (application received, status updates)
- File upload for resumes (Cloudinary/S3)
- Unit + integration tests (Jest, Supertest)
- CI/CD pipeline with GitHub Actions

## Author
Sajna — [GitHub](https://github.com/Sajna333) · [LinkedIn](https://linkedin.com/in/sajnahashim)
