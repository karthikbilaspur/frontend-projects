# Daily Pulse — News Website

Vanilla HTML / CSS / JS news site. No build step, no API key needed.

## Files

- `index.htm` — Header, category nav, search, hero, grid, article dialog
- `script.js` — Articles data, filter, search, bookmarks, article view
- `styles.css` — Sticky header, hero, card grid, dark mode, responsive
- `README.md` — This file

## How to run

    open index.htm
    # or
    python3 -m http.server 8000
    # then open http://localhost:8000/NewsWebsite/index.htm

Note: the file is `index.htm` (not `.html`) as requested. Most servers serve it fine, but if yours only serves `.html`, rename it to `index.html` — no code change needed.

## Features

- 12 sample articles across Tech / World / Sports / Business / Science
- Featured article hero (only on All + no search)
- Category filter, live search (title + excerpt + body)
- Read full article in a dialog
- Bookmarks: Save / Saved, persisted in `localStorage`, filter via Bookmarks button
- Dark / Light theme toggle
- Responsive: 3 columns → 2 → 1, sticky header
- Empty state when no articles match

## How to use real news

Replace the `ARTICLES` array in `script.js` with a fetch call. Example with NewsAPI (needs a free key):

    const res = await fetch(`https://newsapi.org/v2/top-headlines?country=in&apiKey=YOUR_KEY`);
    const data = await res.json();
    // map data.articles to {id, cat, title, excerpt, body, author, date, read, img}

Or use GNews / The Guardian API the same way. Keep the same object shape so `render()` keeps working.

## Customise

- Articles: edit `ARTICLES` in `script.js`
- Categories: add a button in `index.htm` + a `cat` value in articles
- Colours: edit `.tag`, `.cats button.active` in `styles.css`
- Bookmark storage key: `newsBookmarks` in `script.js`
