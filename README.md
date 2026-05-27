# 🚀 MERN Task Management Application

A full-stack Task Management Application built using MongoDB, Express.js, React.js, and Node.js.

---

# 📌 Project Overview

This project demonstrates complete frontend-backend integration using the MERN Stack. Users can create, update, delete, and manage tasks dynamically through a modern user interface connected to a RESTful backend API.

---

# ✨ Features

- Create Tasks
- Update Tasks
- Delete Tasks
- Toggle Task Completion Status
- Filter Tasks (All / Completed / Pending)
- Dynamic Task Updates
- Responsive User Interface
- MongoDB Integration
- REST API Integration
- Docker Support
- Postman API Testing

---

# 🛠 Technologies Used

## Frontend
- React.js
- Axios
- CSS3

## Backend
- Node.js
- Express.js

## Database
- MongoDB
- Mongoose

## Tools
- Docker
- Postman
- GitHub
- VS Code

---

# 📂 Project Structure

```txt
Task-Management-App/

├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── taskController.js
│   │
│   ├── middleware/
│   │   └── errorMiddleware.js
│   │
│   ├── models/
│   │   └── Task.js
│   │
│   ├── routes/
│   │   └── taskRoutes.js
│   │
│   ├── .env
│   └── server.js
│
├── frontend/
│   ├── src/
│   │   ├── services/
│   │   │   └── api.js
│   │   │
│   │   ├── App.jsx
│   │   └── App.css
│
├── docker-compose.yml
├── POSTMAN_COLLECTION.json
└── README.md
```

---

# ⚙ Installation Guide

## Clone Repository

```bash
git clone <repository-url>
```

Move into project:

```bash
cd Task-Management-App
```

---

# Backend Setup

Move into backend:

```bash
cd backend
```

Install packages:

```bash
npm install
```

Create .env file:

```env
PORT=5000

MONGO_URI=mongodb://localhost:27017/taskmanager
```

Start backend:

```bash
npm run dev
```

Backend runs on:

```txt
http://localhost:5000
```

---

# Frontend Setup

Move into frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run frontend:

```bash
npm run dev
```

Frontend runs on:

```txt
http://localhost:5173
```

---

# 🔗 API Endpoints

## Get Tasks

```http
GET /api/tasks
```

---

## Create Task

```http
POST /api/tasks
```

Request Body:

```json
{
"title":"Learn MERN",
"description":"Complete MERN Full Stack Project",
"dueDate":"2026-06-20"
}
```

---

## Update Task

```http
PUT /api/tasks/:id
```

Request Body:

```json
{
"title":"Updated Task"
}
```

---

## Delete Task

```http
DELETE /api/tasks/:id
```

---

## Toggle Completion Status

```http
PUT /api/tasks/:id
```

Request Body:

```json
{
"completed":true
}
```

---

# 🐳 Docker Setup

Build containers:

```bash
docker compose up --build
```

Stop containers:

```bash
docker compose down
```

---

# 🧪 API Testing

Import:

```txt
POSTMAN_COLLECTION.json
```

Test APIs:

- GET Tasks
- POST Task
- PUT Task
- DELETE Task

---

# 📸 Features Implemented

✅ Create Task

✅ Update Task

✅ Delete Task

✅ Toggle Completion Status

✅ Filter Tasks

✅ Dynamic UI Updates

✅ Responsive UI

✅ MongoDB Integration

