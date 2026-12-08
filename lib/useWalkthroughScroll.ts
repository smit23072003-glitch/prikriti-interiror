'use client';

import { useEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { scrollControls, setProgress, walkthrough } from './walkthrough';

/**
 * Binds page scroll to walkthrough progress.
 * Lenis provides the inertia; GSAP ScrollTrigger scrubs a proxy value so the
 * camera eases in and out of motion instead of snapping to the scrollbar.
 */
export function useWalkthroughScroll(
  trackRef: React.RefObject<HTMLDivElement | null>,
  onActiveChange?: (active: boolean) => void,
) {
  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    walkthrough.reducedMotion = reduced;

    gsap.registerPlugin(ScrollTrigger);

    let lenis: Lenis | null = null;
    let tickerFn: ((time: number) => void) | null = null;

    if (!reduced) {
      lenis = new Lenis({ duration: 1.15, smoothWheel: true, touchMultiplier: 1.4 });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = (time: number) => lenis?.raf(time * 1000);
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    const proxy = { p: 0 };
    const tween = gsap.to(proxy, {
      p: 1,
      ease: 'none',
      onUpdate: () => setProgress(proxy.p),
      scrollTrigger: {
        trigger: el,
        start: 'top top',
        end: 'bottom bottom',
        scrub: reduced ? true : 0.85,
        onToggle: (self) => onActiveChange?.(self.isActive),
        onLeave: () => onActiveChange?.(false),
        onEnterBack: () => onActiveChange?.(true),
      },
    });

    scrollControls.scrollToProgress = (p: number) => {
      const st = tween.scrollTrigger;
      if (!st) return;
      const target = st.start + (st.end - st.start) * Math.min(1, Math.max(0, p));
      if (lenis) lenis.scrollTo(target, { duration: 1.9 });
      else window.scrollTo({ top: target, behavior: 'smooth' });
    };

    ScrollTrigger.refresh();

    return () => {
      scrollControls.scrollToProgress = () => {};
      tween.scrollTrigger?.kill();
      tween.kill();
      if (tickerFn) gsap.ticker.remove(tickerFn);
      lenis?.destroy();
    };
  }, [trackRef, onActiveChange]);
}
