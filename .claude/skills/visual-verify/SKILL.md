---
name: visual-verify
description: Screenshot the running app (full page, a section, or an overlay) with headless Chrome and drive it via the DevTools protocol to confirm a UI change renders and behaves correctly. Use after a non-trivial UI change, or to check the photo-tour / lightbox / sticky section-nav behavior. Requires the dev server running on http://localhost:4200.
---

# visual-verify

Verify UI changes by actually rendering the app in Chrome, not by reading code.

## Prerequisites

- Dev server up: `nvm use 22 && npm start` (http://localhost:4200).
- Chrome at `/Applications/Google Chrome.app/Contents/MacOS/Google Chrome`.
- Node 22 for the CDP driver script (`WebSocket`/`fetch` are global in Node 22).

## Quick full-page / section screenshot

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
"$CHROME" --headless --disable-gpu --no-sandbox --hide-scrollbars \
  --window-size=1440,2600 --virtual-time-budget=8000 \
  --screenshot="/tmp/shot.png" "http://localhost:4200"
```

Then open `/tmp/shot.png` to inspect. Good for static top-of-page checks.

## Driving overlays / scroll behavior (DevTools protocol)

The `--screenshot` flag only captures a fresh load, so for anything requiring interaction
(open the photo tour, click into the lightbox, scroll to trigger the sticky section-nav) launch
Chrome with a debugging port and drive it over the DevTools WebSocket:

```bash
CHROME="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
PROFILE=$(mktemp -d)
"$CHROME" --headless=new --disable-gpu --no-sandbox --remote-debugging-port=9333 \
  --user-data-dir="$PROFILE" "http://localhost:4200" >/dev/null 2>&1 &
sleep 6   # wait for /json/version to answer
```

Then a small Node (22) script: `fetch('http://localhost:9333/json')` to find the page target,
open its `webSocketDebuggerUrl`, and send CDP commands:

- `Runtime.evaluate` — click elements, read `document.activeElement`, check `img.complete`, or
  scroll (`window.scrollTo`).
- `Input.dispatchKeyEvent` — test keyboard nav (Tab/Shift+Tab focus trap, ←/→, Esc).
- `Page.captureScreenshot` — save the current state (viewport, not `captureBeyondViewport`, to
  avoid `position: fixed` overlay artifacts).

## What to check per surface

- **Listing page** — hero grid, brand color, real images load (`img.naturalWidth > 0`).
- **Photo tour** — opens from "Show all photos"; category tabs; body scroll locked.
- **Lightbox** — opens on photo click; counter; Next/Prev + ←/→; **Esc closes the lightbox
  first, then the tour**; focus stays trapped inside the top-most overlay.
- **Sticky section-nav** — hidden at top; appears after scrolling past the hero; the active tab
  scroll-spies the current section; hides again at the top.

## Gotcha

Headless Chrome mis-composites semi-transparent `position: fixed` overlays with
`captureBeyondViewport`, making lower layers appear to bleed through. It's a screenshot
artifact — confirm real stacking with `document.elementFromPoint(x, y)` before "fixing" a
z-index that is actually correct.
