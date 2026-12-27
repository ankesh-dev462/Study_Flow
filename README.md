# Study_Flow
Study Flow - A platform for managing study materials and learning progress.
# Study Flow – Your Smart Study Companion

A full-stack student productivity application designed to help students organize academic subjects, manage study tasks, and track their learning progress through an interactive dashboard.

## Overview

Study Flow is a web-based study management platform that provides students with a centralized place to organize their academic activities. Users can manage subjects, create and prioritize tasks, track task completion, and visualize their progress.

The application uses React.js for the frontend, Node.js and Express.js for the backend, and PostgreSQL for database management.

## Features

### 1. Authentication System
- User registration and login.
- Google OAuth authentication.
- JWT-based authentication.
- Secure password hashing using bcrypt.js.
- HTTP-only cookie-based session management.
- Protected routes and authentication middleware.

### 2. Dashboard
- Overview of total subjects.
- Total study tasks.
- Upcoming tasks.
- Dynamic dashboard statistics.

### 3. Subject Management
- Add new subjects.
- View all subjects.
- Update subject details.
- Delete subjects.

### 4. Task Management
- Create and manage study tasks.
- Assign tasks to subjects.
- Set task due dates.
- Set task priorities (Low, Medium, High).
- Update task status.
- Track task completion timestamps.
- Delete tasks.

### 5. Progress Tracking
- View total, completed, pending, and in-progress tasks.
- Monitor subject-wise progress.
- Visualize learning progress through interactive charts.
- Automatically reflect progress changes based on task completion.

## Technology Stack

| Category | Technologies |
|---|---|
| Frontend | HTML, CSS, JavaScript, React.js |
| Build Tool | Vite |
| CSS Framework | Bootstrap 5 |
| Backend | Node.js, Express.js |
| Database | PostgreSQL |
| Database Management | pgAdmin |
| Authentication | JWT, bcrypt.js, Google OAuth |
| Data Visualization | Chart.js, react-chartjs-2 |
| Testing | Vitest, Thunder Client |
| Development Tools | VS Code, Chrome DevTools |

## Project Architecture

```text
Study-Flow/
│
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── context/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── routes/
│   ├── package.json
│   └── server.js
│
├── .gitignore
└── README.md
```

*Note: This is an overview of the project structure. Some folders or filenames may differ in your actual implementation.*

## Database Structure

The application uses PostgreSQL with relational database tables.

Main tables:

- **users:** Stores user account information.
- **subjects:** Stores subjects created by users.
- **tasks:** Stores study tasks, priorities, due dates, and completion status.
- **study_sessions:** Intended for recording study sessions.
- **goals:** Intended for managing study goals.

## Getting Started

Follow these steps to run Study Flow locally.

### Prerequisites

Make sure you have installed:

- Node.js
- npm
- PostgreSQL
- pgAdmin
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/Study-Flow.git
```

### 2. Navigate to the Project

```bash
cd Study-Flow
```

### 3. Install Frontend Dependencies

```bash
cd client
npm install
```

### 4. Install Backend Dependencies

Open another terminal:

```bash
cd server
npm install
```

### 5. Configure Environment Variables

Create a `.env` file inside the server directory.

Add your own database credentials, JWT secret, and Google OAuth configuration using the environment variable names expected by your backend code.

Example:

```env
PORT=8080

DATABASE_URL=your_database_connection_string

JWT_SECRET=your_jwt_secret

GOOGLE_CLIENT_ID=your_google_client_id
```

**Important:** These are example variable names. Match them with the names used in your actual backend configuration. Never upload your real `.env` file or secret credentials to GitHub.

### 6. Configure the Database

- Create a PostgreSQL database.
- Execute your project SQL table creation scripts.
- Configure the database connection in the backend.
- Ensure PostgreSQL is running.

### 7. Run the Application

Start the backend using the development script configured in the server's `package.json`.

Start the frontend using:

```bash
cd client
npm run dev
```

Open the local URL displayed by Vite in your browser.

## Testing

The project uses the following testing approaches:

- **Thunder Client:** Manual REST API testing.
- **Vitest:** JavaScript unit testing.
- **pgAdmin:** Database verification.
- **Chrome DevTools:** Frontend debugging and network inspection.
- **Manual Testing:** Testing complete application workflows.

## Future Enhancements

- AI-powered study assistant.
- Personalized AI study plans.
- Smart task recommendations.
- Study session analytics.
- Goal management and reminders.

## Learning Outcomes

Through this project, I gained practical experience in:

- Full-stack web application development.
- Building RESTful APIs.
- React component-based architecture.
- JWT authentication and Google OAuth.
- PostgreSQL database design and SQL queries.
- Frontend and backend integration.
- API testing and debugging.
- Data visualization using Chart.js.

## Author

**Your Name**

GitHub: [Your GitHub Profile](https://github.com/YOUR_USERNAME)

LinkedIn: [Your LinkedIn Profile](YOUR_LINKEDIN_URL)

---

If you find this project useful, feel free to explore the repository and share your feedback.

**Study Flow – Plan Better. Study Smarter. Progress Further.**
