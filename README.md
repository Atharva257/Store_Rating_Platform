# Store Rating Platform

A full-stack role-based web application that enables users to rate stores, administrators to manage the platform, and store owners to monitor ratings for their stores.

## Features

### Authentication & Authorization

* JWT-based authentication
* Role-based access control
* Secure password hashing using bcrypt
* Login and logout functionality
* Change password functionality

### System Administrator

* Dashboard with platform statistics

  * Total Users
  * Total Stores
  * Total Ratings
* Create and manage users
* Create and manage stores
* View user details
* Search and filter users
* Search and filter stores
* Sort table data

### Normal User

* User registration
* Login and logout
* View all registered stores
* Search stores by name and address
* Submit ratings (1–5)
* Update previously submitted ratings
* View overall store ratings
* View personal submitted ratings

### Store Owner

* Login and logout
* View average rating of owned store
* View users who submitted ratings
* Monitor store performance

---

## Tech Stack

### Frontend

* React.js
* Material UI
* React Router
* Axios

### Backend

* Node.js
* Express.js
* JWT Authentication
* bcrypt.js
* Express Validator

### Database

* PostgreSQL
* Sequelize ORM

---

## Project Structure

```text
store-rating-platform/

├── backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── validators/
│   │   └── app.js
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── components/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── layouts/
│   │   ├── pages/
│   │   └── App.jsx
│
└── README.md
```

---

## Database Design

### Users

* id
* name
* email
* password
* address
* role

### Stores

* id
* name
* email
* address
* owner_id

### Ratings

* id
* rating
* user_id
* store_id

### Relationships

```text
User (Store Owner)
        |
        | owns
        v
      Store
        |
        | receives
        v
      Rating
        ^
        |
      User
```

---

## Installation

### Clone Repository

```bash
git clone <repository-url>
cd store-rating-platform
```

---

## Backend Setup

```bash
cd backend

npm install
```

Create a `.env` file:

```env
PORT=5000

DB_HOST=localhost
DB_PORT=5432
DB_NAME=store_rating_db
DB_USER=postgres
DB_PASSWORD=your_password

JWT_SECRET=your_secret_key
```

Run backend:

```bash
npm run dev
```

---

## Frontend Setup

```bash
cd frontend

npm install

npm run dev
```

Frontend will run on:

```text
http://localhost:5173
```

---

## API Modules

### Authentication

* Register User
* Login User
* Change Password

### Admin

* Dashboard Statistics
* User Management
* Store Management

### User

* View Stores
* Search Stores
* Submit Rating
* Update Rating

### Store Owner

* Average Rating Dashboard
* View Submitted Ratings

---

## Validation Rules

### Name

* Minimum: 20 characters
* Maximum: 60 characters

### Address

* Maximum: 400 characters

### Password

* 8–16 characters
* At least one uppercase letter
* At least one special character

### Email

* Standard email validation

---

## Future Improvements

* Server-side pagination
* Advanced filtering
* Email notifications
* Analytics dashboard
* Profile management
* Deployment using Docker

---

## Author

Atharva Wagholikar

Built as part of a Full Stack Intern Coding Challenge.