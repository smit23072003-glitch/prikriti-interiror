'use client';

import Image, { type StaticImageData } from 'next/image';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

/**
 * A photograph in a fixed frame, with the image itself travelling slower than
 * the page. The frame tilts a few degrees toward the cursor. Both together
 * give a flat photograph a sense of depth without rendering anything in 3D.
 */
export default function ParallaxFrame({
  src,
  alt,
  className = '',
  sizes = '(max-width: 768px) 92vw, 34vw',
  tilt = true,
  amount = 14,
  priority = false,
  children,
}: {
  src: StaticImageData;
  alt: string;
  className?: string;
  sizes?: string;
  tilt?: boolean;
  /** how far the image drifts inside the frame, in percent of its height */
  amount?: number;
  priority?: boolean;
  children?: React.ReactNode;
}) {
  const frame = useRef<HTMLDivElement>(null);
  const img = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const f = frame.current;
    const i = img.current;
    if (!f || !i) return;
    gsap.registerPlugin(ScrollTrigger);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const tween = gsap.fromTo(
      i,
      { yPercent: -amount / 2 },
      {
        yPercent: amount / 2,
        ease: 'none',
        scrollTrigger: { trigger: f, start: 'top bottom', end: 'bottom top', scrub: 0.6 },
      },
    );

    let cleanupTilt: (() => void) | undefined;
    if (tilt && window.matchMedia('(pointer: fine)').matches) {
      const onMove = (e: PointerEvent) => {
        const r = f.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        f.style.transform = `perspective(1100px) rotateY(${x * 7}deg) rotateX(${-y * 7}deg) translateZ(14px)`;
      };
      const onLeave = () => {
        f.style.transform = 'perspective(1100px) rotateY(0deg) rotateX(0deg) translateZ(0px)';
      };
      f.addEventListener('pointermove', onMove);
      f.addEventListener('pointerleave', onLeave);
      cleanupTilt = () => {
        f.removeEventListener('pointermove', onMove);
        f.removeEventListener('pointerleave', onLeave);
      };
    }

    return () => {
      tween.scrollTrigger?.kill();
      tween.kill();
      cleanupTilt?.();
    };
  }, [amount, tilt]);

  return (
    <div ref={frame} className={`tilt relative overflow-hidden bg-charcoal ${className}`}>
      <div ref={img} className="absolute inset-x-0 -top-[10%] h-[120%] will-change-transform">
        <Image src={src} alt={alt} fill sizes={sizes} placeholder="blur" priority={priority} className="object-cover" />
      </div>
      {children}
    </div>
  );
}
