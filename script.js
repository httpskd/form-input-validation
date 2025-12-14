  const form = document.getElementById("registerForm");

  form.addEventListener("submit", function (e) {
  e.preventDefault();

  // Input values
  const fullName = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const password = document.getElementById("password").value;
  const confirmPassword = document.getElementById("confirmPassword").value;
  const age = document.getElementById("age").value;

  // Error elements
  const nameError = document.getElementById("nameError");
  const emailError = document.getElementById("emailError");
  const passwordError = document.getElementById("passwordError");
  const confirmError = document.getElementById("confirmError");
  const ageError = document.getElementById("ageError");
  const successMessage = document.getElementById("successMessage");

  // Clear messages
  nameError.textContent = "";
  emailError.textContent = "";
  passwordError.textContent = "";
  confirmError.textContent = "";
  ageError.textContent = "";
  successMessage.textContent = "";

  let isValid = true;

  // Full Name validation
  if (fullName === "" || fullName.split(" ").length < 2) {
    nameError.textContent = "Please enter at least two names.";
    isValid = false;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  }

  // Password validation
  const passwordPattern = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/;
  if (!passwordPattern.test(password)) {
    passwordError.textContent =
      "Password must be 8+ characters with uppercase, number & special character.";
    isValid = false;
  }

  // Confirm Password validation
  if (password !== confirmPassword) {
    confirmError.textContent = "Passwords do not match.";
    isValid = false;
  }

  // Age validation
  if (age < 18) {
    ageError.textContent = "You must be 18 years or older.";
    isValid = false;
  }

  // Success
  if (isValid) {
    successMessage.textContent = "Registration successful!";
    form.reset();
  }
});
