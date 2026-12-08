# Enhanced Tooltip Example — Upgraded

© 2026 KarthikCodingSolutions. All Rights Reserved.

Accessible, dependency-free custom tooltips built with vanilla HTML, CSS, and JS.
No Bootstrap, no jQuery.

Font Awesome 5 Font Awesome 6 (fa-brands)
Layout not responsive Responsive layout, sticky header, prefers-reduced-motion support
Files
index.html  — demo page (header, demo buttons, feature cards, footer)
style.css   — layout + button + tooltip styles
script.js   — tooltip logic (create, position, show/hide)
README.md   — this file
How to run
Just open index.html in a browser — no build step, no server needed.

Internet is only needed for the Font Awesome CDN. Tooltips work offline.

How to use

```html
<button data-toggle="tooltip"
        data-placement="top"
        data-tooltip-type="success"
        title="Hello!">
  Hover me
</button>
```

Attributes
Attribute Values Default Description
data-toggle tooltip — Marks an element as a tooltip trigger
data-placement top, bottom, left, right, auto top Where the tooltip appears. auto picks top/bottom to fit. Flips automatically if it would overflow.
data-tooltip-type success, error, info, warning —Colour variant. Omit for default dark tooltip.
title any text —Tooltip text. Moved to data-original-title at runtime so the native tooltip doesn't also show.
Accessibility
role="tooltip" + unique id + aria-describedby on the trigger
Shows on focus, hides on blur
Escape dismisses it
Tap toggles on touch devices; tapping outside closes it
Respects prefers-reduced-motion
Customising
Tooltip colours: edit --tooltip-bg and .tooltip-success / .tooltip-error / etc. in style.css
Gap between trigger and tooltip: change GAP in script.js (default 10)
Max width: change max-width on .tooltip in style.css (default 260px)
Browser support
Modern browsers (Chrome, Edge, Firefox, Safari). Uses getBoundingClientRect, requestAnimationFrame, and matchMedia — no polyfills needed.

© 2026 KarthikCodingSolutions. All Rights Reserved.
