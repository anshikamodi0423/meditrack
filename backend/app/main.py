from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.database import engine, Base
from app.routers import patients, appointments

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="MediTrack API",
    description="A simple patient and appointment management API built with FastAPI",
    version="1.0.0"
)

# This allows the React frontend (running on port 3000) to call this API
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(patients.router)
app.include_router(appointments.router)

@app.get("/")
def root():
    return {"message": "MediTrack API is running!"}