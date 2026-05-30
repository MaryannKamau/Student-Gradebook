# The Student Gradebook Portal

An administrative ledger platform designed for instructors to manage classroom records, track student academic course enrollments, and manage grades safely through a secure web-based workspace dashboard.

---

## System Architecture & Stack

- **Frontend User Interface**: React (Vite Engine), Single-Page Application (SPA) driven by React Hooks, Context API, and React Router client routing guards.
- **Backend Service**: Flask RESTful API Framework with 11 distinct operational endpoints.
- **Database Layer**: SQLite relational database managed using Flask-SQLAlchemy object mapping.
- **Session Security**: JSON Web Token (JWT) stateless cross-site token authorization.
- **External API Integration**: Real-time integration with AdviceSlip internet JSON services via backend proxy queries.
- **Visual Design Theme**: Modern Purple-Pink design suite implemented cleanly via an external universal App.css layer.

---

## Project Structure

```text
student-gradebook/
├── README.md               <-- You are here
├── backend/
│   ├── instance/
│   ├── app.py              <-- Flask Engine setup
│   ├── config.py           <-- System Configuration 
│   ├── models.py           <-- Relational Database Models (1:M and M:M)
│   ├── routes.py           <-- API CRUD & External API Controllers (11 Endpoints)
│   └── .env                <-- Environment Config
└── frontend/
    ├── src/
    │   ├── components/     <-- Route Guard Bouncers
    │   ├── context/        <-- Global Auth context Engine
    │   ├── pages/          <-- User Interface View Pages
    │   ├── App.css         <-- Purple & Pink Custom Stylesheet
    │   └── App.jsx         <-- Main Router Layout
```

---

## API Endpoint Matrix (11 Active Endpoints)

The Flask REST API implements the following interface controllers to support full multi-tenant authorization:

1. `POST /api/register` - Registers new instructor profiles with password hashing.
2. `POST /api/login` - Authenticates credentials and returns secure session JWT tokens.
3. `GET /api/students` - Fetches all students belonging strictly to the active instructor.
4. `POST /api/students` - Registers a new unique student to the instructor's personal roster.
5. `PUT /api/students/<id>` - Updates structural data attributes (e.g., student major changes).
6. `DELETE /api/students/<id>` - Wipes an individual student and cascades delete entries.
7. `POST /api/enrollments` - Links students to course codes and maps initial final grades (M:M).
8. `PUT /api/enrollments/<id>` - Modifies enrollment metadata for grade correction audits.
9. `DELETE /api/students/clear-failing` - Bulk purges all student records holding active 'F' grades.
10. `GET /api/courses` - Summarizes system-wide course catalogs.
11. `GET /api/external-quote` - Outbound proxy endpoint consuming the public AdviceSlip API over the internet.

---

## Step-by-Step Installation & Boot Guide

Follow these sequential steps in your terminal workspace to launch the environment.

### 1. Backend API Configuration & Launch

Navigate into the backend repository folder, construct your isolated sandbox environment, install dependencies, and spin up the database engine:

```bash
# Move to backend folder
cd backend

# Create Python Virtual Sandbox Environment
python3 -m venv venv

# Activate Environment Workspace Sandbox
# On Windows:
venv\Scripts\activate
# On Mac/Linux:
source venv/bin/activate

# Install essential application dependencies
pip install flask flask-sqlalchemy flask-cors flask-jwt-extended python-dotenv

# Boot up the server (Generates your database architecture instantly)
python3 app.py
```
*The server will initialize locally on port http://localhost:5000.*

### 2. Frontend Client Dashboard Installation & Launch
Open a fresh independent terminal screen, navigate into the frontend folder structure, setup dependencies, and launch Vite's live compilation engine:
```bash
# Move to frontend folder
cd frontend

# Install package dependencies
npm install

# Start development workspace client server
npm run dev
```
*Your browser will display a port link, typically http://localhost:5173/.*

---

## Core Operational Workflows for Testing

Once both servers are running, you can test the entire full-stack application through the web interface:

1. Open http://localhost:5173/ in your browser.
2. Click the portal entry button to navigate to the Login/Register page.
3. Click "Need an account? Register here" to create your unique instructor profile.
4. Log in using your new credentials. You will be automatically redirected to the dashboard.
5. Observe the top notification box displaying advice text pulled dynamically from the public external API internet resource.
6. Use the "Create New Student Profile" form to add student records to your ledger.
7. Use the "Assign Course & Grade" form to link a student to a specific course and log their letter grade.
8. Type a student ID into the search bar to query transcripts in real time, or use the "Drop Failing Students" button to remove students with an 'F' grade from your system.
