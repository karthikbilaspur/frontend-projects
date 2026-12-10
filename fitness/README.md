# Fitness Studio Hub — Combined Project

Made from 2 projects: (1) Fitness Testimonial Slider + (2) Support Form → 1 project.

 The idea
Testimonials build trust → Support converts it. One page, two sections, plus extras that connect them.

 Files (exactly 4)
| File | What it does |

|---|---|
| `index.html` | Structure only: header, hero, testimonials, support, tickets, FAQ, footer. No inline JS/CSS. |
| `styles.css` | All styling: CSS variables, light/dark theme, responsive grid, slider, cards, forms, animations, reduced-motion. |
| `script.js` | All logic. No frameworks (no React/Vue/Swiper). Only small vanilla-JS libraries written in this file. |
| `README.md` | This file. |

 How to run

1. Keep all 4 files in the SAME folder.
2. Double-click `index.html`. No build, no server, no install.
3. Needs internet only for the member photos (`randomuser.me`).

 Facilities added

 `index.html` — more facilities

- Skip link, semantic header/main/footer, ARIA labels
- Theme toggle (🌙/☀️), language selector (demo), top nav
- Hero stats that update live: average rating, stories shown, your tickets
- Testimonial controls: category, rating, sort, search, clear, shuffle, favourites-only, slides-per-view, autoplay delay slider
- “Need help like this?” on every card → jumps to Support + pre-fills description
- Support: priority legend, character counter, file info, CC/BCC
- My Tickets section: search, status filter, mark resolved/reopen, clear all
- FAQ with `<details>` accordions, chatbot quick chips

`styles.css` — more facilities

- CSS variables + `[data-theme="dark"]` dark mode
- Responsive: 3 → 2 → 1 cards, stacked forms on mobile
- Card fade-in animation, toast animation, slider transition
- `@media (prefers-reduced-motion: reduce)` — disables animation
- Pill colours for Low/Medium/High priority

`script.js` — JS libraries, NOT frameworks

Inside `script.js` there are 5 tiny libraries, all plain JS:

1. Store — `get()`/`set()` wrapper for `localStorage`. Saves testimonials, tickets, theme.
2. Toast — `Toast.show(msg)` bottom notification.
3. Slider — vanilla replacement for Swiper: `go/next/prev/paint/autoplay`, dots, keyboard ←/→.
4. Validator — email check + `err()` that writes inline error messages.
5. Chatbot — keyword replies for price / timings / testimonial / support.

Plus: filter/sort/search, favourites, shuffle, export JSON, ticket CRUD, file-type/size check, character counter.

> Why no framework? The original used Swiper (a library) + broken inline code. This version keeps the *library idea* (small reusable libs) but with zero dependencies, so a beginner can read every line.

 What was fixed from the originals
Project 1: broken nested `</div>`s, pagination/buttons outside slider, `fade + slidesPerView:3` conflict, JS referenced `#autoplay-delay` / `#autoplay-enabled` that didn't exist, invalid `<meta>` inside cards, fake caching/CRM/social code removed.
Project 2: priority `<select>` was empty on load, reCAPTCHA mixed v2 + v3, attachment was wrongly required, server field names mismatched.

 To make it real (next step)

- Testimonials: `POST` new ones to your API instead of `localStorage`.
- Support: `POST FormData` to `/submit-support-form`, add reCAPTCHA v3 + CSRF on the server.
- Replace `randomuser.me` photos with your own members (with permission).

 Combine ideas (if you want v2)

1. Trust → Help funnel (built in): “Need help like this?” pre-fills support.
2. Low-rating testimonial (1–3★) auto-opens support.
3. Show 5★ testimonials beside the form when Billing is picked.
4. Member Dashboard: testimonials = “member stories”, support = “my tickets”.
