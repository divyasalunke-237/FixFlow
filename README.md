# FixFlow – Smart Issue Resolution Platform

## Project Overview

FixFlow is a MERN stack-based issue management application designed to help users create, track, manage, and resolve application-related issues through a simple dashboard.

## Features

- Dashboard with issue statistics.
- Create new issues.
- View all reported issues.
- Edit existing issues.
- Delete issues.
- Search issues.
- Filter issues by status and priority.
- View issues assigned to Divya.
- Reports with issue statistics.
- Settings interface.

## Technology Stack

**Frontend**
- React.js
- Vite
- React Router DOM
- Lucide React
- CSS

**Backend**
- Node.js
- Express.js

**Database**
- MongoDB Atlas
- Mongoose

**Development Tools**
- Visual Studio Code
- Git and GitHub
- Postman or PowerShell for API testing

## Project Structure

```text
FixFlow/
├── client/
│   ├── src/
│   │   ├── components/
│   │   │   └── layout/
│   │   ├── pages/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   ├── index.css
│   │   └── main.jsx
│   └── package.json
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- MongoDB Atlas account
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/divyasalunke-237/FixFlow.git
cd FixFlow
```

### 2. Configure the Backend

```bash
cd server
npm install
```

Create a `.env` file inside the `server` folder:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

Replace the MongoDB placeholder with your own connection string. Do not upload `.env` to GitHub.

Start the backend:

```bash
npm run dev
```

Backend URL: `http://localhost:5000`

### 3. Configure the Frontend

Open another terminal:

```bash
cd client
npm install
npm run dev
```

Frontend URL: `http://localhost:5173`

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/issues` | Retrieve all issues |
| POST | `/api/issues` | Create an issue |
| PUT | `/api/issues/:id` | Update an issue |
| DELETE | `/api/issues/:id` | Delete an issue |

## Testing Performed

The following workflows were tested:

- Creating an issue through the frontend.
- Retrieving issues from MongoDB.
- Updating an existing issue.
- Deleting an issue.
- Searching issues.
- Filtering by status and priority.
- Checking dashboard statistics.
- Checking report statistics.
- Testing validation for missing title and description.

## Current Limitations

- Authentication and role-based access are not implemented.
- My Issues currently filters using a fixed assignee name.
- Settings preferences are maintained in frontend state and are not permanently stored.
- Dashboard and report data are fetched when their pages load; automatic real-time updates are not implemented.

## Future Enhancements

- User authentication and authorization.
- Persistent user settings.
- Email notifications.
- Advanced issue analytics.
- Automatic issue categorization and priority suggestions.
- Activity history and audit tracking.

## Repository

GitHub: https://github.com/divyasalunke-237/FixFlow