const loginForm = document.getElementById('login-form');
const usernameInput = document.getElementById('username');
const passwordInput = document.getElementById('password');
const usernameError = document.getElementById('username-error');
const passwordError = document.getElementById('password-error');
const passwordToggle = document.getElementById('password-toggle');
const passwordStrength = document.getElementById('password-strength');
const strengthFill = document.getElementById('strength-fill');
const loadingOverlay = document.getElementById('loading-overlay');
const successMessage = document.getElementById('success-message');
const errorGlobal = document.getElementById('error-message-global');
const captchaContainer = document.getElementById('captcha-container');
const captchaInput = document.getElementById('captcha-input');
const captchaError = document.getElementById('captcha-error');
const captchaRefresh = document.getElementById('captcha-refresh');
const rememberMeCheckbox = document.getElementById('remember-me');
const forgotPasswordLink = document.getElementById('forgot-password-link');
const modalBackdrop = document.getElementById('modal-backdrop');
const forgotPasswordEmail = document.getElementById('forgot-password-email');
const forgotPasswordSubmit = document.getElementById('forgot-password-submit');
const forgotPasswordCancel = document.getElementById('forgot-password-cancel');
const forgotError = document.getElementById('forgot-error');
const forgotSuccess = document.getElementById('forgot-success');

// Restore remembered username only - NEVER store password
const savedUser = localStorage.getItem('remembered_username');
if (savedUser) { usernameInput.value = savedUser; rememberMeCheckbox.checked = true; }

function generateCaptcha() {
  const code = String(Math.floor(100000 + Math.random() * 900000));
  captchaContainer.textContent = code;
  return code;
}
let captchaCode = generateCaptcha();
captchaRefresh.addEventListener('click', () => { captchaCode = generateCaptcha(); captchaInput.value = ''; captchaError.textContent = ''; });

function getPasswordStrength(pw) {
  let s = 0;
  if (pw.length >= 8) s++;
  if (/[a-z]/.test(pw)) s++;
  if (/[A-Z]/.test(pw)) s++;
  if (/[0-9]/.test(pw)) s++;
  if (/[^A-Za-z0-9]/.test(pw)) s++;
  if (s <= 2) return ['Weak', '#f44336', '33%'];
  if (s <= 4) return ['Medium', '#ff9800', '66%'];
  return ['Strong', '#4CAF50', '100%'];
}
passwordInput.addEventListener('input', () => {
  if (!passwordInput.value) { passwordStrength.textContent = ''; strengthFill.style.width = '0'; return; }
  const [label, color, width] = getPasswordStrength(passwordInput.value);
  passwordStrength.textContent = `Password strength: ${label}`;
  passwordStrength.style.color = color;
  strengthFill.style.width = width; strengthFill.style.background = color;
});

passwordToggle.addEventListener('click', () => {
  const show = passwordInput.type === 'password';
  passwordInput.type = show ? 'text' : 'password';
  passwordToggle.textContent = show ? '🙈' : '👁️';
  passwordToggle.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
});

function validateUsername(v) {
  if (!v) return false;
  if (v.includes('@')) return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
  return v.length >= 3;
}
function validatePassword(v) { return v.length >= 8; }

forgotPasswordLink.addEventListener('click', (e) => {
  e.preventDefault(); modalBackdrop.hidden = false; forgotError.textContent = ''; forgotSuccess.hidden = true;
});
function closeModal() { modalBackdrop.hidden = true; }
forgotPasswordCancel.addEventListener('click', closeModal);
modalBackdrop.addEventListener('click', (e) => { if (e.target === modalBackdrop) closeModal(); });
document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && !modalBackdrop.hidden) closeModal(); });
forgotPasswordSubmit.addEventListener('click', () => {
  const email = forgotPasswordEmail.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { forgotError.textContent = 'Enter a valid email address'; return; }
  forgotError.textContent = ''; forgotSuccess.hidden = false;
  setTimeout(closeModal, 1500);
});

loginForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const username = usernameInput.value.trim();
  const password = passwordInput.value;
  const userCaptcha = captchaInput.value.trim();
  let ok = true;
  errorGlobal.textContent = ''; successMessage.hidden = true;

  if (!validateUsername(username)) { usernameError.textContent = 'Enter a valid username (3+ chars) or email'; ok = false; } else usernameError.textContent = '';
  if (!validatePassword(password)) { passwordError.textContent = 'Password should be at least 8 characters long'; ok = false; } else passwordError.textContent = '';
  if (userCaptcha !== captchaCode) { captchaError.textContent = 'Invalid CAPTCHA'; captchaCode = generateCaptcha(); ok = false; } else captchaError.textContent = '';

  if (!ok) return;
  loadingOverlay.hidden = false;
  setTimeout(() => {
    loadingOverlay.hidden = true;
    successMessage.hidden = false;
    if (rememberMeCheckbox.checked) localStorage.setItem('remembered_username', username);
    else localStorage.removeItem('remembered_username');
    // TODO: Replace with real fetch('/api/login', {method:'POST', body: JSON.stringify({username, password})})
  }, 1200);
});

loginForm.addEventListener('reset', () => {
  setTimeout(() => {
    usernameError.textContent = ''; passwordError.textContent = ''; captchaError.textContent = '';
    passwordStrength.textContent = ''; strengthFill.style.width = '0';
    captchaCode = generateCaptcha(); errorGlobal.textContent = '';
  }, 0);
});
