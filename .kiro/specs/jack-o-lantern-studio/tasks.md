# Tasks — Jack-o'-Lantern Studio

Spec: `.kiro/specs/jack-o-lantern-studio/` — Costume Contest, Kiroween 2026.
Status note (29 Nov 2026): Kiro CLI 3.7.1 is installed on the VM but login is
pending — it needs Wahyu's Kiro account (free Builder ID or Google/GitHub
social login, device flow). Tasks below were implemented by the Muse agent
following this spec; once Kiro CLI is logged in, re-run the tasks through
Kiro CLI (`kiro-cli chat` in this directory) so the agent executes, reviews,
and verifies them — that is what the submission write-up must describe
honestly.

- [x] 1. Scaffold project structure
  - Create `index.html`, `css/style.css`, `js/app.js`, `LICENSE` (MIT),
    `README.md`, `.gitignore` (must NOT list `.kiro/`), and the `.kiro/`
    spec/steering/hooks files.
  - _Requirements: 8.1, 8.2, 8.3_

- [x] 2. Implement pumpkin rendering (layered canvases)
  - Offscreen glow + skin layers, pristine skin copy, display canvas
    compositing, stem drawn on top, rAF flicker loop.
  - _Requirements: 1.1, 5.1_

- [x] 3. Implement Carve + Restore tools
  - Pointer events (mouse + touch), brush size 8–64, destination-out
    erase, clipped pristine-skin repaint, stroke ends cleanly on
    pointerleave/cancel.
  - _Requirements: 1.1, 1.2, 1.3, 1.4, 4.1_

- [x] 4. Implement stencils (6 faces) + random face
  - Classic, Spooky, Happy, Cat, Ghost, Vampire as shape lists; stencil
    replaces previous carving; "Summon Random Face" picks one at random.
  - _Requirements: 2.1, 2.2, 2.3, 2.4_

- [x] 5. Implement stamp tool (eye / nose / mouth)
  - Click carves one shape at the click point; no-op outside the pumpkin.
  - _Requirements: 3.1, 3.2_

- [x] 6. Implement undo / new pumpkin
  - Undo stack of skin snapshots (cap 20), "New Pumpkin" resets skin and
    clears history + saved state.
  - _Requirements: 4.2, 4.3, 4.4_

- [x] 7. Implement candle + day/night
  - Candle toggle (glow on/off, flicker only when lit), Night toggle
    (dark sky + stars vs dusky purple-orange day).
  - _Requirements: 5.1, 5.2, 5.3_

- [x] 8. Implement save PNG + autosave/resume
  - 1024×1024 composite PNG download; localStorage autosave (debounced)
    + restore on load, guarded with try/catch.
  - _Requirements: 6.1, 6.2, 6.3_

- [x] 9. Implement haunted-house presentation
  - Dark palette, Creepster display font + fallbacks, animated bats + fog
    (pointer-events none), responsive stacked mobile layout.
  - _Requirements: 7.1, 7.2, 7.3_

- [x] 10. Verify locally
  - `node --check js/app.js`; serve via `python3 -m http.server` and
    `curl` all three files (HTTP 200); run `scripts/smoke-check.mjs`
    (every id referenced in JS exists in HTML).
  - _Requirements: 8.1, 8.3_

- [x] 11. Kiro CLI pass
  - Logged in and ran `kiro-cli chat` in this directory.
  - Reviewed index.html, css/style.css, js/app.js against requirements.md.
  - Fixed two gaps: (1) stencil click was wiping the undo stack (Req 4.2/4.3);
    (2) day-mode CSS gradient was purple-only, not dusky purple-orange (Req 5.3).
  - Re-ran all task-10 verifications: node --check, smoke-check.mjs, HTTP 200
    for all three files. All pass.
  - Session recorded in KIRO-NOTES.md. Done 2026-11-28.

- [ ] 12. Deploy + demo video + submit (later steps, not this build)
  - Deploy to Firebase Hosting (free) or GitHub Pages; record <3 min
    YouTube demo; create public GitHub repo (LICENSE + `.kiro/` at root);
    enter submission on Devpost before Sat 5 Dec 2026, 05:00 WIB.
