from sqlalchemy import Column, Integer, String, ForeignKey, Date
from sqlalchemy.orm import relationship
from app.database import Base


class Patient(Base):
    __tablename__ = "patients"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    age = Column(Integer, nullable=False)
    gender = Column(String, nullable=False)
    diagnosis = Column(String, nullable=False)
    contact = Column(String, nullable=True)

    # One patient can have many appointments
    appointments = relationship("Appointment", back_populates="patient")


class Appointment(Base):
    __tablename__ = "appointments"

    id = Column(Integer, primary_key=True, index=True)
    patient_id = Column(Integer, ForeignKey("patients.id"), nullable=False)
    doctor_name = Column(String, nullable=False)
    date = Column(String, nullable=False)   # stored as "YYYY-MM-DD"
    reason = Column(String, nullable=True)
    status = Column(String, default="scheduled")  # scheduled / cancelled

    # Link back to the patient
    patient = relationship("Patient", back_populates="appointments")