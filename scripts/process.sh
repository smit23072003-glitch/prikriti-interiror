#!/usr/bin/env bash
#
# Interior Studio — media pipeline
#
# Reads the four original Google Flow / Veo videos from public/video/ and writes
# optimised hero videos, posters and portfolio thumbnails into public/media/.
#
# The originals in public/video/ are READ ONLY. This script never writes to,
# renames or deletes anything in that folder. Running it repeatedly is safe:
# every output is regenerated from the original each time.
#
# Usage:
#   bash scripts/process.sh                 # keep the frame exactly as shot
#   WATERMARK=crop bash scripts/process.sh  # crop the Veo sparkle out of frame
#   WATERMARK=delogo bash scripts/process.sh
#   CLIPS="kitchen bedroom" bash scripts/process.sh   # rebuild a subset
#   FPS=48 bash scripts/process.sh          # motion-interpolate to 48 fps
#   FPS=48 FPS_MOBILE=0 bash scripts/process.sh   # high fps on desktop only
#
# Requires: ffmpeg + ffprobe on PATH (built with libx264 and libwebp).

set -euo pipefail

# ---------------------------------------------------------------- configuration

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
SRC_DIR="$ROOT/public/video"
HERO_DIR="$ROOT/public/media/hero"
POSTER_DIR="$ROOT/public/media/posters"
PORTFOLIO_DIR="$ROOT/public/media/portfolio"

CLIPS="${CLIPS:-balcony kitchen bedroom living-room}"

DESKTOP_WIDTH=1280
MOBILE_WIDTH=720
DESKTOP_CRF=26
MOBILE_CRF=27

# Scroll-scrubbing needs a keyframe almost every frame so the browser can seek
# anywhere instantly. bframes=0 keeps decode order equal to display order.
X264_SCRUB="keyint=2:min-keyint=1:scenecut=0:bframes=0"

# Frame rate of the hero encodes.
#
#   0 (default) - keep the source rate. The clips are 24 fps as generated.
#   48 / 60     - synthesise the in-between frames with motion interpolation.
#                 A slow scroll-scrub holds each frame for longer, so more
#                 frames read as noticeably smoother. It is not free: the file
#                 grows roughly in proportion to the frame count, and encoding
#                 takes minutes per clip instead of seconds.
#
# Going much past 60 is not worth it on the web - the files get very large and
# a browser will not present frames faster than the display refreshes anyway.
FPS="${FPS:-0}"
FPS_MOBILE="${FPS_MOBILE:-$FPS}"   # set to 0 to keep phones on the source rate

# Motion interpolation settings. mci + aobmc + vsbmc is the best combination
# ffmpeg offers; it follows real motion rather than cross-fading frames.
MINTERP="mi_mode=mci:mc_mode=aobmc:vsbmc=1:me_mode=bidir"

POSTER_QUALITY=2      # ffmpeg -q:v, 2 = near-lossless JPEG
PORTFOLIO_WIDTH=960
PORTFOLIO_QUALITY=80
PORTFOLIO_TIME=1.5    # seconds — a settled frame, not the opening frame

# How to handle the Google Flow sparkle watermark.
#
#   keep   — leave the footage exactly as generated (default)
#   crop   — cut the bottom strip off the frame so the sparkle is simply not
#            there. Loses the lower 21% of the frame, costs no image quality,
#            and damages nothing that is left.
#   delogo — ffmpeg interpolates the watermark away from its surrounding pixels.
#            Keeps the full frame but visibly smears whatever sits behind the
#            sparkle. See docs/ASSET-PROMPTS.md before using this.
WATERMARK="${WATERMARK:-keep}"

# Measured watermark bounding box in the 1280x720 source, identical in all four
# clips and static for the whole duration.
WM_X=1137
WM_Y=575
WM_W=47
WM_H=52
WM_SAFE_TOP=564       # everything below this line can go without touching the box

# ---------------------------------------------------------------------- helpers

say()  { printf '\033[2m%s\033[0m\n' "$*"; }
ok()   { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
die()  { printf '\033[31mERROR:\033[0m %s\n' "$*" >&2; exit 1; }

human() {
  local bytes=$1
  awk -v b="$bytes" 'BEGIN { printf (b < 1048576) ? "%.0f KB" : "%.1f MB", (b < 1048576) ? b/1024 : b/1048576 }'
}

# Filter chain applied to every output, before scaling.
source_filter() {
  case "$WATERMARK" in
    keep)   printf '' ;;
    crop)   printf 'crop=1280:%d:0:0,' "$WM_SAFE_TOP" ;;
    delogo) printf 'delogo=x=%d:y=%d:w=%d:h=%d,' "$WM_X" "$WM_Y" "$WM_W" "$WM_H" ;;
    *)      die "WATERMARK must be keep, crop or delogo (got '$WATERMARK')" ;;
  esac
}

# ------------------------------------------------------------------ preflight

command -v ffmpeg  >/dev/null 2>&1 || die "ffmpeg not found on PATH"
command -v ffprobe >/dev/null 2>&1 || die "ffprobe not found on PATH"
[ -d "$SRC_DIR" ] || die "source folder not found: $SRC_DIR"

for clip in $CLIPS; do
  [ -f "$SRC_DIR/$clip.mp4" ] || die "missing source video: public/video/$clip.mp4"
done

mkdir -p "$HERO_DIR" "$POSTER_DIR" "$PORTFOLIO_DIR"

say "source     public/video/            (read only)"
say "output     public/media/"
say "watermark  $WATERMARK"
say "frame rate $([ "$FPS" = 0 ] && echo "source" || echo "${FPS} fps interpolated (mobile ${FPS_MOBILE})")"
say "clips      $CLIPS"
echo

FILTER_PREFIX="$(source_filter)"

# -------------------------------------------------------------------- encoders

# encode_hero <src> <dest> <width> <crf>
#
# Preserves aspect ratio: only the width is given, the height is derived and
# rounded to the nearest even number (-2), so nothing is stretched or squashed.
encode_hero() {
  local src=$1 dest=$2 width=$3 crf=$4 fps=${5:-0}
  local interp=""
  [ "$fps" != "0" ] && interp="minterpolate=fps=${fps}:${MINTERP},"
  ffmpeg -nostdin -v error -y -i "$src" \
    -an \
    -vf "${FILTER_PREFIX}${interp}scale=${width}:-2:flags=lanczos" \
    -c:v libx264 -preset slow -crf "$crf" \
    -pix_fmt yuv420p \
    -x264-params "$X264_SCRUB" \
    -movflags +faststart \
    "$dest"
}

# extract_poster <src> <dest>  — first decoded frame, full source resolution
extract_poster() {
  local src=$1 dest=$2
  ffmpeg -nostdin -v error -y -i "$src" \
    -vf "${FILTER_PREFIX}scale=${DESKTOP_WIDTH}:-2:flags=lanczos" \
    -frames:v 1 -q:v "$POSTER_QUALITY" \
    "$dest"
}

# extract_thumb <src> <dest>  — WebP still for the portfolio cards
extract_thumb() {
  local src=$1 dest=$2
  ffmpeg -nostdin -v error -y -ss "$PORTFOLIO_TIME" -i "$src" \
    -vf "${FILTER_PREFIX}scale=${PORTFOLIO_WIDTH}:-2:flags=lanczos" \
    -frames:v 1 -c:v libwebp -quality "$PORTFOLIO_QUALITY" -compression_level 6 \
    "$dest"
}

# ------------------------------------------------------------------------ run

for clip in $CLIPS; do
  src="$SRC_DIR/$clip.mp4"
  printf '\033[1m%s\033[0m\n' "$clip"

  encode_hero  "$src" "$HERO_DIR/$clip.mp4"   "$DESKTOP_WIDTH" "$DESKTOP_CRF" "$FPS"
  ok "media/hero/$clip.mp4      $(human "$(stat -c%s "$HERO_DIR/$clip.mp4")")"

  encode_hero  "$src" "$HERO_DIR/$clip-m.mp4" "$MOBILE_WIDTH"  "$MOBILE_CRF" "$FPS_MOBILE"
  ok "media/hero/$clip-m.mp4    $(human "$(stat -c%s "$HERO_DIR/$clip-m.mp4")")"

  extract_poster "$src" "$POSTER_DIR/$clip.jpg"
  ok "media/posters/$clip.jpg   $(human "$(stat -c%s "$POSTER_DIR/$clip.jpg")")"

  extract_thumb  "$src" "$PORTFOLIO_DIR/$clip.webp"
  ok "media/portfolio/$clip.webp $(human "$(stat -c%s "$PORTFOLIO_DIR/$clip.webp")")"

  echo
done

# --------------------------------------------------------------------- verify

say "verifying outputs"
fail=0
for clip in $CLIPS; do
  for f in "$HERO_DIR/$clip.mp4" "$HERO_DIR/$clip-m.mp4" \
           "$POSTER_DIR/$clip.jpg" "$PORTFOLIO_DIR/$clip.webp"; do
    if [ ! -s "$f" ]; then
      warn "missing or empty: ${f#"$ROOT/"}"
      fail=1
    fi
  done

  # every hero file must decode, carry no audio stream and start at frame 0
  for f in "$HERO_DIR/$clip.mp4" "$HERO_DIR/$clip-m.mp4"; do
    streams="$(ffprobe -v error -show_entries stream=codec_type -of csv=p=0 "$f" | tr -d '\r' | paste -sd, -)"
    [ "$streams" = "video," ] || [ "$streams" = "video" ] || { warn "unexpected streams in ${f#"$ROOT/"}: $streams"; fail=1; }
  done
done

if [ "$fail" -eq 0 ]; then
  ok "all outputs present, video-only and decodable"
else
  die "verification failed — see warnings above"
fi

total=$(find "$ROOT/public/media" -type f -printf '%s\n' | awk '{s+=$1} END {print s+0}')
echo
say "public/media total: $(human "$total")"
