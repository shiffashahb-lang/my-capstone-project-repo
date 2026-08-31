// Toggle Password Visibility
const passwordInput = document.getElementById('password');
const togglePasswordBtn = document.getElementById('togglePassword');
const eyeIcon = document.getElementById('eyeIcon');

togglePasswordBtn.addEventListener('click', () => {
  const isPassword = passwordInput.getAttribute('type') === 'password';
  passwordInput.setAttribute('type', isPassword ? 'text' : 'password');
  
  // Toggle Eye Icon Path (Eye / Eye-Off)
  if (isPassword) {
    eyeIcon.innerHTML = `<path d="M17.94 17.94A10.07 10.07 0 0 1 12 19c-7 0-10-7-10-7a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 10 7 10 7a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>`;
  } else {
    eyeIcon.innerHTML = `<path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z"></path><circle cx="12" cy="12" r="3"></circle>`;
  }
});

// Form Validation Logic
document.getElementById('settingsForm').addEventListener('submit', function (e) {
  e.preventDefault();

  const usernameInput = document.getElementById('username');
  const emailInput = document.getElementById('email');
  const passwordInput = document.getElementById('password');

  const username = usernameInput.value.trim();
  const email = emailInput.value.trim();
  const password = passwordInput.value;

  const usernameError = document.getElementById('usernameError');
  const emailError = document.getElementById('emailError');
  const passwordError = document.getElementById('passwordError');
  const statusBox = document.getElementById('statusBox');

  const saveBtn = document.getElementById('saveBtn');
  const btnSpinner = document.getElementById('btnSpinner');

  let isValid = true;

  // Clear previous state
  usernameError.textContent = '';
  emailError.textContent = '';
  passwordError.textContent = '';
  statusBox.textContent = '';
  statusBox.classList.remove('active');

  // Rule 1: Username must not contain any numbers or special characters
  const nameRegex = /^[A-Za-z\s]+$/;
  if (!username) {
    usernameError.textContent = 'Username is required.';
    isValid = false;
  } else if (username.length < 3) {
    usernameError.textContent = 'Username must be at least 3 characters.';
    isValid = false;
  } else if (!nameRegex.test(username)) {
    usernameError.textContent = 'Username cannot contain numbers or special characters.';
    isValid = false;
  }

  // Rule 2: Email must be strictly lowercase only and valid format
  const emailRegex = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
  if (!email) {
    emailError.textContent = 'Email address is required.';
    isValid = false;
  } else if (email !== email.toLowerCase()) {
    emailError.textContent = 'Email must contain lowercase letters only.';
    isValid = false;
  } else if (!emailRegex.test(email)) {
    emailError.textContent = 'Please enter a valid lowercase email address.';
    isValid = false;
  }

  // Rule 3: Password validation
  if (!password) {
    passwordError.textContent = 'Password is required.';
    isValid = false;
  } else if (password.length < 8) {
    passwordError.textContent = 'Password must be at least 8 characters long.';
    isValid = false;
  }

  // Simulated Processing Animation
  if (isValid) {
    saveBtn.disabled = true;
    btnSpinner.style.display = 'inline-block';
    
    setTimeout(() => {
      saveBtn.disabled = false;
      btnSpinner.style.display = 'none';
      statusBox.textContent = 'Account settings updated successfully!';
      statusBox.classList.add('active');
    }, 1500);
  }
});