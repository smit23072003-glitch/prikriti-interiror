'use client';

import { useEffect, useState } from 'react';

const LINKS = [
  { label: 'Home', href: '#top' },
  { label: 'Projects', href: '#projects' },
  { label: 'Our Spaces', href: '#walkthrough' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export default function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const go = (href: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    const el = href === '#top' ? document.body : document.querySelector(href);
    el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        solid ? 'bg-charcoal/55 backdrop-blur-md' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-[1500px] items-center justify-between px-6 py-5 sm:px-10">
        <a href="#top" onClick={go('#top')} className="group flex items-center gap-3">
          <span className="block h-7 w-7 rotate-45 border border-ivory/60 transition-transform duration-500 group-hover:rotate-[135deg]" />
          <span className="leading-tight">
            <span className="block font-display text-base tracking-[0.18em] text-ivory">ATELIER NOVA</span>
            <span className="block text-[9px] uppercase tracking-luxe text-ivory/50">Interior Design Studio</span>
          </span>
        </a>

        <ul className="hidden items-center gap-9 lg:flex">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={go(l.href)}
                className="group relative text-[11px] uppercase tracking-luxe text-ivory/75 transition-colors hover:text-ivory"
              >
                {l.label}
                <span className="absolute -bottom-1.5 left-0 h-px w-0 bg-gold transition-all duration-500 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-4">
          <a
            href="#contact"
            onClick={go('#contact')}
            className="hidden border border-ivory/35 px-6 py-3 text-[10px] uppercase tracking-luxe text-ivory transition-all duration-500 hover:border-gold hover:bg-gold/15 sm:block"
          >
            Start Your Project
          </a>
          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 flex-col items-center justify-center gap-1.5 lg:hidden"
          >
            <span
              className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? 'translate-y-[3.5px] rotate-45' : ''}`}
            />
            <span
              className={`h-px w-6 bg-ivory transition-transform duration-300 ${open ? '-translate-y-[3.5px] -rotate-45' : ''}`}
            />
          </button>
        </div>
      </nav>

      <div
        className={`overflow-hidden border-t border-ivory/10 bg-charcoal/90 backdrop-blur-md transition-[max-height] duration-500 lg:hidden ${
          open ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-5">
          {LINKS.map((l) => (
            <li key={l.label}>
              <a
                href={l.href}
                onClick={go(l.href)}
                className="block py-3 text-xs uppercase tracking-luxe text-ivory/80"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={go('#contact')}
              className="mt-3 block border border-gold/60 px-5 py-3 text-center text-[10px] uppercase tracking-luxe text-gold"
            >
              Start Your Project
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
