# PlayCart — Play. Earn. Shop.

PlayCart combines the two supplied project ideas into one small, modern browser experience:

- **Rock Paper Scissors arena** inspired by `RockPaperScissorsUsingReactandPython`: play against a bot, track wins/losses/draws, build a streak, and earn points.
- **ShopNow-inspired storefront**: browse and search products, filter categories, sort products, save a wishlist, manage a cart, and complete a clearly labelled demo checkout.
- **The bridge between them**: wins award PlayPoints. Every 100 points can be redeemed for ₹10 off at demo checkout. A three-win streak awards a bonus.

## Files

This project intentionally contains exactly four files:

| File | Purpose |
|---|---|
| `index.htm` | Semantic page structure and dialogs |
| `script.js` | Product data, game logic, cart, wishlist, points, local persistence |
| `styles.css` | Responsive visual design, motion, and accessibility states |
| `readme.md` | Setup and feature documentation |

## Run it

No build step, package manager, backend, database, or API key is required.

1. Keep all four files in the same folder.
2. Open `index.htm` in a modern browser.
3. Set your player name using the profile chip.
4. Play Rock Paper Scissors to earn points, then add products to your bag.
5. At checkout, choose whether to apply your available points.

For the smoothest local development experience, serve the folder with any static HTTP server (for example, VS Code Live Server). It also works when opened directly as a local file in modern browsers.

## Features

### Game arena
- Rock, paper, scissors against a random bot.
- Win/loss/draw counters and round number.
- 25 points per win.
- 50 bonus points for a three-win streak.
- Resettable game statistics.

### Store
- Eight sample products across Tech, Style, and Home.
- Search, category filters, and sorting by featured, price, or rating.
- Wishlist and quantity-aware shopping bag.
- Responsive product cards and empty states.

### PlayPoints
- Balance, wins, and demo order count shown in the dashboard.
- 100 points = ₹10 discount.
- Points can be applied at checkout, capped at the order subtotal.

### Local profile and persistence
- Editable player name.
- Cart, wishlist, points, game stats, and demo orders persist in browser `localStorage` on the current device/browser.

## Important scope and security notes

This is a **frontend-only prototype**, not a production commerce platform.

- There is no real account registration, password authentication, server, shared leaderboard, multiplayer matchmaking, chat service, or cross-device sync.
- The original ZIPs describe these ideas, but their backend/frontend implementations were incomplete or inconsistent. This combined version implements the core playable game and shopping flow in a self-contained static site rather than pretending those server features work.
- Checkout is a simulation. It does **not** collect payment details, connect to Stripe, place a real order, reserve inventory, or arrange delivery.
- `localStorage` is device/browser-local and is not secure storage for sensitive information. Do not enter payment or private account data.
- Product listings and prices are sample/demo content.
- Google Fonts are loaded remotely; system sans-serif fallbacks are used if unavailable.

## Customization

- Edit the `products` array near the top of `script.js` to change products, prices, categories, ratings, tags, and emoji artwork.
- Change win rewards in `play()` in `script.js`.
- Change the points conversion in `renderCart()`, `preview()`, and `placeOrder()` (currently 100 points = ₹10).
- Change colors and layout tokens in `:root` in `styles.css`.

## Browser support

Designed for current versions of Chrome, Edge, Firefox, and Safari. Uses modern JavaScript, CSS Grid/Flexbox, native `<dialog>`, and `localStorage`. Reduced-motion preferences are respected.

## Version

**PlayCart 1.0 — December 2026**

The interface uses a responsive layout, semantic landmarks, accessible labels, live status announcements, keyboard-operable native controls, and reduced-motion handling. “Latest upgrades” here means a modernized frontend implementation; no third-party framework is needed for this four-file constraint.
