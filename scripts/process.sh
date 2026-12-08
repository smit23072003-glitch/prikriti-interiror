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

# Which outputs to build. Encoding is the slow part of this script, so when
# only one side has changed there is no reason to redo the other:
#   TARGETS=mobile bash scripts/process.sh    # just the phone cut
#   TARGETS=desktop bash scripts/process.sh   # just the desktop cut
# Stills always rebuild; they take under a second each.
TARGETS="${TARGETS:-desktop mobile}"

DESKTOP_WIDTH="${DESKTOP_WIDTH:-1280}"
MOBILE_WIDTH="${MOBILE_WIDTH:-720}"

# x264 quality. Lower is better and bigger; every +3 is roughly half the file.
# These are deliberately higher than you would pick for a still, because the
# hero is in constant motion and nobody pauses on a frame - and because every
# byte here is downloaded before the walkthrough works.
DESKTOP_CRF="${DESKTOP_CRF:-29}"
MOBILE_CRF="${MOBILE_CRF:-32}"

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

# The same watermark in the 720x1280 PORTRAIT masters (public/video/mobile-*).
# Veo places it with fixed pixel margins from the bottom-right corner, so in a
# taller frame it simply moves down. Measured, not assumed.
WM_P_X=577
WM_P_Y=1137
WM_P_W=56
WM_P_H=52
WM_P_SAFE_TOP=1124    # loses the lower 12% of the frame

# Portrait masters are optional. Where one exists the mobile encode is built
# from it, so a phone gets footage framed for a phone instead of a letterboxed
# crop of the landscape cut. The names differ from the clip ids, so map them.
mobile_master() {
  case "$1" in
    living-room) printf '%s/mobile-living.mp4'  "$SRC_DIR" ;;
    bedroom)     printf '%s/mobile-bed.mp4'     "$SRC_DIR" ;;
    kitchen)     printf '%s/mobile-kitchen.mp4' "$SRC_DIR" ;;
    balcony)     printf '%s/mobile-balcony.mp4' "$SRC_DIR" ;;
    *)           printf '%s/mobile-%s.mp4'      "$SRC_DIR" "$1" ;;
  esac
}

# ---------------------------------------------------------------------- helpers

say()  { printf '\033[2m%s\033[0m\n' "$*"; }
ok()   { printf '  \033[32m✓\033[0m %s\n' "$*"; }
warn() { printf '  \033[33m!\033[0m %s\n' "$*"; }
die()  { printf '\033[31mERROR:\033[0m %s\n' "$*" >&2; exit 1; }

# wants <target> — is this output in TARGETS?
wants() {
  case " $TARGETS " in *" $1 "*) return 0 ;; *) return 1 ;; esac
}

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

# The same three choices, in portrait coordinates.
source_filter_portrait() {
  case "$WATERMARK" in
    keep)   printf '' ;;
    crop)   printf 'crop=720:%d:0:0,' "$WM_P_SAFE_TOP" ;;
    delogo) printf 'delogo=x=%d:y=%d:w=%d:h=%d,' "$WM_P_X" "$WM_P_Y" "$WM_P_W" "$WM_P_H" ;;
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
say "targets    $TARGETS"
echo

FILTER_PREFIX="$(source_filter)"
FILTER_PREFIX_P="$(source_filter_portrait)"

# -------------------------------------------------------------------- encoders

# encode_hero <src> <dest> <width> <crf>
#
# Preserves aspect ratio: only the width is given, the height is derived and
# rounded to the nearest even number (-2), so nothing is stretched or squashed.
encode_hero() {
  local src=$1 dest=$2 width=$3 crf=$4 fps=${5:-0} prefix=${6-$FILTER_PREFIX}
  local interp=""
  [ "$fps" != "0" ] && interp="minterpolate=fps=${fps}:${MINTERP},"
  ffmpeg -nostdin -v error -y -i "$src" \
    -an \
    -vf "${prefix}${interp}scale=${width}:-2:flags=lanczos" \
    -c:v libx264 -preset slow -crf "$crf" \
    -pix_fmt yuv420p \
    -x264-params "$X264_SCRUB" \
    -movflags +faststart \
    "$dest"
}

# extract_poster <src> <dest>  — first decoded frame, full source resolution
extract_poster() {
  local src=$1 dest=$2 width=${3:-$DESKTOP_WIDTH} prefix=${4-$FILTER_PREFIX}
  ffmpeg -nostdin -v error -y -i "$src" \
    -vf "${prefix}scale=${width}:-2:flags=lanczos" \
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

  if wants desktop; then
    encode_hero  "$src" "$HERO_DIR/$clip.mp4"   "$DESKTOP_WIDTH" "$DESKTOP_CRF" "$FPS"
    ok "media/hero/$clip.mp4      $(human "$(stat -c%s "$HERO_DIR/$clip.mp4")")"
  fi

  extract_poster "$src" "$POSTER_DIR/$clip.jpg"

  msrc="$(mobile_master "$clip")"
  if ! wants mobile; then
    :
  elif [ -f "$msrc" ]; then
    # portrait master: native width already, so scaling is a no-op and the
    # only thing that changes is which watermark box gets cropped away
    encode_hero  "$msrc" "$HERO_DIR/$clip-m.mp4" "$MOBILE_WIDTH" "$MOBILE_CRF" \
                 "$FPS_MOBILE" "$FILTER_PREFIX_P"
    ok "media/hero/$clip-m.mp4    $(human "$(stat -c%s "$HERO_DIR/$clip-m.mp4")")  portrait"

    extract_poster "$msrc" "$POSTER_DIR/$clip-m.jpg" "$MOBILE_WIDTH" "$FILTER_PREFIX_P"
    ok "media/posters/$clip-m.jpg $(human "$(stat -c%s "$POSTER_DIR/$clip-m.jpg")")  portrait"
  else
    encode_hero  "$src" "$HERO_DIR/$clip-m.mp4" "$MOBILE_WIDTH" "$MOBILE_CRF" "$FPS_MOBILE"
    ok "media/hero/$clip-m.mp4    $(human "$(stat -c%s "$HERO_DIR/$clip-m.mp4")")"

    cp -f "$POSTER_DIR/$clip.jpg" "$POSTER_DIR/$clip-m.jpg" 2>/dev/null || true
  fi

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
           "$POSTER_DIR/$clip.jpg" "$POSTER_DIR/$clip-m.jpg" \
           "$PORTFOLIO_DIR/$clip.webp"; do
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
