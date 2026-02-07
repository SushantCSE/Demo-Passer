function toggleMenu() {
  const menu = document.getElementById("menu");
  menu.style.left = menu.style.left === "0px" ? "-260px" : "0px";
}

function book() {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  appointments.push({
    doctor: doctor.value,
    date: date.value
  });
  localStorage.setItem("appointments", JSON.stringify(appointments));
  alert("Appointment Booked");
}

if (document.getElementById("list")) {
  let appointments = JSON.parse(localStorage.getItem("appointments")) || [];
  document.getElementById("list").innerHTML = appointments
    .map(a => `<div class="card"><b>${a.doctor}</b><br>${a.date}</div>`)
    .join("");
}

if (document.getElementById("profile")) {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  profile.innerHTML = `
    <h2>${user.name}</h2>
    <p>Email: ${user.email}</p>
    <p>Role: ${user.role}</p>
  `;
}

function saveProfile() {
  let user = JSON.parse(localStorage.getItem("loggedUser"));
  user.name = pname.value;
  user.dob = pdob.value;
  user.phone = pphone.value;
  user.bio = pbio.value;
  user.records = precords.value;

  localStorage.setItem("loggedUser", JSON.stringify(user));
  localStorage.setItem("user", JSON.stringify(user));
  alert("Profile saved");
}

function saveDoctorProfile() {
  let user = JSON.parse(localStorage.getItem("loggedUser"));
  user.name = dname.value;
  user.dob = ddob.value;
  user.phone = dphone.value;
  user.bio = dbio.value;

  localStorage.setItem("loggedUser", JSON.stringify(user));
  localStorage.setItem("user", JSON.stringify(user));
  alert("Profile saved");
}

window.onload = () => {
  const user = JSON.parse(localStorage.getItem("loggedUser"));
  if (!user) return;

  if (document.getElementById("pname")) {
    pname.value = user.name;
    pmail.value = user.email;
    pdob.value = user.dob || "";
    pphone.value = user.phone || "";
    pbio.value = user.bio || "";
    precords.value = user.records || "";
  }

  if (document.getElementById("dname")) {
    dname.value = user.name;
    dmail.value = user.email;
    ddob.value = user.dob || "";
    dphone.value = user.phone || "";
    dbio.value = user.bio || "";
  }
};
