from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

from app.database import get_db
from app import models, schemas

# APIRouter is like a mini FastAPI app — we'll plug this into main.py
router = APIRouter(
    prefix="/patients",     # all routes here start with /patients
    tags=["Patients"]       # groups them in Swagger docs
)


@router.post("/", response_model=schemas.PatientResponse, status_code=201)
def create_patient(patient: schemas.PatientCreate, db: Session = Depends(get_db)):
    """
    Create a new patient.
    FastAPI reads the JSON body, Pydantic validates it against PatientCreate,
    then we save it to the database.
    """
    new_patient = models.Patient(**patient.model_dump())
    db.add(new_patient)
    db.commit()
    db.refresh(new_patient)  # reload from DB so we get the generated ID
    return new_patient


@router.get("/", response_model=List[schemas.PatientResponse])
def get_all_patients(db: Session = Depends(get_db)):
    """Return all patients in the database."""
    return db.query(models.Patient).all()


@router.get("/{patient_id}", response_model=schemas.PatientResponse)
def get_patient(patient_id: int, db: Session = Depends(get_db)):
    """
    Return a single patient by ID.
    {patient_id} is a path parameter — FastAPI extracts it from the URL.
    """
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    return patient


@router.get("/search/", response_model=List[schemas.PatientResponse])
def search_by_diagnosis(diagnosis: str, db: Session = Depends(get_db)):
    """
    Search patients by diagnosis keyword.
    'diagnosis' here is a query parameter: /patients/search/?diagnosis=cancer
    """
    results = db.query(models.Patient).filter(
        models.Patient.diagnosis.ilike(f"%{diagnosis}%")  # case-insensitive match
    ).all()
    return results


@router.delete("/{patient_id}", status_code=204)
def delete_patient(patient_id: int, db: Session = Depends(get_db)):
    """Delete a patient by ID."""
    patient = db.query(models.Patient).filter(models.Patient.id == patient_id).first()
    if not patient:
        raise HTTPException(status_code=404, detail="Patient not found")
    db.delete(patient)
    db.commit()