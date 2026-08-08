# Airbnb Listing Page Clone — Playpower Labs

A pixel-oriented clone of an Airbnb listing page for **"Romantic Jacuzzi 1BHK Candolim |
Mirashya UG10"** (Candolim, Goa), built with **Angular 19** and pure **SCSS**. Frontend-only —
all listing content lives in a typed TypeScript constant.

**Live demo:** https://playpower-seven.vercel.app

## Views

1. **Listing page** — header with search bar, hero photo grid, title/host/highlights,
   description, amenities, availability calendar, reviews, stylised location map, host profile
   with co-hosts, "Things to know", and a "More stays nearby" carousel. Sticky reservation card.
2. **Photo Tour** overlay — all 43 photos grouped by category (Living room, Bathroom, Bedroom,
   Exterior, Kitchen, Gym, Pool), opened from "Show all photos" or any hero image.
3. **Lightbox** overlay — full-screen single-photo viewer with prev/next, keyboard ←/→,
   counter, and Esc to close.

Plus a **sticky section-nav** (Photos · Amenities · Reviews · Location + price + Reserve) that
appears on scroll and scroll-spies the current section, and **focus-trapped** overlays.

## Tech stack

- **Angular 19** — standalone components, `@if`/`@for` control flow, **signals** for state
- **SCSS** per component (no CSS framework)
- **Angular animations** for overlay transitions
- **Vercel** static hosting (SPA rewrite in `vercel.json`)

## Requirements

- **Node.js 22+** (Angular 19 requires it — see `.nvmrc`)

```bash
nvm use            # picks up .nvmrc (Node 22)
npm install
npm start          # dev server at http://localhost:4200
npm run build      # production build → dist/airbnb-clone/browser
```

## Project structure

```
src/app/
├── data/listing.data.ts        # all property data (typed constant)
├── services/photo.service.ts   # signal-based overlay/lightbox state
├── pages/listing-page/         # composes sections + mounts overlays
└── components/
    ├── header/  section-nav/  hero-gallery/  property-info/  amenities/
    ├── calendar/  reviews/  location/  host-profile/  things-to-know/  nearby/
    ├── reservation-card/  footer/
    └── photo-tour/  lightbox/   # the two overlays
```

## Architecture

See **[ARCHITECTURE.md](./ARCHITECTURE.md)** (with Mermaid diagrams) and the pre-rendered
**[ARCHITECTURE.png](./ARCHITECTURE.png)** — covers the component tree, signal-based data flow,
and a production-scale system design.

## Assets

Listing photos and avatars are the real assets from the reference listing, served from
`public/images/`.
