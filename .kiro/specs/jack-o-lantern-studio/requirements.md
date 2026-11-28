# Requirements — Jack-o'-Lantern Studio

**Project:** Jack-o'-Lantern Studio — a virtual pumpkin-carving studio (Costume Contest category, Kiroween 2026)
**Status:** spec authored 29 Nov 2026. Implementation follows this spec.
**Stack:** vanilla HTML/CSS/JS, zero build step, zero backend, zero API keys. Static site.

## Introduction

People love carving jack-o'-lanterns for Halloween, but a real pumpkin is
messy, one mistake ruins the face, and you cannot preview the result in the
dark before you cut. Jack-o'-Lantern Studio lets anyone carve, preview, and
share a glowing jack-o'-lantern in the browser — test the face first, then
carve the real pumpkin with confidence. The whole experience is wrapped in a
polished, unforgettable haunted-house UI: flickering candlelight, drifting
fog, bats, and a spooky display font.

## Requirements

### Requirement 1: Carve a pumpkin with pointer input

**User Story:** As a visitor, I want to carve into a pumpkin with my mouse or
finger, so that I can design a face the way I would with a real knife.

#### Acceptance Criteria

1. WHEN the visitor drags the pointer over the pumpkin with the Carve tool
   selected THEN the pumpkin skin is erased along the stroke, revealing the
   candle glow underneath.
2. WHEN the visitor changes the brush size THEN subsequent strokes use the new
   width (8–64 px).
3. WHEN the visitor drags outside the pumpkin body THEN nothing is erased
   outside the pumpkin silhouette.
4. WHEN the visitor uses a touch device THEN carving works with touch drag
   (no page scroll while carving).

### Requirement 2: Stencil faces

**User Story:** As a visitor, I want one-click stencil faces, so that I can
get a great-looking pumpkin instantly even if I cannot draw.

#### Acceptance Criteria

1. WHEN the visitor clicks a stencil button THEN that face is carved onto the
   pumpkin immediately.
2. WHEN the visitor clicks a stencil THEN any previous carving is replaced
   (fresh pumpkin first).
3. THE Studio SHALL offer at least 6 stencils: Classic, Spooky, Happy, Cat,
   Ghost, Vampire.
4. WHEN the visitor clicks "Summon Random Face" THEN a random stencil is
   carved.

### Requirement 3: Stamp tool

**User Story:** As a visitor, I want to stamp individual eyes, noses, and
mouths, so that I can build a custom face piece by piece.

#### Acceptance Criteria

1. WHEN the visitor selects a stamp (eye, nose, or mouth) and clicks the
   pumpkin THEN that shape is carved at the clicked position.
2. WHEN the visitor stamps outside the pumpkin body THEN nothing is carved.

### Requirement 4: Restore and undo

**User Story:** As a visitor, I want to fix mistakes, so that one wrong cut
does not ruin my pumpkin.

#### Acceptance Criteria

1. WHEN the visitor uses the Restore tool THEN pumpkin skin is painted back
   along the stroke.
2. WHEN the visitor clicks Undo THEN the last carving action is reversed.
3. THE Studio SHALL keep at least 20 undo steps.
4. WHEN the visitor clicks "New Pumpkin" THEN the pumpkin returns to
   uncarved and the undo history is cleared.

### Requirement 5: Candle glow and day/night

**User Story:** As a visitor, I want to see my pumpkin glow like a real lit
jack-o'-lantern, so that I can preview how it looks in the dark.

#### Acceptance Criteria

1. WHEN the candle is lit THEN carved areas glow warm yellow-orange and the
   glow flickers like a real flame.
2. WHEN the visitor toggles the candle off THEN carved areas go dark (no
   glow) but the cuts remain visible.
3. WHEN the visitor toggles Night mode THEN the scene background turns dark
   with stars; in Day mode the scene is a dusky purple-orange.

### Requirement 6: Save and resume

**User Story:** As a visitor, I want to keep and share my pumpkin, so that my
work is not lost.

#### Acceptance Criteria

1. WHEN the visitor clicks "Save PNG" THEN a PNG image of the current
   pumpkin (1024×1024) downloads.
2. WHEN the visitor reloads the page THEN their last pumpkin is restored from
   the browser (localStorage).
3. WHEN the visitor clicks "New Pumpkin" THEN the saved pumpkin is cleared.

### Requirement 7: Haunted-house presentation

**User Story:** As a visitor, I want the whole page to feel like Halloween
night, so that the experience is memorable (Costume Contest criterion).

#### Acceptance Criteria

1. THE page SHALL use a dark haunted palette (near-black purple background,
   orange + purple accents) and a spooky display font for headings with a
   readable fallback.
2. THE page SHALL include animated bats and drifting fog that do not block
   interaction with the pumpkin.
3. THE page SHALL be usable on mobile (layout stacks, canvas scales, touch
   carving works).

### Requirement 8: Free, static, no accounts

**User Story:** As the developer, I want the app to run anywhere for free, so
that judges can open it without signup, keys, or a server.

#### Acceptance Criteria

1. THE app SHALL run as static files (index.html + css + js) with no build
   step and no server code.
2. THE app SHALL NOT call any network API and SHALL NOT require any key,
   account, or login.
3. THE app SHALL load and be interactive from any static host (e.g. Firebase
   Hosting, GitHub Pages).
