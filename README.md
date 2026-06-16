# Task Management API

A RESTful task management API built with Node.js, Express, and MongoDB. Supports user authentication, task CRUD operations, file uploads, search, filtering, pagination, and sorting.

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express
- **Database:** MongoDB (Mongoose ODM)
- **Authentication:** JWT (jsonwebtoken)
- **Password Hashing:** bcryptjs
- **Validation:** express-validator
- **File Uploads:** multer

## Features

- User registration & login with JWT authentication
- Create, read, update, and delete tasks
- File uploads per task
- Search tasks by title
- Filter tasks by status
- Pagination and sorting
- Role-based access (user / admin)

## Installation

```bash
git clone https://github.com/muhammadadil0/task_management.git
cd task_management
npm install
```

## Environment Variables

Create a `.env` file in the root directory:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

## Running the Server

```bash
# Development (with auto-reload)
npm run dev

# Production
npm start
```

## API Documentation

### Authentication (`/api/auth`)

| Method | Endpoint      | Description          | Auth Required |
|--------|---------------|----------------------|---------------|
| POST   | `/register`   | Register a new user  | No            |
| POST   | `/login`      | Login a user         | No            |
| GET    | `/users`      | Get all users        | No            |
| GET    | `/profile`    | Get current user     | Yes           |

### Tasks (`/api/tasks`)

| Method | Endpoint             | Description          | Auth Required |
|--------|----------------------|----------------------|---------------|
| POST   | `/`                  | Create a task        | Yes           |
| GET    | `/`                  | Get all tasks        | Yes           |
| GET    | `/my`                | Get my tasks         | Yes           |
| GET    | `/search?search=`    | Search tasks by title| Yes           |
| GET    | `/filter?status=`    | Filter by status     | Yes           |
| GET    | `/pagination?page=&limit=` | Paginated tasks | Yes        |
| GET    | `/sort?sort=latest`  | Sort tasks           | Yes           |
| GET    | `/:id`               | Get single task      | Yes           |
| PUT    | `/:id`               | Update a task        | Yes           |
| DELETE | `/:id`               | Delete a task        | Yes           |
| POST   | `/:id/upload`        | Upload file to task  | Yes           |

## Project Structure

```
src/
├── app.js                  # Express app setup
├── config/
│   └── db.js               # MongoDB connection
├── controllers/
│   ├── auth.controller.js  # Auth logic
│   └── task.controller.js  # Task logic
├── middlewares/
│   ├── auth.middleware.js   # JWT verification
│   └── validate.js          # Validation middleware
├── models/
│   ├── user.model.js       # User schema
│   └── task.model.js       # Task schema
├── routes/
│   ├── auth.route.js       # Auth routes
│   └── task.route.js       # Task routes
└── validations/
    ├── auth.validation.js  # Auth validation rules
    └── task.validation.js  # Task validation rules
server.js                   # Entry point
```

## License

ISC
