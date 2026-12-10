# LearnHub — Register Popup

A simple registration popup for LearnHub, built with HTML + Bootstrap 5 + vanilla JS + custom CSS. No build step, no framework.

## Files

| File | What it does |
| --- | --- |
| `index.html` | Page + popup markup, form fields, Bootstrap CDN |
| `script.js` | Open/close, validation, password strength, fake submit |
| `styles.css` | Popup overlay, card, close button, strength bar, messages |
| `readme.md` | This file |

## How to run

1. Unzip the folder.
2. Keep all 4 files in the **same folder**.
3. Open `index.html` in a browser (double-click it, or use Live Server in VS Code).
4. Click **Register Now**.

> Needs internet on first load for the Bootstrap CDN. The popup itself works offline once Bootstrap is cached.

## Features

- Popup opens on button click, closes via X button, overlay click, or `Esc`
- Body scroll is locked while the popup is open, focus moves into the form
- Real validation (Bootstrap `was-validated` + `checkValidity()`):
  - Name: at least 2 characters
  - Email: valid email format
  - Phone: 10-15 digits, allows `+`, spaces, `-` (`type="tel"`, not `type="number"`)
  - Password: 8+ chars, checked live
  - Confirm password: live match check via `setCustomValidity()`
  - Terms checkbox: required
- Password strength meter: Weak / Medium / Strong
  - Scores length + lowercase + uppercase + digit + symbol
- Submit: button disables to prevent double-submit, shows "Registering...", then "Registration successful!" and auto-closes after 2s
- Form fully resets every time the popup reopens

## How to connect a real backend

In `script.js`, replace the `setTimeout` demo block with:

```js
const res = await fetch('/api/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ name, email, phone, password }),
});
if (!res.ok) throw new Error('Registration failed');
```

Never `console.log` the password. Send it only over HTTPS to your API, and hash it server-side.

## Fixes vs the original version

- Validation messages now actually appear
- Phone no longer uses `type="number"` (which stripped leading `0` / `+`)
- No more `alert()` for password mismatch
- No password logged to console
- Strength meter has Medium state + text label, empty = no colour
- Close button no longer reuses Bootstrap's `.btn-close` with `&times;` inside it
- Double-submit prevented, timers cleared on manual close

## Customise

- Change colours in `styles.css` (`.popup-content`, `.password-strength span.*`)
- Change popup width: `.popup-content { width: 500px; }`
- Change strength rules: `getPasswordStrength()` in `script.js`
