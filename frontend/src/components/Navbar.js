import React from 'react';
import { Link } from 'react-router-dom';

const styles = {
  nav: {
    backgroundColor: '#1a73e8',
    padding: '15px 30px',
    display: 'flex',
    alignItems: 'center',
    gap: '30px',
  },
  brand: {
    color: 'white',
    fontSize: '20px',
    fontWeight: 'bold',
    textDecoration: 'none',
  },
  link: {
    color: 'white',
    textDecoration: 'none',
    fontSize: '16px',
  },
};

function Navbar() {
  return (
    <nav style={styles.nav}>
      <Link to="/" style={styles.brand}>MediTrack</Link>
      <Link to="/" style={styles.link}>Patients</Link>
      <Link to="/appointments" style={styles.link}>Appointments</Link>
    </nav>
  );
}

export default Navbar;