import React, { useState } from 'react';
import { createPatient } from '../api';

const styles = {
  form: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    marginBottom: '20px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  title: {
    marginBottom: '15px',
    fontSize: '18px',
    fontWeight: 'bold',
  },
  input: {
    display: 'block',
    width: '100%',
    padding: '8px 12px',
    marginBottom: '10px',
    border: '1px solid #ccc',
    borderRadius: '4px',
    fontSize: '14px',
  },
  button: {
    backgroundColor: '#1a73e8',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '4px',
    fontSize: '14px',
  },
};

// This component is a form that lets you add a new patient
function PatientForm({ onPatientAdded }) {
  // useState stores what the user is typing in each field
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [gender, setGender] = useState('');
  const [diagnosis, setDiagnosis] = useState('');
  const [contact, setContact] = useState('');

  async function handleSubmit() {
    // Basic check — don't submit if required fields are empty
    if (!name || !age || !gender || !diagnosis) {
      alert('Please fill in all required fields');
      return;
    }

    // Call the API to create the patient
    await createPatient({
      name,
      age: parseInt(age),  // age must be a number, not a string
      gender,
      diagnosis,
      contact,
    });

    // Clear the form
    setName(''); setAge(''); setGender('');
    setDiagnosis(''); setContact('');

    // Tell the parent component to refresh the patient list
    onPatientAdded();
  }

  return (
    <div style={styles.form}>
      <p style={styles.title}>Add New Patient</p>
      <input style={styles.input} placeholder="Name *" value={name} onChange={e => setName(e.target.value)} />
      <input style={styles.input} placeholder="Age *" type="number" value={age} onChange={e => setAge(e.target.value)} />
      <input style={styles.input} placeholder="Gender *" value={gender} onChange={e => setGender(e.target.value)} />
      <input style={styles.input} placeholder="Diagnosis *" value={diagnosis} onChange={e => setDiagnosis(e.target.value)} />
      <input style={styles.input} placeholder="Contact (optional)" value={contact} onChange={e => setContact(e.target.value)} />
      <button style={styles.button} onClick={handleSubmit}>Add Patient</button>
    </div>
  );
}

export default PatientForm;