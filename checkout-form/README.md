# A 3-step secure checkout page with order summary, promo codes, card validation, UPI / COD, and a demo payment flow. No real money is processed

Part of the 100 Days, 100 Websites challenge by KarthikCodingSolutions.

HTML
CSS
JavaScript
Demo Only

⚠️ DEMO ONLY — Do NOT enter real card details. Card is validated locally with Luhn check and never sent to a server. Only masked data (**** **** **** 4242) is logged to console.

✨ Features
🧾 3-Step Checkout Flow
Contact — Full Name, Email, Phone
Shipping Address — Address, City, State, ZIP / Pincode, Country
Payment — Card / UPI / COD
Progress bar + Step 1 of 3 indicator
Previous / Next navigation with validation on each step
Auto-focus on step heading for accessibility
💳 Card Payment — Real Validation
Auto-formatting: 4242 4242 4242 4242 as you type
Luhn Check: Rejects invalid card numbers
Brand Detection: Visa, Mastercard, Amex, RuPay
Expiry Validation: MM/YY format + expired card check
CVV Validation: 3-4 digits, with "What is this?" helper
Demo Card: 4242 4242 4242 4242 | Expiry: 12/28 | CVV: 123 | Any name
📱 Other Payment Methods
UPI: name@okhdfcbank validation
COD: Cash on Delivery — adds extra ₹49 COD fee automatically
🎟️ Promo Codes
Code Discount
KCS50 50% OFF
WELCOME10 10% OFF
Invalid code shows error
Only one promo can be applied
🧾 Order Summary (Live)
Web Dev Pro Course — ₹999
Project Templates Pack — ₹199
Subtotal: ₹1,198
Discount, Shipping (Free), COD Fee, Grand Total — all update live
Pay button total updates too: 🔒 Pay ₹1,199
💾 Other Features
Draft Save: Form auto-saves to localStorage — refresh and continue where you left off
Success Screen: Order ID like KCS-482913, receipt, masked card
Start New Order: Resets everything
Dark / Light Mode toggle
Toast Notifications for errors / success
Loading Spinner: "Processing payment securely... Do not refresh."
Responsive: Mobile-first, 1-column on phone
SEO Ready: Meta, OG tags, semantic HTML

🛠️ Tech Stack
Tech Used For
HTML5 Structure, semantic form, autocomplete attributes
CSS3 Grid, Flexbox, CSS Variables, Dark Mode, Animations
JavaScript (ES2024) Validation, Luhn, formatting, totals, LocalStorage
Google Fonts Inter
No frameworks. No backend. No build step.

📁 Project Structure
checkout-form/
├── index.html      # Main UI - 3-step form + order summary
├── styles.css      # Styling - dark/light theme, form, summary
├── script.js       # Validation, Luhn, promo, totals, demo payment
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
Step 1: Name: Karthik Kumar | Email: you@example.com | Phone: +91 98765 43210 → Next
Step 2: Address: 123 MG Road, Bengaluru | City: Bengaluru | State: Karnataka | ZIP: 560001 → Next
Step 3: Select Card
Card: 4242 4242 4242 4242
Name: KARTHIK KUMAR
Expiry: 12/28
CVV: 123
Tick I agree to Terms
Promo: Try KCS50 in Order Summary → 50% OFF
Click Pay → See loading → Success + Order ID
Test Invalid Cases
Empty name → "Enter your full name"
Bad email → "Enter a valid email"
Card 1234... → "Invalid card number (Luhn check failed)"
Expiry 01/20 → "Card expired"
No Terms tick → "Please accept Terms & Privacy"

🔒 Security Note
This is a frontend demo for learning:

No real payment gateway (Razorpay / Stripe) is connected
No card data is sent anywhere
Never use this code for real payments without a proper PCI-compliant gateway + backend
To make it real, you would need: Backend + Razorpay / Stripe + HTTPS + PCI compliance.

🔮 Future Ideas
 Razorpay / Stripe test mode integration
 Save addresses
 GST invoice download (PDF)
 Email receipt via backend
 Address auto-fill via Pincode API
👨‍💻 Author
KarthikCodingSolutions

Helps beginners to pro developers learn web development with practical projects, clean code & real examples.

HTML • CSS • JavaScript
© 2026 KarthikCodingSolutions. All Rights Reserved.

📄 License
This project is open for learning purposes. Feel free to use it, remix it, and build your own version — with credit to KarthikCodingSolutions.

Made with HTML, CSS & JavaScript ❤️
