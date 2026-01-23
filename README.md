🛠️ Backend Trading Journal / Task Management API

A production-ready backend API built using Node.js, Express, and MongoDB.
This project was created to gain practical backend experience by building, debugging, and deploying a real backend system instead of only following tutorials.

The backend supports authentication, role-based access, CRUD operations, advanced querying, security, and transactions, and is deployed live.

🚀 Live Project

Live Backend URL:
https://backend-trading-journal-1.onrender.com

GitHub Repository:
https://github.com/chaitanya2929/backend-trading-journal

⚠️ This is a backend-only project.
Use Postman or any API testing tool to interact with the APIs.

🧰 Tech Stack

Backend: Node.js, Express.js

Database: MongoDB (MongoDB Atlas)

Authentication: JWT (JSON Web Tokens)

Security: bcrypt, rate limiting

Deployment: Render

Logging: Morgan

Architecture: Controller–Service pattern

✨ Features

User Registration & Login

JWT-based Authentication

Role-Based Access Control (User / Admin)

CRUD operations for Tasks

Advanced MongoDB querying:

Pagination

Filtering

Search

Date range filtering

MongoDB Transactions (ACID compliance)

Security hardening:

Password hashing

Rate limiting

Mass assignment prevention

Centralized error handling

Environment-based configuration

Live deployment

📂 Folder Structure
src/
├── app.js
├── server.js
├── config/
│   └── db.js
├── controllers/
├── services/
├── models/
├── routes/
├── middleware/
├── utils/

⚙️ Environment Variables

Create a .env file in the root directory:

PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_uri
JWT_SECRET=your_jwt_secret


❌ Do NOT commit .env
✅ A .env.example file is included

▶️ Run Locally
git clone https://github.com/chaitanya2929/backend-trading-journal.git
cd backend-trading-journal
npm install
npm run dev


Server will run on:

http://localhost:5000

📌 API Usage (Test with Postman)

Most routes are protected.
You must login first and send the JWT token in headers.

🔐 Register User

POST /api/auth/register

{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "Password@123",
  "role": "user"
}

🔐 Login User

POST /api/auth/login

{
  "email": "john@example.com",
  "password": "Password@123"
}


Response includes a JWT token.

Add this header in Postman:

Authorization: Bearer <YOUR_JWT_TOKEN>

📝 Task APIs (Authenticated)
➕ Create Task

POST /api/tasks

{
  "title": "Learn Backend Development",
  "description": "Practice Node.js and MongoDB",
  "status": "pending",
  "priority": "high"
}

📄 Get All Tasks

GET /api/tasks

Optional query parameters:

?page=1&limit=10
?status=pending
?priority=high
?search=backend
?from=2024-01-01&to=2024-12-31

📄 Get Task by ID

GET /api/tasks/:id

✏️ Update Task

PUT /api/tasks/:id

{
  "status": "completed",
  "priority": "medium"
}

🗑️ Delete Task

DELETE /api/tasks/:id

👑 Admin APIs (Admin Only)

Admin role required

GET /api/admin/users

GET /api/admin/tasks

DELETE /api/admin/users/:id
(Deletes user and all tasks using MongoDB transactions)

🔒 Security Notes

Passwords are hashed using bcrypt

JWT used for stateless authentication

Rate limiting applied to APIs

Input fields are whitelisted to prevent mass assignment

Errors are centrally handled and logged

🧠 Learning Outcomes

Building real backend APIs

Clean architecture with services

Debugging production-like issues

Understanding authentication & authorization

Working with MongoDB transactions

Deploying backend applications

📌 Future Improvements

Frontend integration (React)

API documentation using Swagger

Automated testing (Jest)

Caching (Redis)

🙌 Author

Chaitanya
Backend learner focused on building real-world projects.