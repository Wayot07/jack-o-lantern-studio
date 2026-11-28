---
inclusion: always
---

# Structure — Jack-o'-Lantern Studio

```
kiroween-2026/
├── index.html                  # layout, controls, canvas
├── css/
│   └── style.css               # haunted theme, layout, bat/fog animations
├── js/
│   └── app.js                  # all logic (drawing, tools, state, persistence)
├── scripts/
│   └── smoke-check.mjs         # node check: ids referenced in JS exist in HTML
├── .kiro/
│   ├── specs/jack-o-lantern-studio/
│   │   ├── requirements.md     # user stories + acceptance criteria
│   │   ├── design.md           # architecture, layers, data flow
│   │   └── tasks.md            # implementation plan with status
│   ├── steering/
│   │   ├── product.md          # why this app exists
│   │   ├── tech.md             # stack + constraints
│   │   └── structure.md        # this file
│   └── hooks/
│       └── js-check-on-save.json  # node --check after JS saves
├── LICENSE                     # MIT
├── README.md                   # what it is, how to run, how to submit
├── KIRO-NOTES.md               # honest log of Kiro usage
└── .gitignore                  # NEVER list .kiro/ here (disqualification risk)
```

## Rules

- `.kiro/` is part of the submission: it must be committed to the public
  GitHub repo. Never add it (or any sub-folder) to `.gitignore`.
- Keep app code in `js/app.js` only; keep styling in `css/style.css` only.
- The spec is the source of truth: change the spec first when a feature
  changes, then the code, then `tasks.md` status.
