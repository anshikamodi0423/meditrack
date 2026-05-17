import React from 'react';
import { deletePatient } from '../api';

const styles = {
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    backgroundColor: 'white',
    borderRadius: '8px',
    overflow: 'hidden',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  th: {
    backgroundColor: '#1a73e8',
    color: 'white',
    padding: '12px',
    textAlign: 'left',
    fontSize: '14px',
  },
  td: {
    padding: '12px',
    borderBottom: '1px solid #eee',
    fontSize: '14px',
  },
  deleteBtn: {
    backgroundColor: '#e53935',
    color: 'white',
    border: 'none',
    padding: '5px 12px',
    borderRadius: '4px',
    fontSize: '13px',
  },
};

// This component shows a table of all patients
function PatientList({ patients, onPatientDeleted }) {
  async function handleDelete(id) {
    await deletePatient(id);
    onPatientDeleted(); // refresh the list after deleting
  }

  if (patients.length === 0) {
    return <p>No patients found.</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>ID</th>
          <th style={styles.th}>Name</th>
          <th style={styles.th}>Age</th>
          <th style={styles.th}>Gender</th>
          <th style={styles.th}>Diagnosis</th>
          <th style={styles.th}>Contact</th>
          <th style={styles.th}>Action</th>
        </tr>
      </thead>
      <tbody>
        {patients.map(patient => (
          <tr key={patient.id}>
            <td style={styles.td}>{patient.id}</td>
            <td style={styles.td}>{patient.name}</td>
            <td style={styles.td}>{patient.age}</td>
            <td style={styles.td}>{patient.gender}</td>
            <td style={styles.td}>{patient.diagnosis}</td>
            <td style={styles.td}>{patient.contact || '-'}</td>
            <td style={styles.td}>
              <button style={styles.deleteBtn} onClick={() => handleDelete(patient.id)}>
                Delete
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default PatientList;