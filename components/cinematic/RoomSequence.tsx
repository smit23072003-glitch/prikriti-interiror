'use client';

import Image, { type StaticImageData } from 'next/image';
import { useCallback, useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

import living from '@/public/images/living.webp';
import bedroom from '@/public/images/bedroom.webp';
import kitchen from '@/public/images/kitchen.webp';
import balcony from '@/public/images/balcony.webp';

/**
 * A photographic walkthrough.
 *
 * Every frame is a real photograph. The sense of depth comes entirely from
 * scroll-driven CSS: each room is revealed through an expanding doorway mask
 * while the photograph itself travels along Z inside a perspective container,
 * and the room behind it falls back and darkens. Nothing is rendered in 3D —
 * the camera move is the illusion.
 */

type Room = {
  id: string;
  label: string;
  src: StaticImageData;
  /** tiny pre-blurred copy used as an ambient backdrop behind portrait frames */
  blur: string;
  /**
   * full  — the photograph fills the screen (needs a wide, high-res source)
   * frame — the photograph sits in a centred frame over its own blurred field,
   *         which keeps small or portrait sources at close to native pixels
   */
  mode: 'full' | 'frame';
  /** object-position for the full-bleed crop */
  focus?: string;
};

const ROOMS: Room[] = [
  { id: 'living', label: 'Living room', src: living, blur: '/images/living-blur.webp', mode: 'full', focus: '50% 58%' },
  { id: 'bedroom', label: 'Bedroom', src: bedroom, blur: '/images/bedroom-blur.webp', mode: 'full', focus: '50% 55%' },
  { id: 'kitchen', label: 'Kitchen', src: kitchen, blur: '/images/kitchen-blur.webp', mode: 'frame' },
  { id: 'balcony', label: 'Balcony', src: balcony, blur: '/images/balcony-blur.webp', mode: 'frame' },
];

const SEG = 1 / ROOMS.length;
/** share of a room's segment spent opening the doorway */
const OPEN = 0.46;
/** how far the doorway teaser fades in before it starts opening */
const TEASE = 0.5;

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeIn = (t: number) => t * t;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function RoomSequence() {
  const track = useRef<HTMLDivElement>(null);
  const layerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const innerRefs = useRef<(HTMLDivElement | null)[]>([]);
  const fieldRefs = useRef<(HTMLDivElement | null)[]>([]);
  const progress = useRef(0);
  const pointer = useRef({ x: 0, y: 0, tx: 0, ty: 0 });
  const [active, setActive] = useState(0);

  /** Writes every layer's state for a given scroll progress. */
  const render = useCallback((p: number, reduced: boolean) => {
    for (let i = 0; i < ROOMS.length; i++) {
      const layer = layerRefs.current[i];
      const inner = innerRefs.current[i];
      if (!layer || !inner) continue;

      const start = i * SEG;
      // this room opening up
      const open = i === 0 ? 1 : easeOut(clamp01((p - start) / (SEG * OPEN)));
      // the next room opening over it
      const covered = easeIn(clamp01((p - (start + SEG)) / (SEG * OPEN)));
      // the slow push once the room is open
      const hold = clamp01((p - start - SEG * OPEN) / (SEG * (1 - OPEN)));
      // the doorway fading in during the previous room
      const tease = i === 0 ? 1 : clamp01((p - (start - SEG * TEASE)) / (SEG * TEASE));

      if (reduced) {
        layer.style.setProperty('--reveal', '0');
        layer.style.opacity = String(i === 0 ? 1 : open);
        inner.style.transform = 'none';
        inner.style.filter = covered > 0.5 ? 'brightness(0.4)' : 'none';
        continue;
      }

      layer.style.setProperty('--reveal', String(i === 0 ? 0 : 1 - open));
      layer.style.opacity = String(tease);

      // depth: the photograph travels toward the viewer, then falls back
      const z = lerp(-300, 0, open) + hold * 92 + covered * 240;
      const turn = lerp(7, 0, open) - covered * 4;
      const drift = pointer.current.x * 6;

      inner.style.transform = `translate3d(0,0,${z}px) rotateY(${turn + drift}deg) rotateX(${
        pointer.current.y * -3
      }deg)`;
      inner.style.filter = `brightness(${lerp(1, 0.32, covered)})`;

      // the blurred field behind a framed photograph lags, which reads as distance
      const field = fieldRefs.current[i];
      if (field) {
        field.style.transform = `translate3d(0,0,${z * 0.3 - 140}px) scale(1.15)`;
      }
    }

    const next = Math.min(ROOMS.length - 1, Math.floor(p / SEG + 0.5));
    setActive((cur) => (cur === next ? cur : next));
  }, []);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    gsap.registerPlugin(ScrollTrigger);
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = window.matchMedia('(pointer: fine)').matches;

    const st = ScrollTrigger.create({
      trigger: el,
      start: 'top top',
      end: 'bottom bottom',
      scrub: reduced ? true : 0.8,
      onUpdate: (self) => {
        progress.current = self.progress;
        render(self.progress, reduced);
      },
    });

    render(0, reduced);

    let raf = 0;
    const onMove = (e: PointerEvent) => {
      pointer.current.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      pointer.current.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    const loop = () => {
      const p = pointer.current;
      const moved = Math.abs(p.tx - p.x) > 0.001 || Math.abs(p.ty - p.y) > 0.001;
      if (moved) {
        p.x += (p.tx - p.x) * 0.06;
        p.y += (p.ty - p.y) * 0.06;
        render(progress.current, reduced);
      }
      raf = requestAnimationFrame(loop);
    };
    if (fine && !reduced) {
      window.addEventListener('pointermove', onMove, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      st.kill();
      window.removeEventListener('pointermove', onMove);
      cancelAnimationFrame(raf);
    };
  }, [render]);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const span = el.offsetHeight - window.innerHeight;
    const target = el.offsetTop + span * (i * SEG + SEG * 0.72);
    window.scrollTo({ top: target, behavior: 'smooth' });
  };

  return (
    <section ref={track} id="walkthrough" className="relative h-[440vh] bg-[#0E0D0C]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {ROOMS.map((room, i) => (
          <div
            key={room.id}
            ref={(n) => {
              layerRefs.current[i] = n;
            }}
            className="room-layer absolute inset-0"
            style={{ zIndex: i + 1 }}
          >
            {room.mode === 'frame' && (
              <div
                ref={(n) => {
                  fieldRefs.current[i] = n;
                }}
                className="absolute inset-0 will-change-transform"
              >
                <div
                  className="absolute inset-0 bg-cover bg-center"
                  style={{ backgroundImage: `url(${room.blur})` }}
                />
                <div className="absolute inset-0 bg-[#0E0D0C]/55" />
              </div>
            )}

            <div
              ref={(n) => {
                innerRefs.current[i] = n;
              }}
              className="absolute inset-0 will-change-transform"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {room.mode === 'full' ? (
                <Image
                  src={room.src}
                  alt={`${room.label} — Atelier Nova`}
                  fill
                  priority={i === 0}
                  sizes="100vw"
                  placeholder="blur"
                  className="scale-[1.06] object-cover"
                  style={{ objectPosition: room.focus }}
                />
              ) : (
                <div className="absolute inset-0 grid place-items-center px-6">
                  <div className="relative h-[72svh] max-h-[800px] overflow-hidden rounded-[2px] shadow-[0_60px_120px_-30px_rgba(0,0,0,0.85)] ring-1 ring-white/10">
                    <Image
                      src={room.src}
                      alt={`${room.label} — Atelier Nova`}
                      sizes="(max-width: 768px) 86vw, 46vh"
                      placeholder="blur"
                      className="h-full w-auto object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}

        {/* cinematic grade */}
        <div className="pointer-events-none absolute inset-0 z-30 bg-[radial-gradient(130%_100%_at_50%_45%,transparent_40%,rgba(10,9,8,0.62)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 z-30 h-36 bg-[linear-gradient(180deg,rgba(10,9,8,0.72),transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-40 bg-[linear-gradient(0deg,rgba(10,9,8,0.6),transparent)]" />
        <div className="grain pointer-events-none absolute inset-0 z-30" />

        <nav aria-label="Rooms" className="absolute right-4 top-1/2 z-40 -translate-y-1/2 sm:right-10">
          <ul className="flex flex-col items-end gap-5">
            {ROOMS.map((room, i) => (
              <li key={room.id}>
                <button
                  type="button"
                  onClick={() => goTo(i)}
                  aria-current={i === active ? 'true' : undefined}
                  className="group flex items-center justify-end gap-3 py-2"
                >
                  <span className="sr-only">{room.label}</span>
                  <span
                    className={`block h-px transition-all duration-500 ${
                      i === active ? 'w-10 bg-gold' : 'w-4 bg-white/35 group-hover:w-7'
                    }`}
                  />
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </section>
  );
}
