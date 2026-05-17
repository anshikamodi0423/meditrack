import React, { useState } from 'react';
import { createAppointment } from '../api';

const styles = {
  form: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: { marginBottom: '15px', fontSize: '18px', fontWeight: 'bold' },
  input: {
    display: 'block', width: '100%', padding: '8px 12px',
    marginBottom: '10px', border: '1px solid #ccc',
    borderRadius: '4px', fontSize: '14px',
  },
  button: {
    backgroundColor: '#1a73e8', color: 'white', border: 'none',
    padding: '10px 20px', borderRadius: '4px', fontSize: '14px',
  },
};

function AppointmentForm({ onAppointmentAdded }) {
  const [patientId, setPatientId] = useState('');
  const [doctorName, setDoctorName] = useState('');
  const [date, setDate] = useState('');
  const [reason, setReason] = useState('');

  async function handleSubmit() {
    if (!patientId || !doctorName || !date) {
      alert('Please fill in all required fields');
      return;
    }

    const result = await createAppointment({
      patient_id: parseInt(patientId),
      doctor_name: doctorName,
      date,
      reason,
    });

    // If the patient ID doesn't exist, the API returns an error detail
    if (result.detail) {
      alert('Error: ' + result.detail);
      return;
    }

    setPatientId(''); setDoctorName(''); setDate(''); setReason('');
    onAppointmentAdded();
  }

  return (
    <div style={styles.form}>
      <p style={styles.title}>Book Appointment</p>
      <input style={styles.input} placeholder="Patient ID *" type="number" value={patientId} onChange={e => setPatientId(e.target.value)} />
      <input style={styles.input} placeholder="Doctor Name *" value={doctorName} onChange={e => setDoctorName(e.target.value)} />
      <input style={styles.input} placeholder="Date *" type="date" value={date} onChange={e => setDate(e.target.value)} />
      <input style={styles.input} placeholder="Reason (optional)" value={reason} onChange={e => setReason(e.target.value)} />
      <button style={styles.button} onClick={handleSubmit}>Book Appointment</button>
    </div>
  );
}

export default AppointmentForm;