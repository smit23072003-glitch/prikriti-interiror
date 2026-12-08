'use client';

import dynamic from 'next/dynamic';
import { useCallback, useRef, useState, useSyncExternalStore } from 'react';
import { useWalkthroughScroll } from '@/lib/useWalkthroughScroll';
import { getServerSnapshot, getSnapshot, subscribe } from '@/lib/walkthrough';
import { RoomNav } from './ui/WalkthroughUI';

const Experience = dynamic(() => import('./Experience'), { ssr: false });

function LoadingVeil() {
  const { ready } = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return (
    <div
      className={`pointer-events-none absolute inset-0 z-40 grid place-items-center bg-charcoal transition-opacity duration-1000 ${
        ready ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <span className="block h-px w-24 overflow-hidden bg-ivory/20">
        <span className="block h-px w-1/2 animate-[cue_1.8s_ease-in-out_infinite] bg-gold" />
      </span>
    </div>
  );
}

export default function Walkthrough() {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  const onActiveChange = useCallback((a: boolean) => setActive(a), []);
  useWalkthroughScroll(track, onActiveChange);

  return (
    <section id="walkthrough" ref={track} className="relative h-[660vh] bg-charcoal">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        <Experience active={active} />

        {/* cinematic grade over the render */}
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(130%_100%_at_50%_45%,transparent_42%,rgba(14,13,12,0.55)_100%)]" />
        <div className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-[linear-gradient(180deg,rgba(14,13,12,0.65),transparent)]" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-52 bg-[linear-gradient(0deg,rgba(14,13,12,0.6),transparent)]" />

        <div className="pointer-events-auto">
          <RoomNav />
        </div>
        <LoadingVeil />
      </div>
    </section>
  );
}
