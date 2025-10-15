// Handle appointment form
document.getElementById("bookForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("name").value || "Patient";
  const specialist = document.getElementById("specialist").value;
  const message = document.getElementById("message").value;

  // Show success bar
  const bar = document.getElementById("successBar");
  bar.style.display = "block";
  bar.textContent = `✅ Appointment with ${specialist} booked successfully! Message: ${message || "No message provided."}`;

  // Reset form
  this.reset();

  // Hide success bar after 5 seconds
  setTimeout(() => {
    bar.style.display = "none";
  }, 5000);
});

// Registration simulation
document.getElementById("registerForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Registration successful! You can now log in.");
});

// Login simulation
document.getElementById("loginForm").addEventListener("submit", function (e) {
  e.preventDefault();
  alert("Login successful! Welcome to Sahasra Hospital.");
});
