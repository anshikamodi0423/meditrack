import React, { useState, useEffect } from 'react';
import PatientForm from '../components/PatientForm';
import PatientList from '../components/PatientList';
import { getAllPatients, searchPatients } from '../api';

const styles = {
  page: { padding: '30px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' },
  searchRow: { display: 'flex', gap: '10px', marginBottom: '20px' },
  searchInput: {
    padding: '8px 12px', border: '1px solid #ccc',
    borderRadius: '4px', fontSize: '14px', width: '250px',
  },
  searchBtn: {
    backgroundColor: '#1a73e8', color: 'white', border: 'none',
    padding: '8px 16px', borderRadius: '4px', fontSize: '14px',
  },
  clearBtn: {
    backgroundColor: '#888', color: 'white', border: 'none',
    padding: '8px 16px', borderRadius: '4px', fontSize: '14px',
  },
};

// useEffect runs code when the page loads (fetch patients from API)
// useState stores data that the page needs to display

function PatientsPage() {
  const [patients, setPatients] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load all patients when page first opens
  useEffect(() => {
    loadPatients();
  }, []);

  async function loadPatients() {
    const data = await getAllPatients();
    setPatients(data);
  }

  async function handleSearch() {
    if (!searchTerm) return;
    const data = await searchPatients(searchTerm);
    setPatients(data);
  }

  async function handleClear() {
    setSearchTerm('');
    loadPatients();
  }

  return (
    <div style={styles.page}>
      <p style={styles.heading}>Patients</p>

      <PatientForm onPatientAdded={loadPatients} />

      <div style={styles.searchRow}>
        <input
          style={styles.searchInput}
          placeholder="Search by diagnosis..."
          value={searchTerm}
          onChange={e => setSearchTerm(e.target.value)}
        />
        <button style={styles.searchBtn} onClick={handleSearch}>Search</button>
        <button style={styles.clearBtn} onClick={handleClear}>Clear</button>
      </div>

      <PatientList patients={patients} onPatientDeleted={loadPatients} />
    </div>
  );
}

export default PatientsPage;