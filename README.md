# TaskFlow

A full-stack task manager where users can sign up, log in and manage their own tasks with priorities, descriptions and due dates.

## Live Demo

| **Frontend (website)** | https://taskflow-frontend-48j0.onrender.com |
| **Backend (API)** | https://taskflow-backend-3eeo.onrender.com |

> The backend runs on Render's free plan, so the first request after a period of inactivity can take up to a minute while the server wakes up.

## Features

- User signup and login with JWT authentication (stored in an HTTP-only cookie)
- Create, edit and delete tasks
- Each task has a title, description, priority (Low / Medium / High) and due date
- Mark tasks as completed with a checkbox
- Filter tasks by **All**, **Pending** and **Completed**
- Search tasks by title
- Task counts for total, pending and completed
- Separate navbars for logged-out and logged-in users, with the active page highlighted
- Responsive layout for mobile, tablet and desktop

## Tech Stack

**Frontend**
- React (Vite)
- React Router
- Tailwind CSS
- React Icons

**Backend**
- Node.js and Express
- MongoDB Atlas with Mongoose
- JSON Web Tokens (JWT) and cookie-parser
- CORS

**Deployment**
- Render (Static Site for the frontend, Web Service for the backend)




## Run Locally

### Prerequisites
- Node.js 18 or newer
- A MongoDB Atlas account (or a local MongoDB)

### 1. Clone the repository
```bash
git clone https://github.com/Jaiwardhan-Bhardwaj/TaskFlow.git
cd YOUR-REPO
```

### 2. Set up the backend
```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend/`:
```
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
FRONTEND_URL=http://localhost:5173
```

Start the server:
```bash
npm start
```
The API runs on `http://localhost:8002`.

### 3. Set up the frontend
```bash
cd ../frontend
npm install
npm run dev
```
The app runs on `http://localhost:5173`.

## Environment Variables

| Variable | Where | Description |
|---|---|---|
| `MONGO_URI` | Backend | MongoDB connection string |
| `JWT_SECRET` | Backend | Secret used to sign login tokens |
| `PORT` | Backend | Set automatically by Render |



## Author

**Jaiwardhan Bhardwaj**

- GitHub: https://github.com/Jaiwardhan-Bhardwaj
- LinkedIn: https://linkedin.com/in/Jaiwardhan-Bhardwaj

---

If you like this project, give it a star.
