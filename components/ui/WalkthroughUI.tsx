'use client';

import { useEffect, useRef, useSyncExternalStore } from 'react';
import gsap from 'gsap';
import { ROOMS, ROOM_ANCHORS } from '@/components/scene/constants';
import { getServerSnapshot, getSnapshot, scrollControls, subscribe } from '@/lib/walkthrough';

function useWalkthroughState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/**
 * Room caption, masthead and scroll cue.
 *
 * These are intentionally NOT mounted: the walkthrough is shown with no text
 * drawn over the render. They are kept here so the captions can be put back by
 * rendering them again in components/Walkthrough.tsx.
 */
export function RoomOverlay() {
  const { room } = useWalkthroughState();
  const wrap = useRef<HTMLDivElement>(null);
  const first = useRef(true);
  const meta = ROOMS[room];

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const num = el.querySelector('[data-num]');
    const title = el.querySelector('[data-title]');
    const rule = el.querySelector('[data-rule]');
    const desc = el.querySelector('[data-desc]');
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo(num, { y: 18, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 })
        .fromTo(title, { y: 26, opacity: 0 }, { y: 0, opacity: 1, duration: 0.85 }, '-=0.5')
        .fromTo(rule, { scaleX: 0 }, { scaleX: 1, duration: 0.9, transformOrigin: 'left center' }, '-=0.6')
        .fromTo(desc, { y: 14, opacity: 0 }, { y: 0, opacity: 1, duration: 0.7 }, '-=0.6');
      if (first.current) {
        tl.delay(0.35);
        first.current = false;
      }
    }, el);
    return () => ctx.revert();
  }, [room]);

  return (
    <div
      ref={wrap}
      key={meta.id}
      className="pointer-events-none absolute bottom-10 left-6 z-30 max-w-[78vw] sm:bottom-16 sm:left-12 sm:max-w-md"
    >
      <p data-num className="text-[10px] uppercase tracking-luxe text-gold/90">
        Atelier Nova — Walkthrough
      </p>
      <h2 data-title className="mt-4 font-display text-[2.1rem] leading-[1.05] text-ivory sm:text-[3.4rem]">
        <span className="align-middle text-[0.42em] tracking-[0.2em] text-gold">{meta.index} — </span>
        {meta.title}
      </h2>
      <span data-rule className="mt-5 block h-px w-24 bg-ivory/45 sm:w-36" />
      <p data-desc className="mt-5 max-w-sm text-[13px] leading-relaxed text-ivory/75 sm:text-sm">
        {meta.description}
      </p>
    </div>
  );
}

export function RoomNav() {
  const { room } = useWalkthroughState();
  return (
    <nav
      aria-label="Rooms"
      className="absolute right-4 top-1/2 z-30 -translate-y-1/2 sm:right-10"
    >
      <ul className="flex flex-col items-end gap-5">
        {ROOMS.map((r, i) => {
          const active = i === room;
          return (
            <li key={r.id}>
              <button
                type="button"
                onClick={() => scrollControls.scrollToProgress(ROOM_ANCHORS[i])}
                aria-current={active ? 'true' : undefined}
                className="group flex items-center justify-end gap-3 py-2"
              >
                {/* the label is kept for assistive tech only — nothing is drawn over the render */}
                <span className="sr-only">
                  {r.index} — {r.title}
                </span>
                <span
                  className={`block h-px transition-all duration-500 ${
                    active ? 'w-10 bg-gold' : 'w-4 bg-ivory/35 group-hover:w-7'
                  }`}
                />
              </button>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

export function ScrollCue() {
  const { room } = useWalkthroughState();
  return (
    <div
      className={`pointer-events-none absolute bottom-10 left-1/2 z-30 hidden -translate-x-1/2 flex-col items-center gap-3 transition-opacity duration-700 lg:flex ${
        room === 0 ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <span className="text-[10px] uppercase tracking-luxe text-ivory/60">Scroll to walk through</span>
      <span className="relative block h-12 w-px bg-ivory/25">
        <span className="absolute left-0 top-0 block h-4 w-px animate-[cue_2.2s_ease-in-out_infinite] bg-gold" />
      </span>
    </div>
  );
}

export function Masthead() {
  const wrap = useRef<HTMLDivElement>(null);
  const { room } = useWalkthroughState();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '[data-mast]',
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.1, stagger: 0.14, ease: 'power3.out', delay: 0.2 },
      );
    }, wrap);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={wrap}
      className={`pointer-events-none absolute left-6 top-28 z-30 transition-opacity duration-700 sm:left-12 sm:top-36 ${
        room === 0 ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <p data-mast className="text-[10px] uppercase tracking-luxe text-ivory/55">
        A walkthrough, not a gallery
      </p>
      <h1 data-mast className="mt-5 font-display text-[2.6rem] leading-[0.98] text-ivory sm:text-[4.6rem]">
        One house.
        <br />
        Four spaces.
      </h1>
    </div>
  );
}
