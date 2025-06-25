# AI-Powered Student Assistant Chatbot

This is a fullstack web application featuring an AI-powered chatbot for student assistance, with secure login, admin dashboard, feedback, and more.

## Features
- Student/Admin registration and login
- Real-time chatbot (FAQ-based, extensible)
- Admin dashboard (manage FAQs, view users, feedback)
- Feedback system
- Limitations and Future Scope pages
- Secure JWT authentication
- MongoDB for data storage

## Folder Structure
- `/backend` — Node.js/Express API
- `/frontend` — React app

## Getting Started

### Prerequisites
- [Node.js & npm](https://nodejs.org/)
- [MongoDB](https://www.mongodb.com/try/download/community) (local or cloud)

### Backend Setup
```bash
cd backend
npm install
# Create a .env file with:
# MONGO_URI=mongodb://localhost:27017/student-assistant-chatbot
# JWT_SECRET=your_jwt_secret_key
# PORT=5000
npm run dev
```

### Frontend Setup
```bash
cd frontend
npm install
npm start
```

### Usage
- Visit `http://localhost:3000` for the frontend.
- Register as a student or admin.
- Admin can manage FAQs and view feedback via dashboard.

## Deployment
- Deploy backend to Heroku/Render and frontend to Vercel/Netlify.
- Set environment variables as in `.env`.

## Limitations & Future Scope
See the dedicated pages in the app for details. 