# Login Form — Upgraded

A clean, accessible, vanilla HTML / CSS / JS login form. No backend, no dependencies.

## Files

- `index.html` — Structure: login, CAPTCHA, Remember Me, Forgot Password modal
- `styles.css` — Layout, floating labels, strength bar, modal, loader
- `script.js` — Validation, CAPTCHA, strength meter, show/hide password, modal
- `README.md` — This file

## How to run

Just open it — no build step:

    open index.html

Or:

    npx serve .
    python3 -m http.server 8000

## Features

- Floating labels that actually work (`:placeholder-shown`, no `required` hack)
- Username OR email validation
- Password strength meter + coloured bar (Weak / Medium / Strong)
- Show / hide password with accessible `aria-label`
- Inline CAPTCHA (no `prompt()`), with refresh button
- Forgot Password modal with backdrop click + `Esc` to close, email validation
- Loading overlay + success state
- Remember Me remembers username only

## What was fixed vs. the original

| Bug | Fix |

|---|---|
| `index.html` linked to `style.css` but file was `styles.css` — no styles loaded | Linked to `styles.css` |
| Password saved in `localStorage` in plaintext — major security flaw | Removed. Only username is remembered |
| CAPTCHA via `prompt()` + displayed as plain text | Inline input + refresh, code regenerates on failure |
| Floating label used `input:valid` — label jumped even when empty/invalid | Uses `:placeholder-shown` |
| Forgot Password modal never submitted, no backdrop/Esc handling | Working validation + close handling |
| FontAwesome kit URL was a placeholder (`your-fontawesome-kit.js`) | Replaced with emoji toggle, zero external deps |
| `loading-overlay` / `success-message` used inline `style.display` | Uses `hidden` attribute |
| No email format check, `validateUsername` accepted 1 char | Min 3 chars for username, regex for email |

## Security note

This is a front-end demo only. Do not use it for real auth without a backend:

- Never store passwords in `localStorage` / `sessionStorage` / cookies
- Validate + hash on the server, use HTTPS, HttpOnly cookies / tokens
- Replace the `setTimeout` fake login in `script.js` with a real `fetch('/api/login', ...)` call
- Use a real server-side CAPTCHA (e.g. reCAPTCHA / hCaptcha), not a client-side 6-digit code

## Customise

- Colours: change `#4CAF50` in `styles.css`
- Password rules: edit `validatePassword()` / `getPasswordStrength()` in `script.js`
- CAPTCHA length: edit `generateCaptcha()` in `script.js`
