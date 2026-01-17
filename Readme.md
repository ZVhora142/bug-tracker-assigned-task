# Bug Tracker Application

This project is a Bug Tracker web application developed as part of the assigned task.  
It allows users to report, track, and analyze bugs, while also providing a public dashboard for unauthenticated users.

The application is built using the **MEAN stack**:
- MongoDB
- Express.js
- Angular
- Node.js

---

## Features Overview

### Public (Without Login)
- Public Dashboard visible on application start
- Displays:
  - Total bugs reported
  - Bug distribution by type
  - Bug severity overview
  - Bug status overview
- Login and Register navigation available

### Authenticated Users
- Secure authentication using JWT
- User Dashboard with analytics
- Bug management:
  - Add new bug
  - Edit bug
  - View bug details
  - Delete bug
- Duplicate bug title detection
- Time spent tracking with automatic minute → hour conversion
- Logout functionality
- Route protection using Auth Guard

---

## Project Structure

backend/
├── controllers/
├── models/
├── routes/
├── middleware/
└── server.js

frontend/
└── client/
├── src/
│ ├── app/
│ ├── services/
│ ├── utils/
│ └── assets/
└── angular.json

---

## Setup Instructions

### Backend Setup

1. Open Backend integrated terminal or navigate to backend directory:
   
   cd backend

Install dependencies:
    npm install express mongoose cors jsonwebtoken bcryptjs
    npm install --save-dev nodemon

Start the server:
    npm run dev

It will run on:
    http://localhost:5000
    Mongodb Connected Successfully

### Frontend Setup
2. Open Frontend/client integrated Terminal

Install Dependecies:
    npm install
    npm install chart.js

Start Server:
    ng serve --open

It will run on:
   http://localhost:4200

### Application Flow

1. When the application starts, users are redirected to the Public Dashboard.

2. Public users can:
        View bug statistics
        Navigate to Login or Register

3. After login:
        User is redirected to the User Dashboard

        User can manage only their own bugs

        Analytics dashboard becomes available

4. Logout clears authentication token and redirects back to Public Dashboard.

### Bug Time Tracking Logic

       - Users can enter time in minutes

       - If time exceeds 60 minutes:

            It is automatically converted to hours and minutes

       - Example:

            50 minutes → 50 minutes
            70 minutes → 1 hour 10 minutes

       - The converted value is        reflected consistently across:

            Backend

            Dashboard

            Bug list and views

### Security & Access Control

       - JWT-based authentication

       - Protected routes using Angular Auth Guard

       - Public APIs expose only non-sensitive data

       - User-specific bug access enforced on backend

### Creative Feature 
       - Identify Duplicancy Bug with same name
       - User get alert message already a bug exist still you want to insert it.
       - Public Dasboard to attract user to login.  

### Screenshots
    
1. Public Dashboard
    ![Public Dashboard](screenshots/PublicDashboard.png)


2. Login & Registration
    ![Login](screenshots/Login.png)
    ![Register](screenshots/Register.png)
    

3. Bug List
    ![BugList](screenshots/BugList.png)

4. Add/Edit/View Bug Pages
    ![Add](screenshots/AddBug.png)
    ![Edit](screenshots/Edit.png)
    ![View](screenshots/View.png)

5. User Dashboard & Analytics
    ![UserDashboard](screenshots/UserDashboard.png)

### Conclusion

- This project fulfills all requirements of the assigned task:

    Proper authentication and authorization

    Public and private dashboards

    Bug tracking with analytics

    Clean UI and structured flow