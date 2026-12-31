# pyngo — landing page

A cute, minimal "coming soon" landing page for **pyngo / پینگو**.

- **Language:** Persian (Farsi), right-to-left (`lang="fa" dir="rtl"`)
- **Theme:** dark night surface with light-purple primary accents and near-black ink
- **Mascot:** a classic little penguin on a glowing lavender badge
- **Stack:** plain HTML + CSS + vanilla JavaScript — no build step, no dependencies (only Google Fonts)

---

## Files

```
pyngo/
├── index.html            # semantic markup, inline SVG penguin & star sprite
├── styles.css            # design tokens, layout, theme, animations
├── script.js             # optional progressive enhancements
├── dns/
│   └── pyngo.ir.zone     # Cloudflare-ready DNS zone file for GitHub Pages
└── README.md             # this file
```

## How to view it

Just open `index.html` in a browser (double-click works, no server needed).
If you prefer a local server:

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

---

## How it works

### `index.html` — structure

- The document is Persian/RTL from the root, with Persian title, description, Open Graph tags, and a dark `theme-color`.
- Fonts come from Google Fonts: **Estedad** (variable 300–800) for UI/body text and **Lalezar** for the chunky display wordmark, with a `Tahoma`/system fallback so Persian still renders properly offline.
- At the top of `<body>` there is a tiny `svg-sprite` with one reusable `#icon-sparkle` symbol; the four twinkling sparkles reference it with `<use href="#icon-sparkle">` (kept in the same document so it works over `file://`).
- The background layers are decorative `aria-hidden` divs: `.bg` (gradients + dot grid), three `.blob`s, and the sparkle container.
- The penguin is an inline SVG inside a real `<button class="mascot-button">` with an accessible Persian label — that is what makes it clickable and keyboard-focusable.
- Content is a single centered `<main class="hero">`: badge → wordmark «پینگو.» → «بهزودی» pill → tagline — followed by a small footer.

### `styles.css` — presentation

Organized in numbered sections at the top of the file:

1. **Design tokens** — all colors, fonts and easing live in `:root` custom properties:
   - light purple scale `--lav-200 … --lav-700`, night surfaces `--night-800/900`, text `--ink`, `--ink-soft`, `--ink-faint`
   - `--font-body` / `--font-display`, `--ease-out`
   - Changing the palette is a one-place edit.
2. **Background** — fixed layered gradients, three blurred drifting blobs, and a faint dot grid masked to fade around the center.
3. **Layout** — `body` is a vertical flex column; `.hero` uses `margin-block: auto`, so the content is optically centered while the footer sits naturally at the bottom. On short screens the page scrolls instead of clipping.
4. **Mascot badge** — `.mascot-button` gets:
   - a glowing gradient disc from `::before`
   - 2.5D tilt driven by `--tilt-x` / `--tilt-y` CSS variables (set from JS)
   - `:hover` / `:active` / `:focus-visible` states
   - the penguin's bob, blink and shadow-squash animations
5. **Particles** — `.particle` is a tiny four-point star (`clip-path`), positioned at the button center; its size and color are set per element via `--size` / `--color`.
6. **Motion** — entrance `rise`, periodic `drift`, `twinkle`, `bob`, `blink`, `shadow`, and `ping` keyframes. All animations are disabled under `prefers-reduced-motion: reduce`.
7. **Responsive** — sparkles reposition on narrow screens; badge size uses `clamp()`.

RTL notes: letter-spacing/uppercase from Latin styling were removed (they break Persian script), digits and the copyright year are Persian, and logical properties (`margin-block`, `padding-inline`, `margin-inline`) are used where relevant.

### `script.js` — enhancements (optional)

Everything works without JS; the script only adds polish, wrapped in an IIFE with `"use strict"`:

- **Persian copyright year** — reads the current Gregorian year and converts digits to Persian (`۰۱۲۳۴۵۶۷۸۹`), writing into `[data-year]`.
- **Penguin celebration** — clicking/tapping the mascot (or pressing Enter/Space while focused):
  - plays a squash-and-hop on the SVG with the Web Animations API (composes with the CSS bob because WAAPI temporarily takes over `transform`),
  - spawns 10 star particles that fly out in a ring using WAAPI and remove themselves on finish.
  - Under reduced motion it only does a gentle brightness flash — no movement.
- **Pointer tilt** — on hover-capable fine pointers, `pointermove` maps the cursor position to a small `rotateX/rotateY` on the badge, smoothed with `requestAnimationFrame` lerping. It resets on mouse leave/blur and when reduced motion is enabled.

No libraries, no global leaks, no layout thrashing; particle DOM nodes are cleaned up after their animation ends.

---

## How I wrote it

This page went through a few rounds, and the final structure reflects all of them:

1. **First draft** — a single self-contained `index.html` for a light-purple "pyngo" coming-soon page with a simple SVG mascot, background blobs, sparkles and a pulsing pill.
2. **Feedback: secondary color + mascot** — the secondary was changed from soft lavender-gray to true ink black, the blob-mascot was redrawn as a classic generic penguin (black body, white belly/face, orange beak/feet, flippers), the wordmark switched to a rounded display face, and a glowing lavender disc badge, dot grid and sparkle icons were added.
3. **Feedback: Persian** — the markup was converted to `lang="fa" dir="rtl"`, all copy was translated (with proper ZWNJ half-spaces), and the fonts were swapped to **Lalezar** + **Estedad**. Persian-specific details were handled: no letter-spacing, Persian digits, RTL-aware spacing, and a translated `aria-label`.
4. **Feedback: dark** — the palette was inverted into a night theme: deep purple-black background, soft purple glow blobs, white text, a glowing lavender badge and a light-purple pill with dark ink text.
5. **Final pass: modular + interactive** — the monolith was split into `index.html`, `styles.css` and `script.js`; the duplicate sparkle SVGs were folded into one `<symbol>`; the penguin became a focusable button with a click interaction (hop + star burst); pointer tilt and a dynamic Persian year were added. I iterated visually with headless Chrome screenshots at desktop (1280×800) and mobile (390×844) sizes, and verified the JS with a headless browser check (click → 10 particles spawned → cleaned up, no console errors, Lalezar loaded, year rendered as ۲۰۲۶).

Key decisions I made along the way:

- **Inline SVG instead of image files** — keeps the mascot crisp, animatable (eyes/shadow), themable, and dependency-free; SVG sprites stay in-document so they work from `file://`.
- **CSS variables for the whole palette** — makes switching between themes or tweaking purple shades trivial.
- **Progressive enhancement** — the page is complete without JavaScript; interactions are strictly extra.
- **Motion safety** — `prefers-reduced-motion` is respected in CSS and in JS, including the click burst and tilt.
- **RTL-first typography** — Persian fonts, Persian digits, ZWNJ, and removal of Latin-only styling.

---

## DNS for pyngo.ir (Cloudflare + GitHub Pages)

`dns/pyngo.ir.zone` is a BIND-format zone file ready to import at
**Cloudflare Dashboard → pyngo.ir → DNS → Records → Import and Export → Import DNS records**. It contains:

- four `A` records at `@` → `185.199.108.153`, `.109.153`, `.110.153`, `.111.153`
- four `AAAA` records at `@` → `2606:50c0:8000::153` … `8003::153`
- `www` `CNAME` → `pyngoteam.github.io.`

Every record is pinned DNS-only with `cf_tags=cf-proxied:false` (Cloudflare's import tag), because the Cloudflare proxy can break GitHub Pages domain verification and HTTPS issuance. SOA/NS are omitted since Cloudflare manages them. After importing, enable GitHub Pages on `main` / root and set the custom domain to `pyngo.ir` in repo Settings → Pages; GitHub will create the `CNAME` file and redirect between apex and `www`.

---

## Customizing

| What | Where |
| --- | --- |
| Colors / theme | `:root` tokens at the top of `styles.css` |
| Fonts | Google Fonts `<link>` in `index.html` + `--font-body` / `--font-display` in `styles.css` |
| Texts | `index.html` (`h1`, `.soon`, `.tagline`, footer, meta tags) |
| Penguin | inline SVG inside `.mascot-button` in `index.html`; animations in `styles.css` / `script.js` |
| Burst stars | `STAR_COLORS`, `STAR_COUNT`, distances in `script.js` |
| Tilt strength | `MAX_TILT` in `script.js` |

## Browser support

Modern evergreen browsers. Uses `clamp()`, `aspect-ratio`, `100svh`, CSS mask, SVG `<use>`, the Web Animations API and CSS individual `scale` for the button hover. Without fonts (offline), Persian falls back to Tahoma/system fonts and the page remains fully usable.
