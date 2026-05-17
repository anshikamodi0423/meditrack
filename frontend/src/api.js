// This is the base URL of your FastAPI backend
const BASE_URL = "http://127.0.0.1:8000";

// --- Patient API calls ---

export async function getAllPatients() {
  const response = await fetch(`${BASE_URL}/patients/`);
  return response.json();
}

export async function createPatient(patientData) {
  const response = await fetch(`${BASE_URL}/patients/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(patientData),
  });
  return response.json();
}

export async function deletePatient(patientId) {
  await fetch(`${BASE_URL}/patients/${patientId}`, {
    method: "DELETE",
  });
}

export async function searchPatients(diagnosis) {
  const response = await fetch(`${BASE_URL}/patients/search/?diagnosis=${diagnosis}`);
  return response.json();
}

// --- Appointment API calls ---

export async function getAllAppointments() {
  const response = await fetch(`${BASE_URL}/appointments/`);
  return response.json();
}

export async function createAppointment(appointmentData) {
  const response = await fetch(`${BASE_URL}/appointments/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(appointmentData),
  });
  return response.json();
}

export async function cancelAppointment(appointmentId) {
  const response = await fetch(`${BASE_URL}/appointments/${appointmentId}/cancel`, {
    method: "PATCH",
  });
  return response.json();
}