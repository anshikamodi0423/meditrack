from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app import models, schemas

router = APIRouter(
    prefix="/appointments",
    tags=["Appointments"]
)


@router.post("/", response_model=schemas.AppointmentResponse, status_code=201)
def create_appointment(appt: schemas.AppointmentCreate, db: Session = Depends(get_db)):
    """
    Create an appointment for an existing patient.
    We first check that the patient exists, then create the appointment.
    """
    patient = db.query(models.Patient).filter(models.Patient.id == appt.patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")

    new_appt = models.Appointment(**appt.model_dump())
    db.add(new_appt)
    db.commit()
    db.refresh(new_appt)
    return new_appt


@router.get("/", response_model=List[schemas.AppointmentResponse])
def get_all_appointments(db: Session = Depends(get_db)):
    """Return all appointments."""
    return db.query(models.Appointment).all()


@router.get("/patient/{patient_id}", response_model=List[schemas.AppointmentResponse])
def get_appointments_for_patient(patient_id: int, db: Session = Depends(get_db)):
    """Return all appointments for a specific patient."""
    return db.query(models.Appointment).filter(
        models.Appointment.patient_id == patient_id
    ).all()


@router.patch("/{appointment_id}/cancel", response_model=schemas.AppointmentResponse)
def cancel_appointment(appointment_id: int, db: Session = Depends(get_db)):
    """Cancel an appointment by changing its status."""
    appt = db.query(models.Appointment).filter(models.Appointment.id == appointment_id).first()
    if not appt:
        raise HTTPException(status_code=404, detail="Appointment not found")
    appt.status = "cancelled"
    db.commit()
    db.refresh(appt)
    return appt