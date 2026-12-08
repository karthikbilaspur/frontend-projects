# GreenFunder 🌱

Crowdfunding for green projects — solar, reforestation, clean water, recycling and ocean restoration.

This build turns the pasted React + Express + PayPal sketch into a **working front-end demo that runs with no backend**. Open `index.html` and it works.

## Files

| File | What it does |
|---|---|
| `index.html` | Structure — header/hero, search + filters, project grid, create form, about/FAQ, donate modal, footer |
| `style.css` | Green theme — replaces the old blue `#00698f` theme, responsive cards, progress bars, modal |
| `script.js` | All logic — seed projects, render, search/filter/sort, create, donate, localStorage |
| `README.md` | This file |

## Run it

Just open `index.html` in a browser. No build, no server, no database needed.

Or: `python -m http.server 8000` → visit `http://localhost:8000`

## Features

- 6 starter projects with emoji cover, category badge, goal / raised / progress bar
- Search, category filter, sort (newest / most raised / closest to goal / lowest goal)
- Create a project — saved to `localStorage`, appears instantly at the top
- Donate — quick amounts ($10/$25/$50/$100), custom amount, recurring checkbox, simulated confirmation
- Project details — updates list in a Details popup
- Live stats — total raised, project count, donation count
- Demo Login — saves a fake `token` in `localStorage`, like the original app did
- Reset demo data — restores the 6 starter projects
- About + FAQ, responsive on mobile
- Footer: © KarthikCodingSolutions. All rights reserved. (year auto-updates)

## What was in the original paste — and what was fixed

| Original | Problem | This build |
|---|---|---|
| `App.js` (React) | One shared `amount` state for ALL projects — typing in one donation box changed every box. No validation, no refresh after create/donate, `console.log` only. | Per-project donate modal, validation, instant re-render, persisted state |
| `server.js` (Express) | `project.raised += amount` on `undefined` → `NaN`, no `express.json()`, no `raised: 0` default, hardcoded `secretkey`, PayPal `YOUR_CLIENT_ID` placeholders, donation saved even if payment failed, no `try/catch` | Demo documents the correct flow in FAQ; no fake backend needed |
| `routes` file | Used `Project`, `User`, `Donation`, `authenticate` without importing/defining them; `res.render(...)` with no view engine set up | Replaced with working front-end sections: Details / About / FAQ |
| CSS | Old blue theme, `.project` had no card layout, nav/header/footer disconnected | Green theme, card grid, hero, modal, responsive breakpoints |

## To go full-stack (if you want it later)

1. Add `express.json()`, `raised: 0`, validation, env vars (`JWT_SECRET`, PayPal keys) — never hardcode secrets.
2. Save donation **only after** payment succeeds; use `findByIdAndUpdate` with `$inc` to avoid race conditions.
3. Replace the demo donate in `script.js` with `fetch('POST /donate/:id')` + real PayPal/Stripe checkout.
4. Add auth pages, donation history (`GET /donations/history`), and project detail pages from the original routes.

## Caption for Instagram

> Built GreenFunder 🌱 — crowdfunding for the planet!
> Solar, reforestation, clean water & recycling projects, donate + create in one page. No backend needed.
> Day X of #100day100websites
> #HTML #CSS #JavaScript #Frontend #WebDevelopment #GreenTech #Crowdfunding #100day100websites
