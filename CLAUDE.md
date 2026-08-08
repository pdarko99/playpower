# CLAUDE.md — Airbnb Listing Page Clone

Project conventions and workflow for Claude Code when working in this repo.

## What this is

A pixel-oriented, **frontend-only** clone of an Airbnb listing page
("Romantic Jacuzzi 1BHK Candolim | Mirashya UG10") built for the Playpower Labs assignment.
Reference: `https://airbnb-clone-umber-two.vercel.app/`. Live: `https://playpower-seven.vercel.app`.

## Runtime & commands

- **Node 22+ is required** (Angular 19). Always `nvm use` first (`.nvmrc` = 22); Node 18 will fail.
- `npm start` — dev server on http://localhost:4200
- `npm run build` — production build → `dist/airbnb-clone/browser`
- Deploy: `vercel --prod` (config in `vercel.json`; remote build pinned to Node 22 via `package.json` `engines`).

## Architecture conventions

- **Angular 19 standalone components** — no NgModules. Each component is its own folder under
  `src/app/components/<name>/` with `.ts` / `.html` / `.scss`.
- **New control flow only** — use `@if` / `@for` / `@switch`, never `*ngIf` / `*ngFor`.
- **Signals for state** — shared UI state lives in `src/app/services/photo.service.ts` as
  `signal()` / `computed()`. Prefer signals over `BehaviorSubject` for view state.
- **Pure SCSS, no CSS framework** — one component = one stylesheet. Global tokens
  (colors, spacing, fonts) are CSS variables in `src/styles.scss`. Brand pink is `#E31C5F`;
  the Reserve gradient is `--airbnb-gradient`.
- **All data is a typed constant** — `src/app/data/listing.data.ts` (`LISTING_DATA` + interfaces).
  There is no backend; swapping this constant for an HTTP call is the single data seam.
- **Images** are real assets under `public/images/` (served from the site root, e.g.
  `images/<uuid>.jpeg`). `public/` is the Angular assets input.
- **Accessibility matters** — overlays (`photo-tour`, `lightbox`) are `role="dialog"`,
  focus-trapped, and keyboard-navigable (Esc, ←/→). Keep this when editing them.

## The three views

1. **Listing page** (`pages/listing-page/`) composes all section components and mounts the two
   overlays via `@if` on `PhotoService` signals.
2. **Photo Tour** overlay — categorized grid of all photos.
3. **Lightbox** overlay — single-photo viewer, layered above the tour.

## Working style

- Keep scope focused: build only what the reference actually shows; match it, don't embellish.
- After a non-trivial UI change, verify it renders — see the `visual-verify` skill
  (`.claude/skills/visual-verify/`) for the headless-Chrome screenshot workflow used here.
- Reference the reference site's design via provided screenshots — the live site is behind a
  Vercel bot checkpoint that blocks automated fetches, so don't rely on scraping it.
