# GharKaKhana — Static Website

A refreshed, responsive, four-file frontend based on the supplied GharKaKhana project.

## Files

- `index.html` — page structure and content (menu, story, contact, cart drawer)
- `styles.css` — responsive styling and layout
- `script.js` — menu filtering, cart interactions, browser-local cart persistence, and contact-form validation
- `README.md` — this guide

## Run locally

No build tools, Python, Flask, database, or package installation are required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

For a local development server, run this command from the extracted folder:

```bash
python -m http.server 8000
```

Then visit `http://localhost:8000`.

## Features

- Responsive landing page with navigation, menu, story, and contact sections
- Menu catalogue based on the five dishes in the supplied `routes.py`
- Search and category filters
- Add-to-cart and quantity controls
- Cart persists in the current browser using `localStorage`
- Contact form client-side validation and demo confirmation
- Accessible labels, status announcements, keyboard Escape-to-close for cart, and reduced-motion support

## Important: frontend-only limitations

The original ZIP contains Flask/Python code for server-side features. This package intentionally removes all Python files and is a **static frontend only**.

The following are not implemented or connected:

- User accounts, login, registration, and admin permissions
- Server-side menu and inventory management
- Order submission or order history
- Real contact-message delivery
- Stripe payments, refunds, or payment webhooks
- ShipStation shipping quotes, labels, or tracking
- Email notifications, database storage, analytics, and server-side validation

The cart is stored only in the visitor's browser. The checkout button displays a demo notice; it does not place an order or collect payment details. The contact form validates fields locally but does not transmit or save the message. Do not treat this as a production ordering/payment system until a secure backend or trusted commerce service is connected.

## Catalogue and currency

The five menu items and their prices are carried over from the original `routes.py` sample menu. Prices are displayed in USD, matching the original values. Menu imagery is loaded from Unsplash, so an internet connection is required for those images and Google Fonts.

## Customization

- Edit the `menuItems` array near the top of `script.js` to change dishes, descriptions, categories, prices, or image URLs.
- Change typography, colours, spacing, and responsive breakpoints in `styles.css`.
- Edit headings and page sections in `index.html`.

## Security note

This static project does not process card data and should not be extended to collect raw card numbers, expiry dates, or CVC values in browser forms. For real payments, use a PCI-compliant provider flow such as hosted checkout and verify payment events on a trusted server.
