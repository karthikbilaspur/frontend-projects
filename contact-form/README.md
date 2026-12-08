# KarthikCodingSolutions — Advanced Contact Form 📩

A 3-step multi-language contact form with dynamic fields, validation, drag & drop file upload, honeypot anti-spam, draft saving, and dark mode.

Part of the 100 Days, 100 Websites challenge by KarthikCodingSolutions.

HTML
CSS
JavaScript
i18n

✨ Features
🧾 3-Step Flow
General — Name, Email, Phone, Subject
Details — Dynamic fields based on Subject + Priority
Message & File — Message (500 chars), File Upload, Agreement
Step dots + progress bar: Step 1 of 3 — 33%
Previous / Next with validation on each step
Auto-focus on step heading for accessibility
🧠 Dynamic Fields (Smart Form)
Fields in Step 2 change based on Subject in Step 1:

Subject Shows
Sales Inquiry Company *, Budget, Timeline
Support Request Order / Ticket ID, Issue Type (Bug / Payment / Account / Other)
General Inquiry Topic
🌐 Multi-Language (i18n)
Top-right language switcher:

🇬🇧 English
🇪🇸 Español
🇫🇷 Français
All labels, buttons, errors, and thanks page translate instantly — no reload.

📁 File Upload
Drag & Drop + Click to browse
Allowed: JPG, PNG, PDF — Max 5MB
Image preview thumbnail, PDF shows 📄 icon + size
Remove file button ✕
Keyboard accessible: Enter / Space to open picker
🛡️ Anti-Spam — Honeypot
Hidden website field that humans never see
If a bot fills it, form shows fake success and discards it
No reCAPTCHA key needed for demo
For production: Add Cloudflare Turnstile key in script.js
💾 Other Features
Draft Save: Form auto-saves to localStorage — refresh and continue
Validation: Name, valid email regex, phone, subject, message min 10 chars, agreement checkbox
Character Counter: 0 / 500 for message
Thank You Page: Summary of Name, Email, Subject, Priority, Message, File + Send Another button
Toast Notifications: Sent / Failed / Validation messages
Dark / Light Mode toggle
Responsive: Mobile-first, 1-column on phone
Accessibility: role="alert", aria-label, aria-valuenow, focus management, semantic HTML
SEO Ready: Meta, OG tags, semantic HTML
🛠️ Tech Stack
Tech Used For
HTML5 Structure, semantic form, autocomplete
CSS3 Grid, Flexbox, CSS Variables, Dark Mode, Animations
JavaScript (ES2024) i18n, validation, dynamic fields, FileReader, LocalStorage, Fetch
Google Fonts Inter
No frameworks. No backend needed for demo. No build step.

📁 Project Structure
contact-form/
├── index.html      # Main UI - 3-step form, hero, social, footer
├── styles.css      # Styling - dark/light theme, steps, dropzone
├── script.js       # i18n, validation, dynamic fields, upload, submit
└── README.md       # This file
🚀 How to Run
Option 1: Double-click (Easiest)
Download / Clone this project
Open index.html in any browser
Option 2: VS Code Live Server (Recommended)
Open folder in VS Code
Install Live Server extension
Right-click index.html → Open with Live Server

🧪 How to Test
Step 1: Name: Karthik Kumar | Email: you@example.com | Subject: Sales Inquiry → Next
Step 2: See Company / Budget / Timeline appear → Fill Company → Next
Step 3: Message: I want a portfolio website... (min 10 chars) → Drag a JPG / PDF → Tick agreement → Send Message
See Toast ✅ Message sent successfully! → Thank You page with summary
Click Send Another Message to reset
Test Other Cases
Change Subject to Support Request → See Order ID / Issue Type
Change Language to Español / Français → Whole form translates
Upload >5MB or .exe → "Invalid file. Use JPG, PNG or PDF under 5MB."
Leave Message empty → "Please enter a message (min 10 characters)."
Refresh mid-form → Draft restores
🔌 Connect to Real Email (Production)
By default FORM_ENDPOINT = '' = Demo Mode (simulated 900ms
success).

👨‍💻 Author
KarthikCodingSolutions

Helps beginners to pro developers learn web development with practical projects, clean code & real examples.
100+ Projects | HTML • CSS • JavaScript
© 2026 KarthikCodingSolutions. All Rights Reserved.

📄 License
This project is open for learning purposes. Feel free to use it, remix it, and build your own version — with credit to KarthikCodingSolutions.

Made with HTML, CSS & JavaScript ❤️
