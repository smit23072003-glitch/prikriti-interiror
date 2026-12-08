'use client';

import { useEffect, useState } from 'react';
import Image, { type StaticImageData } from 'next/image';
import Reveal from '@/components/ui/Reveal';
import ParallaxFrame from '@/components/cinematic/ParallaxFrame';
import living from '@/public/images/living.webp';
import bedroom from '@/public/images/bedroom.webp';
import kitchen from '@/public/images/kitchen.webp';
import balcony from '@/public/images/balcony.webp';

type Project = {
  id: string;
  title: string;
  location: string;
  category: string;
  year: string;
  area: string;
  img: StaticImageData;
  accent: string;
  summary: string;
  scope: string[];
};

const PROJECTS: Project[] = [
  {
    id: 'solace',
    title: 'Solace Penthouse',
    location: 'Mumbai, India',
    category: 'Residential Interiors',
    year: '2025',
    area: '4,200 sq ft',
    img: living,
    accent: '#C9A227',
    summary:
      'A four-bedroom penthouse reorganised around a single twenty-metre sightline, from the entry hall to the sea-facing balcony. Travertine, smoked oak and a restrained brass line run the full length of the plan.',
    scope: ['Spatial planning', 'Bespoke joinery', 'Lighting design', 'Art curation'],
  },
  {
    id: 'ivory',
    title: 'Ivory House',
    location: 'Ahmedabad, India',
    category: 'Luxury Living Spaces',
    year: '2024',
    area: '6,800 sq ft',
    img: bedroom,
    accent: '#B99E7E',
    summary:
      'A family villa built around a double-height living volume. Fluted plaster, honed marble and a floating walnut stair keep the scale generous without ever feeling cold.',
    scope: ['Architecture liaison', 'Interior architecture', 'Furniture design', 'Styling'],
  },
  {
    id: 'ember',
    title: 'Ember Kitchen Suite',
    location: 'Dubai, UAE',
    category: 'Modular Kitchens',
    year: '2025',
    area: '920 sq ft',
    img: kitchen,
    accent: '#C9A227',
    summary:
      'An ivory and brushed-gold modular kitchen with a five-metre island that doubles as the dining table. Integrated appliances, warm under-cabinet light and lacquered fluted fronts throughout.',
    scope: ['Modular design', 'Appliance integration', 'Stone selection', 'Install supervision'],
  },
  {
    id: 'verdant',
    title: 'Verdant Terrace',
    location: 'Bengaluru, India',
    category: 'Outdoor & Balcony Design',
    year: '2024',
    area: '640 sq ft',
    img: balcony,
    accent: '#5E8C4A',
    summary:
      'A narrow city balcony turned into an outdoor room: a living green wall, teak decking, a curved canopy daybed and lighting warm enough to use every evening of the year.',
    scope: ['Deck detailing', 'Green wall system', 'Outdoor furniture', 'Exterior lighting'],
  },
  {
    id: 'quiet',
    title: 'The Quiet Floor',
    location: 'Pune, India',
    category: 'Private Retreats',
    year: '2023',
    area: '2,100 sq ft',
    img: bedroom,
    accent: '#8792A6',
    summary:
      'A master floor conceived as one continuous retreat — bedroom, dressing and bath divided only by charcoal panelling and sheer linen, with layered light on four separate circuits.',
    scope: ['Panelling design', 'Wardrobe systems', 'Soft furnishing', 'Lighting circuits'],
  },
  {
    id: 'meridian',
    title: 'Meridian Residence',
    location: 'Goa, India',
    category: 'Residential Interiors',
    year: '2025',
    area: '5,400 sq ft',
    img: living,
    accent: '#7E9490',
    summary:
      'A coastal home detailed for salt air: solid teak, lime plaster, woven cane and furniture that can live half-outdoors. Designed around the monsoon as much as the dry season.',
    scope: ['Material strategy', 'Custom furniture', 'Weathering details', 'Turnkey delivery'],
  },
];

function ProjectArt({ project }: { project: Project }) {
  return (
    <ParallaxFrame
      src={project.img}
      alt={`${project.title}, ${project.location}`}
      className="aspect-[4/5] w-full"
      sizes="(max-width: 640px) 92vw, (max-width: 1024px) 46vw, 30vw"
      amount={10}
    >
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(20,19,17,0)_40%,rgba(20,19,17,0.74)_100%)]" />
      <div className="pointer-events-none absolute inset-x-8 bottom-24 top-10 border border-ivory/20" />
      <div className="pointer-events-none absolute bottom-24 left-8 right-8 h-px bg-ivory/25" />
      <div
        className="pointer-events-none absolute left-8 top-10 h-16 w-16 border-l-2 border-t-2"
        style={{ borderColor: project.accent }}
      />
    </ParallaxFrame>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <section id="projects" className="relative bg-charcoal px-6 py-28 text-ivory sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="flex flex-col gap-8 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-gold/90">Featured projects</p>
            <h2 className="mt-7 font-display text-[2.4rem] leading-[1.04] sm:text-[3.8rem]">
              Selected work,
              <br />
              room by room.
            </h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-ivory/60">
            Six recent commissions across homes, kitchens and terraces — each delivered end to end by our own studio
            and site teams.
          </p>
        </Reveal>

        <Reveal className="mt-20 grid gap-x-8 gap-y-16 sm:grid-cols-2 lg:grid-cols-3" stagger={0.09}>
          {PROJECTS.map((p) => (
            <article key={p.id} className="group">
              <button type="button" onClick={() => setOpen(p)} className="block w-full text-left">
                <ProjectArt project={p} />
                <div className="mt-6 flex items-start justify-between gap-6">
                  <div>
                    <h3 className="font-display text-2xl leading-snug">{p.title}</h3>
                    <p className="mt-2 text-[10px] uppercase tracking-luxe text-ivory/45">
                      {p.location} · {p.year}
                    </p>
                  </div>
                  <span className="mt-1 shrink-0 text-[10px] uppercase tracking-luxe text-gold/80">{p.category}</span>
                </div>
                <span className="mt-6 inline-flex items-center gap-3 text-[10px] uppercase tracking-luxe text-ivory/70 transition-colors group-hover:text-gold">
                  View Project
                  <span className="block h-px w-8 bg-current transition-all duration-500 group-hover:w-14" />
                </span>
              </button>
            </article>
          ))}
        </Reveal>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={open.title}
          className="fixed inset-0 z-[70] flex items-end justify-center bg-charcoal/80 p-0 backdrop-blur-sm sm:items-center sm:p-8"
          onClick={() => setOpen(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto bg-ivory text-charcoal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setOpen(null)}
              aria-label="Close project"
              className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center border border-charcoal/20 text-lg leading-none transition-colors hover:border-charcoal"
            >
              ×
            </button>
            <div className="grid sm:grid-cols-2">
              <div className="relative min-h-[260px]">
                <Image
                  src={open.img}
                  alt={`${open.title}, ${open.location}`}
                  fill
                  sizes="(max-width: 640px) 100vw, 50vw"
                  placeholder="blur"
                  className="object-cover"
                />
                <div className="absolute inset-8 border border-ivory/30" />
              </div>
              <div className="px-7 py-10 sm:px-10 sm:py-14">
                <p className="text-[10px] uppercase tracking-luxe text-clay">{open.category}</p>
                <h3 className="mt-5 font-display text-3xl leading-tight sm:text-4xl">{open.title}</h3>
                <p className="mt-3 text-[10px] uppercase tracking-luxe text-smoke">
                  {open.location} · {open.area} · {open.year}
                </p>
                <p className="mt-7 text-[14px] leading-[1.85] text-graphite/85">{open.summary}</p>
                <p className="mt-9 text-[10px] uppercase tracking-luxe text-smoke">Scope</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {open.scope.map((s) => (
                    <li key={s} className="border border-charcoal/15 px-3 py-2 text-[11px] text-graphite/80">
                      {s}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  onClick={() => setOpen(null)}
                  className="mt-10 inline-block border border-charcoal px-7 py-4 text-[10px] uppercase tracking-luxe transition-colors hover:bg-charcoal hover:text-ivory"
                >
                  Discuss a project like this
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
