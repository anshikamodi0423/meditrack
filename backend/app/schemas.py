from pydantic import BaseModel
from typing import Optional, List


# --- Patient Schemas ---

class PatientCreate(BaseModel):
    """What the user sends when creating a patient"""
    name: str
    age: int
    gender: str
    diagnosis: str
    contact: Optional[str] = None


class PatientResponse(BaseModel):
    """What we send back after creating/fetching a patient"""
    id: int
    name: str
    age: int
    gender: str
    diagnosis: str
    contact: Optional[str]

    class Config:
        from_attributes = True  # allows reading from SQLAlchemy objects


# --- Appointment Schemas ---

class AppointmentCreate(BaseModel):
    """What the user sends when creating an appointment"""
    patient_id: int
    doctor_name: str
    date: str           # format: "YYYY-MM-DD"
    reason: Optional[str] = None


class AppointmentResponse(BaseModel):
    """What we send back after creating/fetching an appointment"""
    id: int
    patient_id: int
    doctor_name: str
    date: str
    reason: Optional[str]
    status: str

    class Config:
        from_attributes = True