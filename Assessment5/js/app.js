// ----------------------------
// Form Validation App
// Assessment 5
// ----------------------------

const form = document.getElementById("registerForm");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const passInput = document.getElementById("password");
const confirmInput = document.getElementById("confirm");

const successMsg = document.getElementById("successMsg");

// Load saved data
window.addEventListener("load", () => {
  const saved = JSON.parse(localStorage.getItem("formData"));

  if (saved) {
    nameInput.value = saved.name || "";
    emailInput.value = saved.email || "";
  }
});

// ---------- Helpers ----------

function showError(input, message) {
  const field = input.parentElement;
  const error = field.querySelector(".error");

  field.classList.add("error");
  error.textContent = message;
}

function clearError(input) {
  const field = input.parentElement;
  const error = field.querySelector(".error");

  field.classList.remove("error");
  error.textContent = "";
}

function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function isPasswordStrong(password) {
  return password.length >= 8 &&
         /[A-Z]/.test(password) &&
         /[0-9]/.test(password);
}

// ---------- Field Validation ----------

function checkName() {
  if (nameInput.value.trim() === "") {
    showError(nameInput, "Name is required");
    return false;
  }
  clearError(nameInput);
  return true;
}

function checkEmail() {
  if (emailInput.value.trim() === "") {
    showError(emailInput, "Email is required");
    return false;
  }

  if (!isEmailValid(emailInput.value)) {
    showError(emailInput, "Enter valid email");
    return false;
  }

  clearError(emailInput);
  return true;
}

function checkPassword() {
  if (passInput.value.trim() === "") {
    showError(passInput, "Password is required");
    return false;
  }

  if (!isPasswordStrong(passInput.value)) {
    showError(
      passInput,
      "Min 8 chars, 1 capital, 1 number"
    );
    return false;
  }

  clearError(passInput);
  return true;
}

function checkConfirm() {
  if (confirmInput.value !== passInput.value) {
    showError(confirmInput, "Passwords do not match");
    return false;
  }

  clearError(confirmInput);
  return true;
}

// ---------- Real-time Events ----------

nameInput.addEventListener("input", checkName);
emailInput.addEventListener("input", checkEmail);
passInput.addEventListener("input", checkPassword);
confirmInput.addEventListener("input", checkConfirm);

nameInput.addEventListener("blur", checkName);
emailInput.addEventListener("blur", checkEmail);
passInput.addEventListener("blur", checkPassword);
confirmInput.addEventListener("blur", checkConfirm);

// ---------- Submit ----------

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const isValid =
    checkName() &
    checkEmail() &
    checkPassword() &
    checkConfirm();

  if (!isValid) {
    successMsg.textContent = "";
    return;
  }

  // Save to localStorage
  const data = {
    name: nameInput.value,
    email: emailInput.value,
  };

  localStorage.setItem("formData", JSON.stringify(data));

  successMsg.textContent = "✅ Registration Successful!";

  form.reset();
});