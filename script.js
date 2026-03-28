const form = document.getElementById('registrationForm');
const nameInput = document.getElementById('name');
const emailInput = document.getElementById('email');
const passwordInput = document.getElementById('password');
const submitBtn = document.getElementById('submitBtn');

const nameError = document.getElementById('nameError');
const emailError = document.getElementById('emailError');
const passwordError = document.getElementById('passwordError');

function validate() {
  let isValid = true;

  
  if (nameInput.value.trim() === "") {
    nameError.textContent = "Name is required.";
    isValid = false;
  } else {
    nameError.textContent = "";
  }

  // (Simple check for '@' and '.')
  const emailValue = emailInput.value;
  if (emailValue.indexOf('@') === -1 || emailValue.indexOf('.') === -1 || emailValue.indexOf('@') > emailValue.lastIndexOf('.')) {
    emailError.textContent = "Enter a valid email address.";
    isValid = false;
  } else {
    emailError.textContent = "";
  }

  // (Min 6 characters)
  if (passwordInput.value.length < 6) {
    passwordError.textContent = "Password must be at least 6 characters.";
    isValid = false;
  } else {
    passwordError.textContent = "";
  }

  // Disable/Enable Submit Button
  submitBtn.disabled = !isValid;
}


nameInput.addEventListener('input', validate);
emailInput.addEventListener('input', validate);
passwordInput.addEventListener('input', validate);


validate();