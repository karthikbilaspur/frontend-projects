# 🌀 Circle Animation — KarthikCodingSolutions

> Level 3 Pro • HTML • CSS • JavaScript • No libraries • 60 FPS

Orbiting circles with particles, trails, physics, 3D tilt, Web Audio sound and mouse interaction.

![Preview](https://img.shields.io/badge/HTML5-orange) ![CSS3](https://img.shields.io/badge/CSS3-blue) ![JS](https://img.shields.io/badge/JS-ES2024-yellow) ![License](https://img.shields.io/badge/License-MIT-green)

## ✨ Features

| Feature | Description |

|---|---|

| Orbit System | 4–24 circles in 3 rings, mixed / clockwise / counter-clockwise |
| Trails | Canvas fade trail — toggle on/off |
| Physics | Spring + gravity mode, circles lag and bounce |
| 3D Tilt | `rotateX / rotateY` on circles |
| Particles | 80 floating particles + click burst (18 particles) |
| Sound | Web Audio API beep — **no `sound.mp3` file needed** |
| Mouse Attract | Circles gently follow your cursor |
| Presets | Calm 😌 / Party 🎉 / Chaos 🌪️ |
| Controls | Speed, Count, Orbit Size, Theme (Rainbow / Neon / Ocean / Sunset) |
| FPS Meter | Live FPS + particle count |
| Keyboard | `Space` = Pause, `B` = Burst |
| Dark / Light | Theme toggle |
| Responsive | Mobile + touch support |

## 🐛 Bugs Fixed From Old Version

| Old Bug | Fix |

|---|---|
| Nested `addEventListener` inside `toggle-3d` click — 3D & Physics never worked first click | Flat listeners, each toggle works independently |
| `new Audio('sound.mp3')` — file missing → 404, no sound | Web Audio oscillator, zero files |
| `mousemove` overwrote speed slider (`speed = 0.01 + mouseX...`) | Mouse now only attracts, slider controls speed |
| `window resize` called `animateCards()` → duplicate `requestAnimationFrame` loops, speed doubled | Resize only resizes canvas |
| Physics toggle set `gravity` but gravity was applied to particles only, not cards | Physics now applies spring + gravity to cards |
| `card.style.transform` overwritten by pulse then 3D | Combined transform in one string |
| No pause / reset / burst | Added buttons + keyboard |

## 📁 Files

circle-animation/
├── index.html   # Structure + meta info
├── styles.css   # Layout, cards, panel, dark mode
├── script.js    # Orbit, particles, trails, physics, sound
└── README.md    # This file

## 🚀 How To Run

1. Download / extract ZIP
2. Keep all files in same folder
3. Open `index.html` in browser (double-click)

No server, no build, no `npm install` needed.

## 🎛️ Try This

1. Set **Speed → 0.10**, click **Party** preset
2. Click anywhere on stage → Burst 💥
3. Turn on **Physics** → circles wobble with gravity
4. Turn on **Sound** → burst plays a beep
5. Press **Space** to pause, **B** to burst

## 🛠️ Tech Used

- **HTML5** — Semantic, meta, OG tags
- **CSS3** — Grid, Flexbox, Variables, Dark Mode
- **JavaScript ES2024** — `requestAnimationFrame`, Canvas 2D, Web Audio API
- **Performance** — `will-change`, single RAF loop, canvas trail fade

## 📸 Customization

Edit in `script.js`:
js
count = 12;        // number of circles
speed = 0.05;      // orbit speed
gravity = 0.02;    // physics gravity
themeName = 'rainbow'; // rainbow | neon | ocean | sunset

## 📄 License

© 2026 **KarthikCodingSolutions**. All Rights Reserved.

Made with HTML, CSS & JavaScript.
