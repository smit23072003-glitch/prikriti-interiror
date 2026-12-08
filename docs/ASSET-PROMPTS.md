# Asset reference

## Source videos

Four Google Flow / Veo 3 clips live in `public/video/`. They are the original
downloads and are treated as read-only masters — `scripts/process.sh` reads them
and never writes back to that folder.

| File | Space | Resolution | Aspect | Duration | FPS | Frames | Size |
|------|-------|-----------|--------|----------|-----|--------|------|
| `balcony.mp4` | Outdoor terrace | 1280 × 720 | 16:9 | 10.03 s | 24 | 240 | 6.0 MB |
| `kitchen.mp4` | Kitchen & dining | 1280 × 720 | 16:9 | 10.03 s | 24 | 240 | 4.5 MB |
| `bedroom.mp4` | Bedroom | 1280 × 720 | 16:9 | 10.03 s | 24 | 240 | 5.3 MB |
| `living-room.mp4` | Living room | 1280 × 720 | 16:9 | 10.03 s | 24 | 240 | 4.7 MB |

All four are H.264 / yuv420p video with a 48 kHz stereo AAC track. The audio is
dropped during processing — the site never plays sound.

### Portrait masters

Four more clips cover the phone layout. They are separate generations framed
for a tall screen, not crops of the landscape cut:

| File | Space | Resolution | Aspect | Duration | FPS |
|------|-------|-----------|--------|----------|-----|
| `mobile-living.mp4` | Living room | 720 × 1280 | 9:16 | 10.0 s | 24 |
| `mobile-kitchen.mp4` | Kitchen & dining | 720 × 1280 | 9:16 | 10.0 s | 24 |
| `mobile-bed.mp4` | Bedroom | 720 × 1280 | 9:16 | 10.0 s | 24 |
| `mobile-balcony.mp4` | Outdoor terrace | 720 × 1280 | 9:16 | 10.0 s | 24 |

The names do not match the clip ids — `mobile-bed` is `bedroom`, `mobile-living`
is `living-room` — so `scripts/process.sh` maps them in `mobile_master()`. Drop
a correctly named file in and the mobile encode is built from it; leave it out
and the script falls back to scaling the landscape master, as it used to.

Because the masters are already 1280 wide, the desktop hero encode is a
re-encode at native resolution, not an upscale. Nothing is ever scaled up.

## The Veo sparkle watermark

Every clip carries Google's four-point sparkle watermark. It is **static for the
entire duration** and sits in the same place in all four files:

```
landscape (1280 × 720)
  bounding box   x 1137 → 1184,  y 575 → 627    (47 × 52 px)
  margins        96 px from the right, 93 px from the bottom

portrait (720 × 1280)
  bounding box   x 577 → 632,   y 1137 → 1188   (56 × 52 px)
  margins        88 px from the right, 92 px from the bottom
```

Veo places the mark with fixed margins from the bottom-right corner, so it
simply moves down in a taller frame. Both boxes were measured off real frames,
not derived from each other.

Three ways to handle it, selected with the `WATERMARK` environment variable:

### `keep` (default)

Leave the footage exactly as generated. The sparkle is small, semi-transparent
and low in frame, and the hero vignette hides part of it — but it is visible on
a large display and it is Google's mark, not the studio's.

### `crop` — recommended

```bash
WATERMARK=crop bash scripts/process.sh
```

Cuts the frame to `1280 × 564` from the top-left — or `720 × 1124` for a
portrait master — which puts the watermark outside the frame entirely. There is
roughly a 10 px safety margin above the watermark's bounding box in both.

- Costs **no image quality** — nothing is interpolated, blurred or invented.
- Loses the lower 21 % of the frame. In all four clips that strip is floor and
  foreground, and the ceilings, lighting, cabinetry and feature walls that carry
  the architecture are untouched.
- Gives a 2.27:1 cinematic frame, which suits a full-bleed hero. The hero uses
  `object-fit: cover`, so the aspect change needs no layout work.

### `delogo` — not recommended

```bash
WATERMARK=delogo bash scripts/process.sh
```

Keeps the full 16:9 frame and asks FFmpeg to reconstruct the covered pixels from
their surroundings. Verified against the real footage and it **damages the
architecture** in three of the four clips:

- **kitchen** — breaks the continuous LED strip and the gold worktop trim into a
  visible smear.
- **balcony** — flattens the wicker weave of the daybed.
- **bedroom** — smudges the bench leg and the planter rim.
- **living-room** — the only clip where it is close to acceptable, because the
  sparkle sits over plain herringbone floor.

Use it only if the full 16:9 frame matters more than those four spots.

## Generated output

`scripts/process.sh` writes everything below `public/media/`. Nothing in there is
hand-edited; delete the folder and re-run the script to rebuild it.

```
public/media/hero/<clip>.mp4       1280 x 564 landscape, CRF 26, seekable
public/media/hero/<clip>-m.mp4      720 x 1124 portrait,  CRF 27, seekable
public/media/posters/<clip>.jpg     first frame, landscape
public/media/posters/<clip>-m.jpg   first frame, portrait
public/media/portfolio/<clip>.webp  still at t=1.5 s, 960 wide
```

Browser URLs drop the `public/` prefix: `public/media/hero/kitchen.mp4` is
served at `/media/hero/kitchen.mp4`.

### Frame rate

The masters are 24 fps. A scroll-scrub holds each frame on screen for as long as
it takes to scroll past it, so at a slow drag 24 fps visibly steps. `FPS=`
synthesises the in-between frames with ffmpeg `minterpolate`
(`mi_mode=mci:mc_mode=aobmc:vsbmc=1`), which follows real motion rather than
cross-fading. On these slow interior dolly shots it is artifact-free — a
synthesised frame is indistinguishable from a real one.

Measured on this footage at 1280 wide, CRF 26, cropped to 1280×564:

| Frame rate | Frames | Size (balcony, CRF 26) | Encode time |
|---|---|---|---|
| 24 (source) | 240 | ~4.5 MB | ~8 s |
| 48 | 477 | ~5.0 MB | ~2 min |
| **60** | **596** | **6.0 MB** | **~3 min** |
| 90 | 893 | 14.6 MB | ~6 min |
| 120 | 1191 | 18.9 MB | ~9 min |

90 fps was built and shipped briefly. It is not worth it for the same reason
120 is not: the hero's governor lets the footage run at up to 3.6x real time,
which already asks for more frames per second than any panel can present, so
the extra ones are decoded and discarded. 60 fps is the point where the file
stops growing faster than the smoothness does.

**Current build: 60 fps, desktop CRF 29, mobile CRF 32.**

### Why these settings and not better ones

Every byte here is downloaded before the walkthrough works, so the hero is one
of the rare places where file size is a design constraint rather than a
housekeeping concern. Measured on `kitchen`:

| Build | Desktop | Mobile (portrait) |
|---|---|---|
| 90 fps, CRF 26 / 27 | 12.0 MB | 8.5 MB |
| **60 fps, CRF 29 / 32** | **6.5 MB** | **5.1 MB** |

That is a 45% cut for no visible loss. Both numbers were checked against real
frames, not assumed: at CRF 29 and 1280 wide the wall gradients that this
footage is full of stay clean, with no banding and no softening of the
cabinetry or the chandelier. Video in constant motion tolerates a far higher
CRF than a still would, and nobody pauses on a frame of a scroll-scrub.

`DESKTOP_CRF`, `MOBILE_CRF`, `DESKTOP_WIDTH` and `MOBILE_WIDTH` are all
environment variables, so trying a different trade costs one command. Every
+3 on a CRF is roughly half the file.

### Why not 120 fps

120 fps was built and measured, and it is slower on screen, not smoother. Two
reasons, and they compound:

1. **The file triples.** Because scrubbing needs a keyframe on nearly every
   frame (see below), doubling the frame rate more than triples the bytes —
   6.0 MB becomes 18.9 MB for one clip, 24 MB becomes 76 MB for the hero. Every
   one of those bytes is decoded in the browser, and a scrub decodes
   constantly.
2. **Nothing can show them.** A seek has to decode a frame and present it at
   the display's refresh. On a 60 Hz panel the browser presents 60 frames a
   second no matter what the file contains; the other 60 are decoded and
   thrown away. On a 120 Hz panel they would only all be used if the footage
   ran at exactly 1× real time, which a scrub almost never does.

So the extra frames cost decode work on every single seek and buy nothing
visible. The smoothness people associate with 120 fps comes from the
*animation* loop, not the video, and that already runs uncapped at the panel's
refresh rate (`gsap.ticker.fps(-1)`).

If you want it anyway, nothing is stopping you — it is one environment
variable, and the player needs no changes:

```powershell
WATERMARK=crop FPS=120 FPS_MOBILE=90 bash scripts/process.sh
```

Budget about 75 MB of hero media and roughly 40 minutes of encoding, and test
it on the slowest machine you expect a client to open it on.

### Why the hero files are large

Scroll-scrubbing needs the browser to seek to an arbitrary time instantly. That
means keyframes almost everywhere, so the hero encodes use:

```
keyint=2  min-keyint=1  scenecut=0  bframes=0
```

A keyframe every second frame — at the current 60 fps build, 298 of 596 frames
— costs roughly 2–3× the file
size of a normal web encode, which is the trade for scrubbing that does not
stall or show black frames. `bframes=0` keeps decode order equal to display
order so reverse scrubbing stays smooth.

Do not "optimise" these settings away. Raising `keyint` makes backwards
scrolling visibly stutter.
