function toggleDoctorId() {
  const role = document.getElementById("role").value;
  document.getElementById("doctorId").style.display =
    role === "doctor" ? "block" : "none";
}

function register() {
  const user = {
    name: name.value,
    email: email.value,
    password: password.value,
    role: role.value,
    doctorId: doctorId.value || "",
    dob: "",
    phone: "",
    bio: "",
    records: ""
  };

  localStorage.setItem("user", JSON.stringify(user));
  alert("Registration successful");
  window.location.href = "index.html";
}

function login() {
  const user = JSON.parse(localStorage.getItem("user"));

  if (!user) {
    alert("No user registered");
    return;
  }

  if (email.value === user.email && password.value === user.password) {
    localStorage.setItem("loggedUser", JSON.stringify(user));

    if (user.role === "doctor") {
      window.location.href = "doctor-dashboard.html";
    } else {
      window.location.href = "patient-dashboard.html";
    }
  } else {
    alert("Invalid credentials");
  }
}
