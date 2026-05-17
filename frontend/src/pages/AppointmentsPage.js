import React, { useState, useEffect } from 'react';
import AppointmentForm from '../components/AppointmentForm';
import AppointmentList from '../components/AppointmentList';
import { getAllAppointments } from '../api';

const styles = {
  page: { padding: '30px', maxWidth: '1100px', margin: '0 auto' },
  heading: { fontSize: '24px', fontWeight: 'bold', marginBottom: '20px' },
};

function AppointmentsPage() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    loadAppointments();
  }, []);

  async function loadAppointments() {
    const data = await getAllAppointments();
    setAppointments(data);
  }

  return (
    <div style={styles.page}>
      <p style={styles.heading}>Appointments</p>
      <AppointmentForm onAppointmentAdded={loadAppointments} />
      <AppointmentList appointments={appointments} onAppointmentCancelled={loadAppointments} />
    </div>
  );
}

export default AppointmentsPage;