# MediTrack — Patient & Appointment Management System

A full-stack healthcare management application for tracking patients and scheduling appointments.

## Tech Stack

| Layer    | Technology                          |
|----------|-------------------------------------|
| Backend  | Python, FastAPI, SQLAlchemy, SQLite  |
| Frontend | React, React Router, Axios          |

## Features

- Add, view, and search patients by diagnosis
- Schedule and manage appointments linked to patients
- Real-time form validation with error handling
- Responsive UI with client-side routing
- Auto-generated API documentation via Swagger UI
- CORS-enabled for decoupled frontend/backend communication

## Project Structure

meditrack/
├── backend/
│   ├── app/
│   │   ├── init.py
│   │   ├── main.py          # FastAPI entry point
│   │   ├── database.py      # SQLite + SQLAlchemy setup
│   │   ├── models.py        # Patient & Appointment tables
│   │   ├── schemas.py       # Pydantic validation schemas
│   │   └── routers/
│   │       ├── patients.py  # Patient CRUD endpoints
│   │       └── appointments.py # Appointment CRUD endpoints
│   └── requirements.txt
├── frontend/
│   ├── src/
│   │   ├── App.js           # Routes
│   │   ├── api.js           # Axios API instance
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   ├── PatientForm.js
│   │   │   ├── PatientList.js
│   │   │   ├── AppointmentForm.js
│   │   │   └── AppointmentList.js
│   │   └── pages/
│   │       ├── PatientsPage.js
│   │       └── AppointmentsPage.js
│   └── package.json
└── README.md

## Setup & Run

### Backend

```bash
cd backend
python -m venv venv
venv\Scripts\activate        # Windows
source venv/bin/activate     # macOS/Linux
pip install -r requirements.txt
uvicorn app.main:app --reload
```

API runs at http://localhost:8000
Docs at http://localhost:8000/docs

### Frontend

```bash
cd frontend
npm install
npm start
```

App runs at http://localhost:3000