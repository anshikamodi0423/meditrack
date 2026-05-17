import React from 'react';
import { cancelAppointment } from '../api';

const styles = {
  table: {
    width: '100%', borderCollapse: 'collapse', backgroundColor: 'white',
    borderRadius: '8px', overflow: 'hidden', boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
  },
  th: { backgroundColor: '#1a73e8', color: 'white', padding: '12px', textAlign: 'left', fontSize: '14px' },
  td: { padding: '12px', borderBottom: '1px solid #eee', fontSize: '14px' },
  cancelBtn: {
    backgroundColor: '#f57c00', color: 'white', border: 'none',
    padding: '5px 12px', borderRadius: '4px', fontSize: '13px',
  },
  cancelled: { color: '#e53935', fontWeight: 'bold' },
  scheduled: { color: '#2e7d32', fontWeight: 'bold' },
};

function AppointmentList({ appointments, onAppointmentCancelled }) {
  async function handleCancel(id) {
    await cancelAppointment(id);
    onAppointmentCancelled();
  }

  if (appointments.length === 0) {
    return <p>No appointments found.</p>;
  }

  return (
    <table style={styles.table}>
      <thead>
        <tr>
          <th style={styles.th}>ID</th>
          <th style={styles.th}>Patient ID</th>
          <th style={styles.th}>Doctor</th>
          <th style={styles.th}>Date</th>
          <th style={styles.th}>Reason</th>
          <th style={styles.th}>Status</th>
          <th style={styles.th}>Action</th>
        </tr>
      </thead>
      <tbody>
        {appointments.map(appt => (
          <tr key={appt.id}>
            <td style={styles.td}>{appt.id}</td>
            <td style={styles.td}>{appt.patient_id}</td>
            <td style={styles.td}>{appt.doctor_name}</td>
            <td style={styles.td}>{appt.date}</td>
            <td style={styles.td}>{appt.reason || '-'}</td>
            <td style={styles.td}>
              <span style={appt.status === 'cancelled' ? styles.cancelled : styles.scheduled}>
                {appt.status}
              </span>
            </td>
            <td style={styles.td}>
              {appt.status !== 'cancelled' && (
                <button style={styles.cancelBtn} onClick={() => handleCancel(appt.id)}>
                  Cancel
                </button>
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default AppointmentList;