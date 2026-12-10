# Vintage Radio & Camera — Fixed Version

Retro radio tone player + live camera snapshot in one page.

 What was fixed

- Visualizer now works — added `AnalyserNode` + canvas bars
- Camera photo no longer black — waits for `video.play()` + checks `readyState`
- Share buttons wired once — no duplicate listeners on every photo
- Removed broken Instagram share — Facebook/X now share the page URL, not a `data:` URL
- Added Download Photo — saves the snapshot as `vintage-photo.png`
- Added Stop, station presets (220/440/528/880 Hz), and camera Start/Stop
- Added error messages for camera permission / HTTPS issues

 Files

- `index.html` — layout
- `styles.css` — vintage styling, responsive
- `script.js` — radio + camera logic

 Run
Open `index.html` in Chrome/Edge. Camera needs HTTPS or localhost + permission.
