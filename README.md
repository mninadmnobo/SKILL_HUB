# Student Management System

A Node.js/Express backend application for managing student information with secure authentication.

## Features

- 🔐 JWT Authentication with HTTP-only cookies
- 🔒 Password hashing with bcrypt
- 📊 Oracle Database with connection pooling
- 📝 Request logging middleware
- 🎨 EJS templating for views
- ⚠️ Custom error handling

## Tech Stack

- **Backend:** Node.js, Express.js
- **Database:** Oracle DB
- **Authentication:** JWT, bcrypt
- **View Engine:** EJS
- **Middleware:** Custom logging, error handling

## Project Structure

```
├── config/          # Configuration files
├── controllers/     # Route controllers
├── Database/        # Database connection and queries
├── middleware/      # Custom middleware (JWT, logging, errors)
├── public/          # Static files (CSS, etc.)
├── routes/          # API routes
├── views/           # EJS templates
└── server.js        # Entry point
```

## Setup

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create a `.env` file with:
   ```
   PORT=3000
   DB_USER=your_db_user
   DB_PASS=your_db_password
   DB_CONNECTION=localhost/orclpdb
   JWT_SECRET=your_jwt_secret
   ```
4. Start the server:
   ```bash
   npm start
   # or for development
   npm run dev
   ```

## API Endpoints

- `GET /` - Login page
- `POST /login` - Authenticate user
- `GET /student` - Student homepage (protected)
- `GET /student/update-info` - Update info page (protected)
- `POST /student/update` - Update student info (protected)

## License

ISC
