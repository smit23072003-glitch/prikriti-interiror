# Prakriti Interior — premium interior design studio template

A cinematic, sellable interior-design studio website. The hero is a pinned,
scroll-scrubbed walkthrough of four interior spaces — the visitor's scroll wheel
*is* the play head of four real videos.

Static HTML, CSS and JavaScript. **No build step, no framework.**

---

## Running it locally

The `public/` folder is the web root, so that media resolves at the URLs the
markup uses (`/media/hero/kitchen.mp4`, not `/public/media/...`).

```powershell
npx serve public
```

Then open the address it prints (usually <http://localhost:3000>).

Any static server works — `python -m http.server` from inside `public/`, Live
Server in VS Code, or the `studio-static` entry in `.claude/launch.json`.

---

## Structure

```
public/                   ← the web root; this is what you deploy
  index.html
  css/style.css
  js/main.js
  video/                  ← original Veo downloads (masters, NOT deployed)
    balcony.mp4  kitchen.mp4  bedroom.mp4  living-room.mp4
  media/                  ← generated, deployed
    hero/                 8 × scroll-seekable mp4 (desktop + mobile)
    posters/              4 × first-frame jpg
    portfolio/            4 × webp
scripts/process.sh        ← regenerates everything in public/media/
docs/ASSET-PROMPTS.md     ← source specs, watermark notes, encoder rationale
README.md
```

Everything configurable lives in **one place**: the top of `public/js/main.js`.

---

## How to change things

### The studio name

`js/main.js` → `SITE.name`. It updates the nav, the mobile menu, the footer
columns, the animated footer wordmark, the copyright line and `<title>`.
The wordmark re-sizes itself to fit whatever name you give it.

### Colours and the theme

The entire palette is a handful of CSS custom properties at the top of
`css/style.css`. Nothing else in the stylesheet hardcodes a colour, so changing
the theme means editing one block:

```css
:root{
  --bg:#F7F3EB;        /* page ground — warm plaster */
  --bg-2:#EFE9DD;      /* alternating bands, mobile menu */
  --card:#E7DFD0;      /* cards and panels */
  --ink:#1B1915;       /* primary text */
  --ink-2:#5C564B;     /* body copy */
  --ink-3:#8E8779;     /* captions, numbering */
  --gold:#9A7838;      /* the metal accent */
  --on-media:#F7F3EB;  /* text that sits over footage or a photo */
}
```

`--accent` is not set by hand — `js/main.js` animates it per room from the
`accent` field in `PROJECTS`.

Two bands stay deliberately dark against the light ground: the full-bleed film
section and the Signature Spaces cards, where text sits over footage. Those use
`--on-media` rather than `--ink`. If you lighten them, swap the colour too or
the copy will vanish.

Also update `<meta name="theme-color">` in `index.html` to match `--bg`.

### Contact details

`js/main.js` → `SITE`:

```js
const SITE = {
  name: "Prakriti Interior",
  tagline: "Spaces worth coming home to",
  location: "Himmatnagar, Gujarat",
  phone: "+91 98765 43210",
  email: "studio@prakritiinterior.com",
  whatsapp: "919876543210",        // digits only, with country code
  instagram: "https://instagram.com/",
  address: "Unit 04, Motipura Circle, Himmatnagar, Gujarat 383001"
};
```

`tel:`, `mailto:` and `wa.me` links are built from these — nothing is hardcoded
anywhere else.

### Projects (the four hero rooms)

`js/main.js` → `PROJECTS`. Each entry drives the hero band, the room navigation,
the accent colour *and* the matching Signature Spaces card. Order in the array
is the order on screen.

### Services

`js/main.js` → `SERVICES`. Adding or removing entries updates the services list
and the footer column automatically. `MATERIALS`, `PROCESS_STEPS`,
`TESTIMONIALS` and `MARQUEE_ROWS` work the same way.

### Testimonials

`TESTIMONIALS` ships with clearly-labelled placeholder text and an on-page
notice saying so. **Replace it with real, permissioned quotes before publishing,
and delete the `.quotes__demo` paragraph from `index.html`.**

### After you regenerate the videos

Bump `MEDIA_VERSION` in `js/main.js`:

```js
const MEDIA_VERSION = "90fps-1";
```

The hero media is served with a one-year immutable cache (set in
`vercel.json`), which is right for files this large — but it also means a
browser that already has a copy will never ask for it again. Change this
string and the URL changes with it, so every visitor picks up the new cut at
once. **Forget this and anyone who saw the previous build keeps it for a
year**, broken or not.

### Making the contact form actually send

Out of the box `FORM_ENDPOINT` is `null`. The form validates fully, but on
submit it tells the visitor plainly that no endpoint is configured and offers a
pre-filled `mailto:` link. **It never claims an enquiry was sent when it was
not.**

To make it live, set the constant near the top of `js/main.js`:

```js
const FORM_ENDPOINT = "https://formspree.io/f/xxxxxxx";
```

It POSTs JSON and treats any non-2xx response as a failure.

---

## Replacing the four videos

1. Drop your new clips into `public/video/`, named `balcony.mp4`,
   `kitchen.mp4`, `bedroom.mp4`, `living-room.mp4`. The originals are never
   modified by anything in this repo.

   Phones are served separate **portrait** footage, from `mobile-living.mp4`,
   `mobile-kitchen.mp4`, `mobile-bed.mp4` and `mobile-balcony.mp4` in the same
   folder. Those names are mapped to the clip ids in `mobile_master()` inside
   the script. If one is missing the script falls back to scaling the
   landscape master, so they are optional — but a phone looks far better with
   footage framed for a phone.
2. Regenerate the optimised media:

```powershell
bash scripts/process.sh
```

Needs FFmpeg (with libx264 and libwebp) on PATH. Encoding is the slow part,
so you can narrow it down. One clip only:

```powershell
CLIPS=kitchen bash scripts/process.sh
```

One side only, when the other has not changed:

```powershell
TARGETS=mobile bash scripts/process.sh
```

If the new footage carries a watermark, see `docs/ASSET-PROMPTS.md` — the script
takes `WATERMARK=keep|crop|delogo`.

The media currently committed was built with:

```powershell
WATERMARK=crop FPS=60 FPS_MOBILE=60 bash scripts/process.sh
```

Quality is tunable without touching the script — `DESKTOP_CRF` (29),
`MOBILE_CRF` (32), `DESKTOP_WIDTH` (1280) and `MOBILE_WIDTH` (720). Lower CRF
is better and bigger; every +3 is roughly half the file. See
`docs/ASSET-PROMPTS.md` for what was measured before these were chosen.

`FPS` motion-interpolates the clips above their native 24 fps, which is what
makes a slow scrub glide instead of step. It costs file size and encoding time
roughly in proportion to the frame count. `FPS=0` keeps the source rate.

Different rooms entirely? Rename the files and update the `id`, `title`,
`category`, `description` and `accent` fields in `PROJECTS`, plus the four
`<option>` values under *Project type* in `index.html`.

---

## Deploying

The deployable artefact is the **`public/` folder**.

Do not ship `public/video/` — those are the 21 MB of raw masters, and nothing on
the site loads them. Delete that folder from your build output, or exclude it.

**Vercel** — set *Output Directory* to `public`, framework preset *Other*, no
build command. Or from the CLI:

```powershell
npx vercel deploy --prod public
```

**Netlify** — publish directory `public`, no build command.

**Any static host / S3 / nginx** — upload the contents of `public/` to the
document root. Serve `.mp4` with `Accept-Ranges: bytes` (every normal server
does); the hero fetches each clip as a blob, so range support is not strictly
required, but it helps the non-hero videos.

---

## How the hero works

Worth understanding before you change it.

- The hero pins for **four scroll bands**, 0.78 viewport heights each on
  desktop, 0.55 on screens under 900px, where a swipe covers less distance. All of the hero's timing lives in the
  `HERO_MOTION` object at the top of `js/main.js` — band heights, the governor,
  transition durations and the interpolation factor. Raise the band heights for
  finer control at a given scroll speed, lower `lerp` for a lazier glide.
- **Every clip plays end to end, in both directions, and no scroll can skip
  it.** The trigger does not drive the footage. It only reports where the
  scroll *wants* to be; a second value tracks where the footage actually is,
  and that one is what picks the room and the frame. It moves continuously and
  never faster than `maxRate` × real time, so the walkthrough always runs
  first frame → last frame of room one, then room two, and so on — and exactly
  in reverse on the way back up. Flick the wheel as hard as you like and the
  footage still walks.
- The other half of that is the **governor**. Once per frame, if the scroll has
  run more than `slack` seconds of footage ahead of (or behind) what is on
  screen, the scroll is pulled back to the edge of that window. A visitor
  scrolling at a normal speed never reaches the window and never feels it; a
  visitor flicking or dragging the scrollbar is simply held. Scrolling out of
  the hero only becomes possible once the fourth clip has reached its last
  frame.
- `maxRate` is the one number to reach for here. `4.8` (the default) means the
  footage may run at up to nearly 5× real time, so a visitor determined to
  rush crosses the whole hero in about 8½ seconds while still seeing every
  room from its first frame to its last. Lower it towards `1.0` for a slower,
  more deliberate walkthrough — at `1.0` the hero plays at exactly film speed
  and nothing is ever dropped, at the cost of a 40-second minimum. Raise it
  past `4` and the governor stops being felt at all.
- Two numbers control *how fast it feels*, and they are not the same thing.
  `bandVH` is how much scrolling a room costs — lower it and every wheel notch
  covers more footage. `maxRate` is the ceiling that a flick runs into. Drop
  `bandVH` without raising `maxRate` and the hero will simply hit the governor
  sooner.
- A tick mark in the room navigation is a deliberate jump, so the governor
  stands aside for it. That is the one way to reach room four quickly.
- Each video is fetched as a **blob** and played from an object URL, not
  streamed. Scrubbing a streamed video stalls; scrubbing a local blob does not.
- A video is only shown once its **first frame has decoded** — until then its
  poster is on screen, so there is never a black frame.
- Each clip is primed with a muted `play()` then `pause()`, which is what lets
  iOS accept programmatic `currentTime` changes at all.
- The first video gates the loader. The other three load **sequentially** in the
  background, so four large files never compete for bandwidth.
- A GSAP ticker interpolates `currentTime` toward the scroll target with a lerp
  factor of 0.26, and only writes when the gap is over 8 ms and the element is
  not already seeking. That is what makes it feel like film rather than a
  slideshow. The frame delta is clamped, so a tab that was backgrounded for a
  minute cannot come back and advance the footage in one leap. The same clamp
  means that on a machine too busy to hold a frame rate — a laptop mid-export,
  say — the hero deliberately runs slower rather than jumping.
- The ticker's frame-rate cap is removed (`gsap.ticker.fps(-1)`), so the motion
  runs at the display's own refresh rate — 120 Hz on a 120 Hz panel.
- Room changes blur and scale the outgoing clip down to 0.86 / 14 px while the
  incoming one resolves from 1.12 / 12 px with `expo.out`, and the new clip is
  force-seeked to the right frame immediately so it never starts from zero.
- Object URLs are revoked and tickers removed on `pagehide` and whenever the
  hero is rebuilt at the mobile breakpoint.

**The encoder settings are load-bearing.** `keyint=2`, `min-keyint=1`,
`scenecut=0`, `bframes=0` put a keyframe on nearly every frame so the browser
can seek anywhere instantly, and keep decode order equal to display order so
reverse scrubbing stays smooth. They roughly triple the file size and that is
the deal. Raising `keyint` to "optimise" the files will make scrolling back up
stutter.

---

## Accessibility and performance

- `prefers-reduced-motion` disables Lenis, the scrub interpolation, the custom
  cursor, parallax and every reveal — and the hero **downloads no video at all**,
  showing the four posters instead.
- The custom cursor is disabled on touch devices.
- Non-hero videos are driven by an `IntersectionObserver`: they load and play
  only near the viewport and pause when they leave.
- Mobile (< 900px) is served the 720-wide encodes.
- The loader waits for the first hero video but gives up after **4.5 seconds**
  and reveals the site regardless. There is no way to get stuck on it.
- If the GSAP CDN is unreachable, the page still renders and reads — the hero
  falls back to a static poster.
- **Nothing animates when nothing is happening.** The custom cursor and the
  hero's pointer tilt both run self-stopping `requestAnimationFrame` loops —
  they start on pointer movement and end as soon as they have caught up, so an
  idle page runs no animation frames at all. The tilt additionally stops
  whenever the hero is off screen.
- **No per-frame filters.** Room changes use scale and opacity only, the film
  grain is one flat static texture rather than a blended, animated,
  four-viewport layer, and the sticky nav has no `backdrop-filter`. Each of
  those was a full-frame pass over the largest surface on the page, landing
  exactly when the scrub was already working hardest. Removing them is most of
  the difference between a hero that scrubs and one that stutters.
- `will-change` is set only on the handful of elements that genuinely move.
  Every one of them is a permanent compositor layer, so the list is a budget,
  not a hint.
- Breakpoints: 1100px, 900px, 639px, 520px.

---

## Note on the rest of this repository

This folder also contains an earlier **Next.js** version of the site (`app/`,
`components/`, `lib/`, `package.json`). It is independent of this template and
shares nothing but the folder.

One conflict worth knowing: `public/index.html` would shadow the Next.js `/`
route, so `npm run dev` and this static site should not be treated as two views
of the same thing. If you are shipping the static template, the Next.js files
and `public/images/` can be deleted.
