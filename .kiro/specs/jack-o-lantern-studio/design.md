# Design — Jack-o'-Lantern Studio

## Overview

A single-page static web app. Three files plus fonts:

```
index.html      # layout, controls, canvas
css/style.css   # haunted theme, layout, animations (bats, fog)
js/app.js       # all logic: drawing, tools, state, persistence
```

No framework, no bundler, no backend. The page must work by opening
`index.html` from any static host.

## Architecture

### Rendering model — layered canvases

The pumpkin is composed every animation frame from layers:

1. **Glow layer** (offscreen canvas, 640×640): a radial warm gradient
   centred on the candle position, with a flicker factor applied per frame.
   Only visible through carved holes.
2. **Skin layer** (offscreen canvas, 640×640): the pumpkin body — orange
   radial gradient, vertical ribs (darker curved strokes), soft highlight,
   subtle noise. Carving erases pixels here with
   `globalCompositeOperation = 'destination-out'`.
3. **Display canvas** (visible, 640×640): each frame draws glow, then skin,
   then the stem + vine on top (so carving can never erase the stem).

A pristine copy of the skin (`skinPristine`) is kept so the Restore tool can
repaint skin inside a clipped circle.

### Tools

| Tool | Pointer action |
|---|---|
| Carve | erase skin along stroke (`destination-out`, round caps) |
| Restore | repaint pristine skin inside brush circle (clipped `drawImage`) |
| Stamp (eye/nose/mouth) | carve one shape at click point |

Stencils are lists of shapes in pumpkin-local coordinates (640×640 space,
pumpkin centre ≈ (320, 330), body rx ≈ 240, ry ≈ 230). Shape kinds:
`poly` (point list), `ellipse` (cx, cy, rx, ry, rotation). Carving a shape =
fill it on the skin layer with `destination-out`.

### State

- `tool`: 'carve' | 'restore' | 'stamp'
- `stamp`: 'eye' | 'nose' | 'mouth'
- `brush`: 8–64 px
- `candleOn`: boolean (glow + flicker)
- `night`: boolean (scene theme)
- `undoStack`: data-URL snapshots of the skin layer, capped at 20
- Persistence: `localStorage['jols-skin']` = skin data URL, saved debounced
  500 ms after each change; restored on load.

### Animation

One `requestAnimationFrame` loop: compute flicker
(`0.82 + 0.18 * noise(t)`) and re-compose the display canvas. Bats and fog
are pure CSS animations on decorative elements with `pointer-events: none`.

### Fonts

Google Fonts: `Creepster` (display headings) + `Inter` (body), with
serif/sans-serif fallbacks so the page still works offline.

## Data flow

```
pointer event → tool handler → mutate skin layer → push undo snapshot
            → debounce autosave → rAF loop re-composes display canvas
```

Save PNG: draw background + glow + skin + stem onto a fresh 1024×1024
canvas, `toBlob`, trigger download via a temporary `<a>` element.

## Error handling

- localStorage may be unavailable (private mode): wrap in try/catch, app
  keeps working without persistence.
- Fonts may fail offline: fallback font stacks keep the page readable.
- Pointer leaves canvas mid-stroke: stroke ends cleanly on `pointerup` /
  `pointerleave` / `pointercancel`.

## Testing strategy

- `node --check js/app.js` on every save (Kiro hook
  `.kiro/hooks/js-check-on-save.json`).
- Static smoke check: serve with `python3 -m http.server`, `curl` the three
  files (expect HTTP 200), and verify every element `id` referenced in
  `js/app.js` exists in `index.html` (script `scripts/smoke-check.mjs`,
  run with `node`).
- Manual QA in a real browser before recording the demo video: carve a
  stroke, apply each stencil, toggle candle/day-night, undo, save PNG.
