# MERN Authentication & Task Management System

A production-ready full-stack web application featuring secure JWT authentication, role-based access control (RBAC), and a task management system. Designed for security, scalability, and modularity.

## 🚀 Features

### Backend (Primary Focus)
- **Authentication**: User registration and login with `bcryptjs` password hashing and JWT.
- **Security**: 
  - JWT-based authentication with Bearer token strategy.
  - `Helmet` for security headers and `CORS` protection.
  - **Input Validation**: Robust request validation using `express-validator` and Mongoose schemas.
- **RBAC (Role-Based Access Control)**: Restricted access based on `user` and `admin` roles.
- **CRUD Operations**: Secure task management entity with full lifecycle support.
- **API Versioning**: Versioned endpoints (`/api/v1/...`) for better maintainability.
- **Documentation**: Professional Postman collection and a dedicated in-app Documentation page.
- **Error Handling**: Centralized global error handling middleware for consistent API responses.

### Frontend
- **Modern UI**: Clean, professional beige theme (`#F7F3E9`) built with **Tailwind CSS**.
- **React + Vite**: Optimized for speed and developer experience.
- **Auth Flow**: Protected dashboard, persistent login sessions, and auto-redirects.
- **Documentation UI**: Dedicated `/docs` page for easy API testing and reference.
- **State Management**: Efficiently handled via React Context API.
- **Notifications**: Real-time user feedback with `react-hot-toast`.

## 🛠 Tech Stack
- **Frontend**: React.js, Vite, Tailwind CSS, Axios, Lucide React.
- **Backend**: Node.js, Express.js, MongoDB Atlas, Mongoose.
- **Security**: JWT, BcryptJS, Helmet, Express Validator.

## ⚙️ Setup Instructions

### 1. Prerequisites
- Node.js installed on your machine.
- A MongoDB Atlas account (or local MongoDB).

### 2. Backend Setup
1. Navigate to the `backend` folder: `cd backend`
2. Install dependencies: `npm install`
3. Configure `.env` (already provided with a sandbox MongoDB URI).
4. Start the server: `npm run dev`

### 3. Frontend Setup
1. Navigate to the `frontend` folder: `cd frontend`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
4. Open your browser at `http://localhost:5173`

## 📁 Project Structure

```text
Authentication/
├── backend/                # Express.js Server
│   ├── config/             # Database configuration
│   ├── controllers/        # Business logic for routes
│   ├── middlewares/        # Custom middlewares (Auth, Validation, Errors)
│   ├── models/             # Mongoose schemas
│   ├── routes/             # API endpoint definitions
│   ├── utils/              # Helper functions
│   └── server.js           # Entry point
├── frontend/               # React.js Client
│   ├── public/             # Static assets (Postman collection)
│   ├── src/
│   │   ├── api/            # Axios configuration
│   │   ├── components/     # Reusable UI components
│   │   ├── context/        # Auth state management
│   │   ├── pages/          # Main application views
│   │   └── App.jsx         # Root component
└── README.md               # Project documentation
```

## 📄 API Documentation
Access the interactive documentation page directly in the app at:
**[http://localhost:5173/api-docs](http://localhost:5173/api-docs)**

From there, you can:
- **View All Endpoints**: Detailed list of all backend routes.
- **Download Postman Collection**: Get the pre-configured collection with automatic token handling.
- **Copy Endpoints**: Quick copy functionality for easy testing.

### Admin-Only Access
The project includes a demonstration of Role-Based Access Control (RBAC). 
- **Endpoint**: `GET /api/v1/auth/users`
- **Requirement**: Must be logged in with a user having the `admin` role.
- **Function**: Retrieves a list of all registered users (names and emails).

---

## 📈 Scalability Note

This project is built with a modular structure that facilitates scaling as the application grows. Below are the key strategies for ensuring enterprise-grade scalability:

### 1. Architectural Scalability (Microservices)
Currently, the project uses a modular monolith structure. To scale, we can decouple the **Authentication** and **Task Management** modules into independent **Microservices**. This allows us to scale specific services (like Auth during high login traffic) without scaling the entire app.

### 2. Performance & Caching
- **Redis Caching**: Implement Redis to cache frequently accessed data (like user profiles or task lists) to reduce database load.
- **Database Indexing**: Optimize MongoDB performance with compound indexes on frequently queried fields like `user` and `status`.

### 3. High Availability
- **Load Balancing**: Deploy multiple instances of the Node.js server behind an **Nginx** or **AWS Application Load Balancer (ALB)** using PM2 for process management.
- **Database Scaling**: Utilize MongoDB Atlas's **Sharding** and **Read Replicas** to handle large volumes of data and read requests.

### 4. Deployment & DevOps
- **Dockerization**: Containerize both frontend and backend using **Docker** for consistent environments across development and production.
- **CI/CD**: Use GitHub Actions to automate testing and deployment to cloud providers like AWS, Heroku, or DigitalOcean.
- **Monitoring**: Integrate **Prometheus** and **Grafana** for real-time observability and alerting.

---

## 👨‍💻 Evaluation Checklist
- [x] **API Design**: RESTful principles, correct status codes, versioning.
- [x] **Database**: Mongoose schemas with validation and timestamps.
- [x] **Security**: JWT handling, bcrypt hashing, express-validator.
- [x] **Frontend**: Functional integration, protected routes, clean UX.
- [x] **Documentation**: Postman collection + In-app Documentation page.
