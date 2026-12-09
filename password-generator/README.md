# Advanced Password Generator — Upgraded

Vanilla HTML / CSS / JS generator using `crypto.getRandomValues`. No dependencies.

## Files

- `index.html` — Length slider, character types, custom specials, output, history
- `script.js` — Secure generation, entropy, strength, copy
- `styles.css` — Layout, output box, responsive
- `README.md` — This file

## How to run

    open index.html
    # or
    python3 -m http.server 8000

## Features

- Length 8-64 via slider + number input (synced)
- Upper / Lower / Numbers / Custom Specials
- Exclude similar characters, No repeated characters
- Generate 1-20 passwords at once, each with its own Copy button
- Guarantees at least one character from every selected type
- Entropy (bits) + strength label + estimated crack time
- Show / Hide toggle (masked by default)
- History is session-only — never saved to localStorage, Clear History button

## What was fixed vs. the original

 Bug  Fix

 `index.html` linked to `style.css`, repo file was `style.css` / `styles.css` mismatch  Linked to `styles.css` consistently

 Random picker used `crypto_value / (2^32-1) * n` — biased, and `2^32-1` is wrong divisor  Rejection sampling `randInt(n)` — unbiased
 Exclude-similar bug: picked index from filtered length but indexed into unfiltered string, so I / O / l / 0 could still appear  Filter the pool first, then pick from the filtered pool
 No guarantee each selected type appears — a 12-char password could have zero numbers  First char from each selected type, then fill + shuffle
 `generateMultiplePasswords()` called `generatePassword(fakeEvent)` in a loop, overwriting output each time  Generates a real list, renders all with individual Copy buttons
 Entropy used hardcoded special set, ignoring custom specials  Entropy from actual pool size `length * log2(poolSize)`
 Strength was arbitrary points, capped oddly  Strength from entropy: <40 Weak, <60 Medium, <80 Strong, else Very strong
 Copy copied empty string if nothing generated, no feedback  Copy disabled by empty check, button shows Copied!
 History in a textarea with no clear, implied persistence  Labelled session-only, Clear History button, never written to storage
 `button:focus { outline: none }` killed keyboard focus  `focus-visible` outline restored
 Length 8-128 but never validated on submit  Validated on submit, range now 8-64 (128-char passwords are unwieldy)

## Security note

Use `crypto.getRandomValues` (as here), never `Math.random()`, for passwords. Do not paste real passwords into any website or share history. For real accounts, use a password manager.

## Customise

- Default specials: edit the `value` in `index.html`
- Length limits: edit `min` / `max` in `index.html` + `validate()` in `script.js`
- Crack-time guess rate: edit `perSec` in `script.js`
