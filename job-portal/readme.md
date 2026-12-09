# CareerBridge — Unified Job Portal

CareerBridge combines the useful front-end ideas from the three supplied ZIP projects into one responsive, browser-based application.

## Files

- `index.htm` — the complete page structure and sections.
- `styles.css` — responsive layout, typography, cards, forms and print styling.
- `scrt.js` — job search, saved jobs, portfolio preview, resume builder, multi-step application, local history and contact/share interactions.
- `readme.md` — this guide.

## Combined features

### Job portal
- Search sample jobs by keyword, location and category.
- Sort job results.
- Save and remove jobs from a local shortlist.
- Choose Apply Now on a job to prefill the application position.

### Portfolio
- About/profile details, experience, education, skills and projects.
- Edit profile details and see the portfolio preview update.
- Save the profile preview in browser local storage.

### Resume builder
- Enter contact details, summary, experience, education and skills.
- Preview the resume.
- Use Print / Save PDF to print or save it as a PDF from the browser.

### Job application
- Four-step application flow: personal details, experience, skills, documents and cover letter.
- Add or remove experience and skill fields.
- Basic password-strength feedback.
- Save a local application history.

### Interview preparation and contact
- Starter interview prompts.
- Contact form prepares an email in the visitor's default mail app.
- LinkedIn, Facebook and X sharing links.

## Run it

1. Extract the ZIP file.
2. Keep all four files in the same folder.
3. Open `index.htm` in a modern browser.

No build tools, package installation or server are required for the front-end demo.

## Important limitations and safety

This is a **front-end demonstration**, not a production job platform.

- The job listings are sample data written in `scrt.js`; they are not live vacancies.
- There is no backend, database, employer dashboard, real login, secure account system or global user database.
- Saved jobs, profile details and application history use this browser's `localStorage`. They remain on this device/browser and are not sent to an employer.
- The resume file field is a UI field only; this demo does not upload or transmit the selected file.
- The contact form opens a `mailto:` draft. It does not send email itself.
- There is no payment processing. Do not enter card details, PayPal passwords or other payment credentials. Real payments must use the official provider checkout flow and a secure backend.
- Do not use this demo to collect real passwords or sensitive applicant data. A production version needs server-side validation, authentication, access controls, secure file storage, privacy notices and data-retention controls.
- The original React portfolio's email server and the original job portal's placeholder API / Google Forms / Calendar endpoints are not carried over as working integrations. They require real service credentials, configuration and a backend.

## Customise the sample jobs

Edit the `jobs` array near the top of `scrt.js`. Each job has an `id`, `title`, `company`, `location`, `category`, `type`, `level`, `salary`, `description` and `date`.

## Browser support

Use a recent version of Chrome, Edge, Firefox or Safari. Google Fonts are loaded from the internet; the site otherwise runs locally. Browser storage must be enabled for saved jobs, profile details and application history.

## Source projects combined

This project consolidates features from:
- `JobApplicationForm.zip` — personal details, dynamic work experience and skill fields, password feedback and multi-step application structure.
- `JobPortal.zip` — portfolio sections for about, experience, education, projects, skills and contact.
- `job-portal.zip` — job search/listings, filters, saved jobs, resume builder, interview preparation and social sharing.

The three original projects had placeholder endpoints and incomplete integrations; this unified version makes the supported front-end interactions work locally and documents what still needs a backend.
