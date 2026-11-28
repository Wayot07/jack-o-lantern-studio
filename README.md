# Jack-o'-Lantern Studio 🎃

**Carve a pumpkin in your browser. Light the candle. Preview the face before
you cut the real one — no mess, no ruined pumpkins.**

Built for **Kiroween 2026** (Costume Contest category) with Kiro — spec-driven
development using Kiro CLI, specs, steering, and hooks.

## What it is

A single-page virtual pumpkin-carving studio:

- **Freehand carving** — drag on the pumpkin with mouse or touch; the skin
  erases to reveal the candle glow underneath. Brush size 8–64 px.
- **6 stencil faces** — Classic, Spooky, Happy, Cat, Ghost, Vampire — plus
  **Summon Random Face**.
- **Stamp tool** — place individual eyes, noses, and mouths to build a custom
  face.
- **Restore + Undo** (20 steps) and **New Pumpkin**.
- **Candle glow** with a flickering flame, and a **Day/Night** scene toggle.
- **Save PNG** (1024×1024) — use it as the template for your real pumpkin.
- **Autosave** — your pumpkin is restored when you come back (localStorage).
- **Haunted-house presentation** — bats, drifting fog, full-moon sky, and a
  spooky display font. No account, no tracking, no server.

## Run it

No build step, no dependencies. Serve the folder statically:

```bash
python3 -m http.server 8000
# open http://localhost:8000/
```

Or deploy the folder as-is to Firebase Hosting / GitHub Pages.

## Checks

```bash
node --check js/app.js          # syntax check
node scripts/smoke-check.mjs    # every id used in JS exists in HTML
```

## How it was built (Kiro usage)

See [KIRO-NOTES.md](KIRO-NOTES.md) and the spec in
`.kiro/specs/jack-o-lantern-studio/` (requirements, design, tasks), the
steering docs in `.kiro/steering/`, and the hook in `.kiro/hooks/`.

## License

MIT — see [LICENSE](LICENSE).
