import * as THREE from 'three';

/**
 * Procedural canvas textures. No external assets are downloaded — every
 * pattern is painted once into an offscreen canvas and shared between the
 * texture instances that use it.
 *
 * Colour maps are painted *around white* so the material's own colour still
 * does the tinting; the map only adds grain, veining and pattern.
 *
 * These run in the browser only. Every caller lives under the dynamically
 * imported, client-only <Experience /> subtree, but the guard keeps the module
 * safe if that ever changes.
 */

const canSee = () => typeof document !== 'undefined';

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function canvas(size: number) {
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  return c;
}

const cache = new Map<string, HTMLCanvasElement>();

function painted(key: string, size: number, paint: (ctx: CanvasRenderingContext2D, s: number) => void) {
  const hit = cache.get(key);
  if (hit) return hit;
  const c = canvas(size);
  const ctx = c.getContext('2d');
  if (ctx) paint(ctx, size);
  cache.set(key, c);
  return c;
}

function toTexture(c: HTMLCanvasElement, repeat: [number, number], srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(repeat[0], repeat[1]);
  t.anisotropy = 8;
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

/* ------------------------------------------------------------------ marble */

function paintMarble(ctx: CanvasRenderingContext2D, s: number) {
  const rnd = mulberry32(20260107);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);

  // soft cloudy base
  for (let i = 0; i < 26; i++) {
    const x = rnd() * s;
    const y = rnd() * s;
    const r = s * (0.08 + rnd() * 0.22);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, 'rgba(226,220,210,0.55)');
    g.addColorStop(1, 'rgba(226,220,210,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  // veins: a few primaries with branching hairlines
  const vein = (x0: number, y0: number, width: number, alpha: number, steps: number) => {
    ctx.beginPath();
    ctx.moveTo(x0, y0);
    let x = x0;
    let y = y0;
    let dir = (rnd() - 0.5) * 0.9;
    for (let i = 0; i < steps; i++) {
      dir += (rnd() - 0.5) * 0.55;
      const len = s * (0.03 + rnd() * 0.05);
      const nx = x + Math.cos(dir) * len;
      const ny = y + Math.sin(dir) * len * 0.7 + len * 0.55;
      ctx.quadraticCurveTo(x + (rnd() - 0.5) * 22, y + (rnd() - 0.5) * 22, nx, ny);
      x = nx;
      y = ny;
    }
    ctx.strokeStyle = `rgba(122,114,103,${alpha})`;
    ctx.lineWidth = width;
    ctx.lineCap = 'round';
    ctx.stroke();
  };

  for (let i = 0; i < 7; i++) vein(rnd() * s, -s * 0.05, 2.2 + rnd() * 2.4, 0.2 + rnd() * 0.1, 16);
  for (let i = 0; i < 24; i++) vein(rnd() * s, rnd() * s, 0.6 + rnd(), 0.12 + rnd() * 0.08, 7);

  // fine grain
  const img = ctx.getImageData(0, 0, s, s);
  for (let i = 0; i < img.data.length; i += 4) {
    const n = (rnd() - 0.5) * 9;
    img.data[i] += n;
    img.data[i + 1] += n;
    img.data[i + 2] += n;
  }
  ctx.putImageData(img, 0, 0);
}

/** Large-format slab: the same marble, plus a joint line around the tile. */
function paintMarbleSlab(ctx: CanvasRenderingContext2D, s: number) {
  paintMarble(ctx, s);
  ctx.strokeStyle = 'rgba(150,142,130,0.45)';
  ctx.lineWidth = Math.max(2, s / 420);
  ctx.strokeRect(0.5, 0.5, s - 1, s - 1);
  ctx.strokeStyle = 'rgba(255,255,255,0.5)';
  ctx.lineWidth = 1;
  ctx.strokeRect(2.5, 2.5, s - 5, s - 5);
}

/* -------------------------------------------------------------------- wood */

function paintWood(ctx: CanvasRenderingContext2D, s: number) {
  const rnd = mulberry32(7781);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);

  for (let i = 0; i < 230; i++) {
    const x = rnd() * s;
    const w = 0.6 + rnd() * 3.4;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    for (let y = 0; y <= s; y += s / 10) {
      ctx.lineTo(x + Math.sin((y / s) * 6 + i) * (2 + rnd() * 4), y);
    }
    ctx.strokeStyle = `rgba(96,66,42,${0.05 + rnd() * 0.12})`;
    ctx.lineWidth = w;
    ctx.stroke();
  }

  // plank seams
  for (let i = 1; i < 4; i++) {
    const x = (s / 4) * i;
    ctx.beginPath();
    ctx.moveTo(x, 0);
    ctx.lineTo(x, s);
    ctx.strokeStyle = 'rgba(70,46,28,0.3)';
    ctx.lineWidth = 2;
    ctx.stroke();
  }
}

/* ------------------------------------------------------------------- weave */

function paintWeave(ctx: CanvasRenderingContext2D, s: number) {
  const rnd = mulberry32(4242);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);
  const step = s / 64;
  for (let y = 0; y < s; y += step) {
    for (let x = 0; x < s; x += step) {
      const on = ((x / step) | 0) % 2 === ((y / step) | 0) % 2;
      ctx.fillStyle = `rgba(0,0,0,${on ? 0.05 : 0.02})`;
      ctx.fillRect(x, y, step, step);
    }
  }
  for (let i = 0; i < 2600; i++) {
    ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.05})`;
    ctx.fillRect(rnd() * s, rnd() * s, step * 0.8, step * 0.35);
  }
}

/* ------------------------------------------------------------- houndstooth */

function paintHoundstooth(ctx: CanvasRenderingContext2D, s: number) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);
  const u = s / 8;
  const ink = 'rgba(104,92,78,0.44)';
  ctx.fillStyle = ink;
  for (let gy = 0; gy < 8; gy += 4) {
    for (let gx = 0; gx < 8; gx += 4) {
      const x = gx * u;
      const y = gy * u;
      ctx.fillRect(x, y, u * 2, u * 2);
      ctx.beginPath();
      ctx.moveTo(x + u * 2, y + u * 2);
      ctx.lineTo(x + u * 4, y + u * 2);
      ctx.lineTo(x + u * 2, y + u * 4);
      ctx.closePath();
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(x, y + u * 2);
      ctx.lineTo(x - u, y + u * 3);
      ctx.lineTo(x, y + u * 4);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(x + u * 2, y + u * 4, u * 2, u * 2);
    }
  }
}

/* --------------------------------------------------------------- linen/art */

function paintLinen(ctx: CanvasRenderingContext2D, s: number) {
  const rnd = mulberry32(991);
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, s, s);
  for (let i = 0; i < 5200; i++) {
    const horizontal = rnd() > 0.5;
    ctx.fillStyle = `rgba(0,0,0,${rnd() * 0.055})`;
    ctx.fillRect(rnd() * s, rnd() * s, horizontal ? 7 : 1.4, horizontal ? 1.4 : 7);
  }
}

/** A calm abstract canvas: ink washes and a few confident strokes. */
function paintArtwork(ctx: CanvasRenderingContext2D, s: number) {
  const rnd = mulberry32(31337);
  ctx.fillStyle = '#F3EEE4';
  ctx.fillRect(0, 0, s, s);

  for (let i = 0; i < 9; i++) {
    const x = s * (0.15 + rnd() * 0.7);
    const y = s * (0.2 + rnd() * 0.6);
    const r = s * (0.1 + rnd() * 0.3);
    const g = ctx.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, `rgba(72,64,56,${0.1 + rnd() * 0.13})`);
    g.addColorStop(1, 'rgba(72,64,56,0)');
    ctx.fillStyle = g;
    ctx.fillRect(x - r, y - r, r * 2, r * 2);
  }

  ctx.lineCap = 'round';
  for (let i = 0; i < 14; i++) {
    ctx.beginPath();
    const x0 = s * (0.18 + rnd() * 0.5);
    const y0 = s * (0.2 + rnd() * 0.5);
    ctx.moveTo(x0, y0);
    ctx.bezierCurveTo(
      x0 + s * (rnd() - 0.3) * 0.5,
      y0 + s * (rnd() - 0.2) * 0.4,
      x0 + s * (rnd() - 0.2) * 0.6,
      y0 + s * (rnd() + 0.1) * 0.4,
      x0 + s * (rnd() - 0.1) * 0.7,
      y0 + s * (0.1 + rnd() * 0.5),
    );
    ctx.strokeStyle = `rgba(36,32,28,${0.2 + rnd() * 0.45})`;
    ctx.lineWidth = 1 + rnd() * 9;
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(176,138,74,0.5)';
  ctx.fillRect(s * 0.68, s * 0.58, s * 0.1, s * 0.012);
}

/* ------------------------------------------------------------------ public */

export const tex = {
  marbleSlab: (repeat: [number, number]) =>
    canSee() ? toTexture(painted('marbleSlab', 1024, paintMarbleSlab), repeat) : null,
  marble: (repeat: [number, number]) => (canSee() ? toTexture(painted('marble', 1024, paintMarble), repeat) : null),
  wood: (repeat: [number, number]) => (canSee() ? toTexture(painted('wood', 512, paintWood), repeat) : null),
  weave: (repeat: [number, number]) => (canSee() ? toTexture(painted('weave', 512, paintWeave), repeat) : null),
  houndstooth: (repeat: [number, number]) =>
    canSee() ? toTexture(painted('houndstooth', 256, paintHoundstooth), repeat) : null,
  linen: (repeat: [number, number]) => (canSee() ? toTexture(painted('linen', 512, paintLinen), repeat) : null),
  artwork: () => (canSee() ? toTexture(painted('artwork', 512, paintArtwork), [1, 1]) : null),
};
