# KIRO-NOTES.md — honest log of how Kiro was used

Kiroween 2026 entry: **Jack-o'-Lantern Studio** (Costume Contest).
This file records exactly what Kiro did and what was done by other means, so
the submission write-up stays truthful.

## 2026-11-29 — setup

- **Kiro CLI installed** on the Linux VM from the official installer
  (`curl -fsSL https://cli.kiro.dev/install`), per kiro.dev docs.
  Verified: `kiro-cli 3.7.1`, `kiro-cli --help` works.
- **Login: DONE 29 Nov ~03:43 WIB.** Wahyu approved the device-flow code
  (GVDT-PBGV); `kiro-cli whoami` now returns "Logged in with Builder ID,
  samsunghape333@gmail.com". (Was PENDING before that.) Login uses a free
  AWS Builder ID account, or a Google/GitHub social login:
  - `kiro-cli login --license free --use-device-flow` (device-code flow —
    the CLI prints a URL + code to approve in the browser), or
  - `kiro-cli login --license free --social google` (or `--social github`).
  No account was created from this VM — that is Wahyu's own step, with his
  own email, in his own browser.
- **Credit request also needs that Kiro account first:** the Credit Request
  Form (https://forms.gle/ykuadfNyNdWdbJfH9) requires a Kiro user ID or AWS
  account ID + the category name ("Costume Contest") + project details.
  Deadline: **Wed 2 Dec 2026, 03:00 WIB**. Review takes 48 business hours;
  credits must be redeemed before 4 Dec and expire 31 Dec 2026.

## Spec-driven development (Kiro format, authored for Kiro CLI)

The project was structured exactly the way Kiro's spec-driven workflow
expects, following the official docs at kiro.dev/docs:

- `.kiro/specs/jack-o-lantern-studio/requirements.md` — user stories +
  acceptance criteria (EARS-style).
- `.kiro/specs/jack-o-lantern-studio/design.md` — layered-canvas
  architecture, tools, state, data flow, testing strategy.
- `.kiro/specs/jack-o-lantern-studio/tasks.md` — 12 discrete tasks with
  status; tasks 1–10 implemented, task 11 is the Kiro CLI pass (blocked on
  login), task 12 is deploy/video/submit.
- `.kiro/steering/product.md`, `tech.md`, `structure.md` — foundation
  steering files (`inclusion: always`), per the steering docs.
- `.kiro/hooks/js-check-on-save.json` — v1 hook schema from the hooks docs:
  `PostFileSave` on `*.js` runs `node --check js/app.js`; a `Stop` hook
  reminds the agent to run the smoke check.

## Implementation

- Tasks 1–10 were implemented by the Muse agent **following the Kiro spec
  above** (spec first, code second, tasks marked done as they landed).
- Task 11 ran 29 Nov ~03:44–03:48 WIB via `kiro-cli chat` (non-interactive,
  logged in as Builder ID samsunghape333@gmail.com) — see the session note
  below. Before that, the Kiro CLI agent had not yet run a turn on this
  project, because login was pending.

## What to write in the submission (once task 11 is done)

- Spec-driven development with Kiro CLI: requirements → design → tasks,
  steering docs guiding every turn, hooks enforcing checks on save.
- Which Kiro surface was used (CLI), and how the spec workflow compared
  with plain vibe coding (structure first, verifiable acceptance criteria,
  reviewable tasks).
- Do NOT claim Kiro IDE/Web/Crew usage, custom agents, MCP, or
  property-based testing unless they were actually used.


## 2026-11-29 (Sunday) — Task 11: Kiro CLI review pass

**Session:** kiro-cli chat, task 11 — review code against requirements.md, fix gaps, re-run verification.

### What was reviewed

- index.html: layout, all element ids, accessibility attrs, stencil buttons, tool/stamp/atmosphere controls, touch-action:none on stage canvas.
- css/style.css: dark palette, Creepster font, bat+fog animations (pointer-events:none), responsive breakpoint, day/night backgrounds.
- js/app.js: carve/restore/stamp tools, 6 stencil definitions + random, undo stack (cap 20), New Pumpkin reset, candle glow + flicker loop, night/day toggle, 1024x1024 PNG export, localStorage autosave (guarded), keyboard shortcuts.

### Gaps found and fixed

1. Stencil click wiped undo history (js/app.js): applyStencil() called pushUndo() then discarded the stack with undoStack.length=0, violating Req 4.2 and 4.3. Fix: removed that line. The sequence pushUndo()->resetPumpkin(false)->s.carve() is now correct; only New Pumpkin clears history (Req 4.4).

2. Day-mode gradient not dusky purple-orange (css/style.css): body.day used a purple-only gradient, failing Req 5.3. Fix: changed to #5d3567->#7d4433->#2a1245 (purple-to-orange transition).

### Verification results

- node --check js/app.js: SYNTAX OK (exit 0)
- node scripts/smoke-check.mjs: OK (17 ids used, all present in HTML)
- HTTP 200 index.html (5300 bytes): OK
- HTTP 200 css/style.css (6732 bytes): OK
- HTTP 200 js/app.js (18002 bytes): OK
