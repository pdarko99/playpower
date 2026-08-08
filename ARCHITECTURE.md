# Architecture — Airbnb Listing Page Clone

A pixel-oriented clone of an Airbnb listing page ("Romantic Jacuzzi 1BHK Candolim | Mirashya
UG10") built with **Angular 19** standalone components and pure **SCSS**. The app is
frontend-only: all listing content lives in a typed TypeScript constant, and three views
(Listing page, Photo Tour overlay, Lightbox overlay) are driven by a small signal-based
service.

> The Mermaid diagrams below render natively on GitHub, in VS Code (with the Markdown
> Preview Mermaid extension), and in most Markdown tools. A production-scale diagram is in
> [§5](#5-production-scale-architecture). A **pre-rendered image of all diagrams** is in
> [`ARCHITECTURE.png`](./ARCHITECTURE.png) for viewing without any Mermaid tooling.

---

## 1. Tech stack

| Concern            | Choice                                                            |
| ------------------ | ----------------------------------------------------------------- |
| Framework          | Angular 19 (standalone components, `@if` / `@for` control flow)    |
| Change detection   | Zoneless-leaning: `provideZoneChangeDetection({ eventCoalescing })` + **signals** |
| Styling            | Pure SCSS per component (no CSS framework) + one global `styles.scss` |
| Animations         | `@angular/animations` (`provideAnimations`)                        |
| State              | `PhotoService` with Angular **signals** / `computed`               |
| Data               | Static typed constant (`LISTING_DATA`) — no backend                |
| Build              | Angular application builder (esbuild) → static bundle              |
| Hosting            | Vercel (static output + SPA rewrite to `index.html`)               |
| Runtime            | Node 22+ for build (`.nvmrc` = 22)                                 |

---

## 2. Component architecture

Bootstrapped standalone from `main.ts` → `AppComponent` (inline `<router-outlet>`).
A single route renders `ListingPageComponent`, which composes every section component and
conditionally mounts the two overlays.

```mermaid
graph TD
    subgraph Bootstrap
        M[main.ts<br/>bootstrapApplication] --> AC[AppComponent<br/>router-outlet]
        CFG[app.config.ts<br/>providers: Router, Animations, ZoneCoalescing]
        RT[app.routes.ts<br/>'' → ListingPage]
        CFG -.-> M
        RT -.-> AC
    end

    AC --> LP[ListingPageComponent]

    subgraph "Listing view (always rendered)"
        LP --> H[HeaderComponent<br/>logo · search · nav]
        LP --> HG[HeroGalleryComponent<br/>5-image grid · Show all photos]
        LP --> PI[PropertyInfoComponent<br/>title · host · highlights · rating]
        LP --> AM[AmenitiesComponent]
        LP --> RV[ReviewsComponent<br/>category ratings · review cards]
        LP --> LOC[LocationComponent<br/>map placeholder]
        LP --> RC[ReservationCardComponent<br/>sticky · price breakdown]
        LP --> F[FooterComponent]
    end

    subgraph "Overlays (@if conditional)"
        LP -->|@if isPhotoTourOpen| PT[PhotoTourComponent<br/>category tabs · photo grid]
        LP -->|@if isLightboxOpen| LB[LightboxComponent<br/>full-screen viewer · ←/→]
    end

    HG -. openPhotoTour() .-> PS((PhotoService<br/>signals))
    PT -. openLightbox(i) .-> PS
    LB -. next/prev/close .-> PS
    LP -. reads isPhotoTourOpen / isLightboxOpen .-> PS

    DATA[(listing.data.ts<br/>LISTING_DATA)] --> PS
    DATA --> PI
    DATA --> AM
    DATA --> RV

    classDef svc fill:#FF385C,stroke:#b0284a,color:#fff;
    classDef data fill:#222,stroke:#000,color:#fff;
    class PS svc;
    class DATA data;
```

**Why this shape**

- **Flat composition, not deep nesting.** `ListingPageComponent` is a thin layout host; each
  section is an independent, replaceable standalone component with its own SCSS. This keeps
  blast radius small and mirrors how Airbnb's real page is a stack of independent modules.
- **Overlays are siblings of the page**, mounted via `@if` at the page root (not nested
  inside the gallery). This gives them a clean `position: fixed` stacking context
  (`z-index` 1000 for the tour, 2000 for the lightbox) and lets either be destroyed
  independently.

---

## 3. State management & data flow

All cross-component interaction goes through one root-provided `PhotoService`. It exposes
**signals** for overlay state and the current photo index, plus `computed` selectors.

```mermaid
sequenceDiagram
    participant U as User
    participant HG as HeroGallery
    participant PS as PhotoService (signals)
    participant LP as ListingPage (@if)
    participant PT as PhotoTour
    participant LB as Lightbox

    U->>HG: click "Show all photos"
    HG->>PS: openPhotoTour()
    PS->>PS: isPhotoTourOpen.set(true)<br/>body.no-scroll
    PS-->>LP: signal change → @if mounts PhotoTour
    LP->>PT: render

    U->>PT: click a photo
    PT->>PS: openLightbox(index)
    PS->>PS: currentPhotoIndex.set(i)<br/>isLightboxOpen.set(true)
    PS-->>LP: @if mounts Lightbox
    LP->>LB: render photo[i]

    U->>LB: → / ArrowRight
    LB->>PS: nextPhoto()  (wraps modulo N)
    PS-->>LB: currentPhoto recomputes → crossfade

    U->>LB: Esc
    LB->>PS: closeLightbox()  (tour stays open)
    Note over PT,LB: PhotoTour.onEscape is guarded with<br/>!isLightboxOpen() so one Esc closes<br/>only the top-most overlay
```

**Signal surface (`PhotoService`)**

- State: `isPhotoTourOpen`, `isLightboxOpen`, `currentPhotoIndex`
- Derived: `currentPhoto`, `totalPhotos`, `categories` (`computed`)
- Actions: `openPhotoTour` / `closePhotoTour`, `openLightbox` / `closeLightbox`,
  `nextPhoto` / `previousPhoto` (modulo-wrap), plus body scroll-lock via a `no-scroll` class.

Because state is signal-based, template reads (`@if photoService.isLightboxOpen()`) are
fine-grained and do not depend on Zone-wide change detection.

**Data layer.** `listing.data.ts` defines typed interfaces (`Photo`, `Amenity`, `Review`,
`Host`, `RatingCategory`, `ListingData`) and one `LISTING_DATA` constant. Swapping this
constant for an HTTP call is the single seam that turns the demo into a data-driven app
(see §5).

---

## 4. Build & deployment pipeline

```mermaid
graph LR
    SRC[Angular source<br/>standalone components + SCSS] -->|ng build --configuration production| ESB[Angular builder<br/>esbuild + Sass]
    ESB --> OUT[dist/airbnb-clone/browser<br/>hashed JS/CSS + index.html]
    OUT -->|vercel.json: outputDirectory + SPA rewrite| CDN[Vercel Edge / CDN]
    CDN --> USER[Browser]
```

- Production build is optimized, hashed, and budgeted (`angular.json`).
- `vercel.json` points Vercel at `dist/airbnb-clone/browser` and rewrites all paths to
  `index.html` so the SPA router owns routing.

---

## 5. Production-scale architecture

The take-home is intentionally frontend-only. The diagram below shows how the **same
Angular frontend** slots into a real, horizontally-scalable production system. The seam is
deliberate: replace the static `LISTING_DATA` constant with a data-access layer
(`ListingService` calling a BFF/API) and the component tree above is unchanged.

```mermaid
graph TD
    subgraph Client
        B[Browser<br/>Angular SPA]
    end

    subgraph "Edge / Delivery"
        CDN[Global CDN + Edge cache<br/>static assets, SSR/ISR HTML]
        IMG[Image CDN<br/>resize · WebP/AVIF · responsive srcset]
    end

    subgraph "App tier (stateless, autoscaled)"
        SSR[Angular Universal / SSR node<br/>SEO + fast first paint]
        BFF[BFF / API Gateway<br/>auth, rate-limit, aggregation]
    end

    subgraph "Domain services"
        LST[Listing service]
        REV[Reviews service]
        PRC[Pricing / availability service]
        BK[Booking service]
        SR[Search service]
    end

    subgraph "Data & infra"
        PG[(Primary DB<br/>Postgres)]
        RD[(Redis cache)]
        ES[(Search index<br/>Elasticsearch)]
        OBJ[(Object storage<br/>original photos)]
        MQ[[Event bus / queue]]
        OBS[Observability<br/>logs · metrics · tracing]
    end

    B --> CDN
    B --> IMG
    CDN --> SSR
    SSR --> BFF
    B -->|XHR/fetch| BFF

    BFF --> LST
    BFF --> REV
    BFF --> PRC
    BFF --> BK
    BFF --> SR

    LST --> PG
    LST --> RD
    REV --> PG
    PRC --> RD
    BK --> PG
    SR --> ES
    IMG --> OBJ

    BK --> MQ
    REV --> MQ
    MQ --> SR

    LST -.-> OBS
    BFF -.-> OBS
    BK -.-> OBS

    classDef fe fill:#FF385C,stroke:#b0284a,color:#fff;
    class B,SSR fe;
```

**How today's demo maps onto it**

| Demo (frontend-only)                     | Production equivalent                                        |
| ---------------------------------------- | ----------------------------------------------------------- |
| `LISTING_DATA` constant                  | `ListingService` → BFF → Listing/Reviews/Pricing services   |
| Unsplash placeholder image URLs          | Image CDN with responsive `srcset`, WebP/AVIF, lazy loading  |
| `PhotoService` signals (client state)    | Unchanged — client UI state stays local                     |
| Client-only routing + `vercel.json`      | Angular Universal SSR/ISR behind CDN for SEO & first paint   |
| Static "Reserve" card                    | Booking service (availability, holds, payments) via the BFF |
| Hard-coded reviews / ratings             | Reviews service + search indexing pipeline via event bus    |

**Scaling notes**

- **Stateless app tier** (SSR + BFF) scales horizontally behind the CDN; all durable state
  lives in the data tier.
- **Read-heavy paths** (listing detail, pricing) are cached in Redis and at the edge (ISR),
  which is exactly the workload a listing page represents.
- **Photos** are the dominant payload: an image CDN with on-the-fly resize + modern formats
  is the single biggest performance lever, and the frontend already uses `srcset`-friendly
  `<img>` markup and `loading="lazy"` in the photo tour.
- **Search / discovery** is decoupled through an event bus so listing/review writes
  asynchronously update the search index without coupling request latency.

---

## 6. Directory map

```
src/
├── main.ts                      # bootstrapApplication(AppComponent, appConfig)
├── index.html                   # meta tags, title
├── styles.scss                  # reset, CSS vars, .no-scroll scroll-lock, utilities
└── app/
    ├── app.component.ts         # root, inline <router-outlet />
    ├── app.config.ts            # Router + Animations + Zone coalescing providers
    ├── app.routes.ts            # '' → ListingPageComponent
    ├── data/listing.data.ts     # typed interfaces + LISTING_DATA constant
    ├── services/photo.service.ts# signal-based overlay/lightbox state
    ├── pages/listing-page/       # composes sections + mounts overlays via @if
    └── components/
        ├── header/  hero-gallery/  property-info/  amenities/
        ├── reviews/ location/  reservation-card/  footer/
        └── photo-tour/  lightbox/           # the two overlays
```
