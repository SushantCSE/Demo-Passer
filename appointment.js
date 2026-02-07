function bookAppointment() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));

  const appointment = {
    patientName: user.name,
    patientEmail: user.email,
    doctorName: doctor.value,
    doctorId: doctorId.value || "DOC001",
    date: date.value,
    status: "Pending"
  };

  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push(appointment);
  localStorage.setItem("appointments", JSON.stringify(appointments));

  alert("Appointment booked (Pending)");
}

/* PATIENT VIEW */
function loadPatientAppointments() {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  const list = appointments.filter(a => a.patientEmail === user.email);

  document.getElementById("appointmentsList").innerHTML = list.map(a => `
    <div class="card">
      <b>Doctor:</b> ${a.doctorName}<br>
      <b>Date:</b> ${a.date}<br>
      <b>Status:</b> ${a.status}
    </div>
  `).join("");
}

/* DOCTOR VIEW */
function loadDoctorAppointments() {
  const doctor = JSON.parse(localStorage.getItem("loggedUser"));
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];

  const list = appointments.filter(a => a.doctorId === doctor.doctorId);

  document.getElementById("appointmentsList").innerHTML = list.map((a, i) => `
    <div class="card">
      <b>Patient:</b> ${a.patientName}<br>
      <b>Date:</b> ${a.date}<br>
      <b>Status:</b> ${a.status}<br><br>

      <button onclick="updateStatus(${i}, 'Approved')">Approve</button>
      <button onclick="updateStatus(${i}, 'Rejected')">Reject</button>
    </div>
  `).join("");
}

function updateStatus(index, status) {
  let appointments = JSON.parse(localStorage.getItem("appointments"));
  appointments[index].status = status;
  localStorage.setItem("appointments", JSON.stringify(appointments));
  location.reload();
}
