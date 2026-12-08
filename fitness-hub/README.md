# Fitness Hub 💪

Transform Your Body, Elevate Your Life — a complete gym website in pure HTML / CSS / JS, merging the Fitness Hub + FitForge pastes into one working site.

## Files — only these 4

| File | What it does |
|---|---|
| `index.html` | Structure — hero, features, coaches, testimonials, workout plan, progress, forum, booking, auth, subscribe, contact, footer |
| `styles.css` | Green + dark gym theme, responsive cards, slider, forms |
| `script.js` | All logic — coaches, testimonials, plan generator, progress, forum, booking, auth demo, subscribe, contact, localStorage |
| `README.md` | This file |

## Run it

Just open `index.html` in a browser. No build, no server, no database needed.

Or: `python -m http.server 8000` → visit `http://localhost:8000`

## Features

- 4 coaches with search + specialty filter, View Details toggle, Book coach
- Testimonial slider — Prev / Next, no more hidden testimonials
- Workout Plan Generator — goal × level actually produces exercises (original generated an empty list)
- Progress Tracking — log workouts, saved in `localStorage`, total minutes shown
- Community Forum — post + name, saved in `localStorage`
- Book a Class — name / email / date / time / class, saved, bookings listed, success message
- Demo Register / Login — tab switch, browser-only, no real server. Never enter a real password.
- Newsletter Subscribe + Contact form — with confirmation messages
- Footer: © KarthikCodingSolutions. All rights reserved. (year auto-updates)

## What was fixed vs the original paste

- `coach1.jpg` / `coach2.jpg` missing → emoji avatars, no broken images
- Duplicate IDs (`name`, `email`, `password` reused across forms) → every form has unique IDs, so booking no longer reads the contact form
- `fetch('/register')`, `fetch('/book')`, etc. with no server → replaced with working `localStorage` demo logic
- Testimonial CSS hid all but the first card with no slider JS → working Prev / Next slider
- Workout plan generated `exercises: []` → real exercise tables per goal × level, trimmed when time < 30 min
- `shareProgress`, `progressInsights`, `wearableIntegration` referenced `userData` that did not exist → removed dead code
- Missing closing tags / stray `});` → clean, valid structure
- Backend used hardcoded JWT `'secretkey'`, plain `mongodb://localhost`, no validation → not shipped; demo warns it is browser-only

## Caption for Instagram

> Built Fitness Hub 💪 — coaches, workout plan generator, progress tracking, forum & class booking in one page. No backend needed.
> Day X of #100day100websites
> #HTML #CSS #JavaScript #Frontend #WebDevelopment #Fitness #GymWebsite #100day100websites
