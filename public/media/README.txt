public/media/ — GENERATED FILES. DO NOT EDIT BY HAND.

Everything in this folder is produced by scripts/process.sh from the original
videos in public/video/. Delete the whole folder and re-run the script to
rebuild it:

    bash scripts/process.sh

Contents
--------
hero/<clip>.mp4        1280 wide, CRF 26, no audio, faststart
hero/<clip>-m.mp4       720 wide, CRF 27, no audio, faststart  (served < 900px)
posters/<clip>.jpg      first frame, 1280 wide
portfolio/<clip>.webp   still at t=1.5s, 960 wide

The hero encodes use keyint=2, min-keyint=1, scenecut=0, bframes=0 so the
browser can seek to any frame instantly. This is what makes scroll-scrubbing
work in both directions without stalling or showing black frames. It costs
roughly 3x the file size of a normal web encode. Do not "optimise" it away.

Browser URLs drop the public/ prefix:
    public/media/hero/kitchen.mp4  ->  /media/hero/kitchen.mp4

The media currently here was built with WATERMARK=crop, which removes the Veo
sparkle by cropping the frame to 1280x564. See docs/ASSET-PROMPTS.md.
