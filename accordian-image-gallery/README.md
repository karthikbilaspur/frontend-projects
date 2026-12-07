# Accordion Image Gallery

A beautiful, responsive accordion image gallery built with HTML, CSS & JavaScript.

All images are squeezed together in a row. Hover or click on one — it expands big while the others shrink. Smooth, premium feel with very little code.

© 2026 KarthikCodingSolutions • All rights reserved.

✨ Features
Accordion effect — Closed panels flex: 1, active panel flex: 5
Smooth animation — transition: flex 0.6s cubic-bezier(0.25, 1, 0.3, 1)
Hover on desktop, tap on mobile
Keyboard support — Tab to focus, Enter / Space to expand
Vertical accordion on mobile — stacks below 768px
Title + description — shows only when a panel is expanded
How it works box — toggle button explains the HTML / CSS / JS logic
Branded footer — social icons + copyright
No libraries, no build step — pure HTML / CSS / JS
🖼️ Gallery Panels

Title Location
01 The Alps Switzerland
02 Golden Coast Maldives
03 Emerald Forest Oregon, USA
04 Neon City Tokyo, Japan
05 Sahara Dunes Sahara
Images are free stock photos from Unsplash — they load directly from images.unsplash.com, no download needed.

📁 Project Structure
accordion-gallery/
├── index.html    # Structure — header + 5 panels + footer
├── style.css     # Styling — flex layout, animation, responsive, footer
├── script.js     # Logic — click / keyboard to add .active
└── README.md     # This file

🚀 How to Run
Option 1 — Just open it
Download / extract the folder
Keep all files in the same folder
Double-click index.html
Option 2 — VS Code Live Server
Open the folder in VS Code
Right-click index.html → Open with Live Server
No server, no npm, no build needed.

🧠 How It Works
1.HTML — index.html
Five `article.panel` elements sit inside `main.gallery`.
Each panel has an image, a `.content` block (tag + title + description), and a `.number`.

```html
<main class="gallery">
  <article class="panel active" tabindex="0">
    <img src="..." alt="Mountains">
    <div class="content">
      <span class="tag">Switzerland</span>
      <h2>The Alps</h2>
      <p>...</p>
    </div>
    <span class="number">01</span>
  </article>
  <!-- 4 more panels -->
</main>
```

</main>
2. CSS — style.css
The magic is just 2 lines:

.panel { flex: 1; transition: flex 0.6s cubic-bezier(0.25, 1, 0.3, 1); }
.panel.active { flex: 5; }
Plus:

.panel.active .content → opacity: 1 (text fades in only when expanded)
::after gradient at the bottom for readability
@media (max-width: 768px) → flex-direction: column, active panel height: 320px
3. JS — script.js
Click adds .active to one panel, removes it from all others:

panels.forEach(panel => {
  panel.addEventListener('click', () => {
    panels.forEach(p => p.classList.remove('active'));
    panel.classList.add('active');
  });
});
Keyboard + How-it-works toggle are also in script.js.

🎨 Customization
Change images / titles:
Edit the 5 `<article class="panel">` blocks in index.html — change src, alt, .tag, h2, and p.

Change how much it expands:
In style.css, change flex: 5 in .panel.active to flex: 3 (less) or flex: 7 (more).

Change animation speed:
In style.css, change 0.6s in .panel { transition: ... }.

Add more panels:
Copy-paste any `<article class="panel">` block, change its number / content. No JS change needed.

Change social links:
In index.html, search for class="social-btn" and replace the href values with your real profiles. Currently demo links for KarthikCodingSolutions.

📱 Responsive
Screen Layout
Desktop > 768px Horizontal accordion, hover + click
Mobile ≤ 768px Vertical accordion, tap to expand (80px → 320px)

📄 License / Credits
Code © 2026 KarthikCodingSolutions • All rights reserved.
Images: Unsplash (free stock photos)
Built with HTML • CSS • JS
