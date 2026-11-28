---
inclusion: always
---

# Tech — Jack-o'-Lantern Studio

## Stack

- Vanilla HTML, CSS, JavaScript. No framework, no bundler, no build step.
- Canvas 2D API for all pumpkin rendering (layered offscreen canvases).
- Google Fonts: `Creepster` (display) + `Inter` (body), with serif /
  sans-serif fallbacks so the page works offline.
- `localStorage` for autosave (guarded with try/catch — optional).
- No backend, no network API calls, no API keys, no dependencies.

## Constraints

- Must run as static files from any static host (Firebase Hosting, GitHub
  Pages, or plain `python3 -m http.server`).
- Must work on mobile: responsive layout, touch carving via Pointer Events,
  `touch-action: none` on the canvas.
- Keep the total payload small (single HTML + one CSS + one JS file).
- No copyrighted assets: all art is drawn procedurally (canvas/SVG/CSS).
  Fonts are OFL-licensed Google Fonts.
- Browser support: any modern evergreen browser (Canvas 2D, Pointer
  Events, localStorage).

## Conventions

- Files: `index.html` at root, `css/style.css`, `js/app.js`.
- JavaScript: plain script, `'use strict'`, no modules (works from
  `file://` too). All element ids in `index.html` must exist — verified by
  `scripts/smoke-check.mjs`.
- Canvas internal resolution is fixed 640×640; CSS scales it responsively.
- English UI text (submission materials must be in English).
