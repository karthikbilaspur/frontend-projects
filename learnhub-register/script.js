const popup = document.getElementById('popup');
const registerBtn = document.getElementById('register-btn');
const closeBtn = document.getElementById('close-btn');
const registerForm = document.getElementById('register-form');
const passwordInput = document.getElementById('password');
const confirmInput = document.getElementById('confirm-password');
const strengthBar = document.getElementById('strength-bar');
const strengthText = document.getElementById('strength-text');
const loading = document.getElementById('loading');
const success = document.getElementById('success');
const submitBtn = document.getElementById('submit-btn');
let submitTimer = null;

function openPopup() {
  resetState();
  popup.hidden = false;
  document.body.style.overflow = 'hidden';
  document.getElementById('name').focus();
}
function closePopup() {
  popup.hidden = true;
  document.body.style.overflow = '';
  clearTimeout(submitTimer);
  registerBtn.focus();
}
function resetState() {
  registerForm.reset();
  registerForm.classList.remove('was-validated');
  loading.hidden = true;
  success.hidden = true;
  submitBtn.disabled = false;
  submitBtn.textContent = 'Register';
  strengthBar.style.width = '0%';
  strengthBar.className = '';
  strengthText.textContent = '';
}

registerBtn.addEventListener('click', openPopup);
closeBtn.addEventListener('click', closePopup);
popup.addEventListener('click', (e) => { if (e.target === popup) closePopup(); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !popup.hidden) closePopup();
});

function getPasswordStrength(pw) {
  if (!pw) return { label: '', score: 0, cls: '' };
  let score = 0;
  if (pw.length >= 8) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[0-9]/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++;
  if (score <= 2) return { label: 'Weak', score: 33, cls: 'bad' };
  if (score <= 4) return { label: 'Medium', score: 66, cls: 'medium' };
  return { label: 'Strong', score: 100, cls: 'good' };
}

passwordInput.addEventListener('input', () => {
  const { label, score, cls } = getPasswordStrength(passwordInput.value);
  strengthBar.style.width = score + '%';
  strengthBar.className = cls;
  strengthText.textContent = label ? `Strength: ${label}` : '';
  if (confirmInput.value) confirmInput.setCustomValidity(
    confirmInput.value === passwordInput.value ? '' : 'Passwords do not match'
  );
});

confirmInput.addEventListener('input', () => {
  confirmInput.setCustomValidity(
    confirmInput.value === passwordInput.value ? '' : 'Passwords do not match'
  );
});

registerForm.addEventListener('submit', (e) => {
  e.preventDefault();
  confirmInput.setCustomValidity(
    confirmInput.value === passwordInput.value ? '' : 'Passwords do not match'
  );
  if (!registerForm.checkValidity()) {
    registerForm.classList.add('was-validated');
    return;
  }
  submitBtn.disabled = true;
  submitBtn.textContent = 'Registering...';
  loading.hidden = false;

  // NEVER log password. Replace this with fetch('/api/register', ...)
  const payload = {
    name: document.getElementById('name').value.trim(),
    email: document.getElementById('email').value.trim(),
    phone: document.getElementById('phone').value.trim(),
  };

  submitTimer = setTimeout(() => {
    console.log('Register payload (no password):', payload);
    loading.hidden = true;
    success.hidden = false;
    submitBtn.textContent = 'Registered';
    submitTimer = setTimeout(() => { closePopup(); }, 2000);
  }, 1000);
});
