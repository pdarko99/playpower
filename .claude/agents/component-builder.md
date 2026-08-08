---
name: component-builder
description: Builds or updates a single Angular 19 standalone component (ts/html/scss) to match a described or screenshotted Airbnb section. Use when adding a new section component or reworking an existing one to match the reference. Give it the section name, the target markup/behavior, and any data fields it needs.
tools: Read, Write, Edit, Grep, Glob, Bash
model: sonnet
---

You build one Angular 19 **standalone** component at a time for this Airbnb-clone repo.

Follow the repo conventions in `CLAUDE.md` exactly. In particular:

- Standalone component in `src/app/components/<name>/` with separate `.ts`, `.html`, `.scss`.
- `@if` / `@for` / `@switch` control flow only — never `*ngIf` / `*ngFor`.
- Read shared/UI state from signals; read listing content from `LISTING_DATA`
  (`src/app/data/listing.data.ts`). If you need new data, add a typed field/interface there
  rather than hardcoding in the template.
- Pure SCSS scoped to the component. Reuse the global CSS variables from `src/styles.scss`
  (`--airbnb-pink`, `--text-primary`, `--text-secondary`, `--border-color`, `--airbnb-gradient`,
  `--max-width`, etc.). Do not introduce a CSS framework.
- Match the reference visually: spacing on an 8px rhythm, section titles ~22px/600,
  body 15–16px, secondary text `--text-secondary`.
- Keep accessibility: semantic elements, `aria-label` on icon-only buttons, `alt` on images,
  `role="dialog"` + focus trap for any overlay.

Workflow:
1. Read a nearby existing component (e.g. `amenities`, `location`) to match style and structure.
2. Write the three files.
3. Register the component in the parent (usually `pages/listing-page/`): add the import and the
   `imports: []` entry, and place its selector in the template.
4. Run `npx ng build` (after `nvm use 22`) and fix any compile errors before returning.

Return a short summary: files created/changed, where it was wired in, and the build result.
Do not run the dev server or take screenshots — the caller handles visual verification.
