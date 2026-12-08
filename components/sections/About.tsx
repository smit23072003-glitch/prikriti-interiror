import Reveal from '@/components/ui/Reveal';
import ParallaxFrame from '@/components/cinematic/ParallaxFrame';
import bedroom from '@/public/images/bedroom.webp';

const PROCESS = [
  { k: '01', t: 'Listen', d: 'A long first conversation about how you live, not about styles or moodboards.' },
  { k: '02', t: 'Draw', d: 'Plans, elevations and a full 3D walkthrough of your home before anything is ordered.' },
  { k: '03', t: 'Make', d: 'Joinery and furniture produced in our own workshop, to our own tolerances.' },
  { k: '04', t: 'Hand over', d: 'Site supervision through to styling day, snag list closed before you move in.' },
];

export default function About() {
  return (
    <section id="about" className="relative overflow-hidden bg-ivory px-6 py-28 text-charcoal sm:px-10 sm:py-40">
      <div className="mx-auto grid max-w-[1500px] gap-16 lg:grid-cols-12 lg:gap-20">
        <Reveal className="lg:col-span-5">
          <ParallaxFrame
            src={bedroom}
            alt="A completed Atelier Nova bedroom"
            className="aspect-[4/5] w-full"
            sizes="(max-width: 1024px) 92vw, 38vw"
          >
            <div className="pointer-events-none absolute inset-7 border border-ivory/25" />
            <div className="pointer-events-none absolute bottom-0 left-0 right-0 bg-[linear-gradient(0deg,rgba(20,19,17,0.85),transparent)] p-8">
              <p className="font-display text-xl text-ivory">Studio, Bandra West</p>
              <p className="mt-2 text-[10px] uppercase tracking-luxe text-ivory/55">Design + workshop under one roof</p>
            </div>
          </ParallaxFrame>
        </Reveal>

        <div className="lg:col-span-7 lg:pt-6">
          <Reveal>
            <p className="text-[10px] uppercase tracking-luxe text-clay">About our studio</p>
            <h2 className="mt-7 font-display text-[2.4rem] leading-[1.04] sm:text-[3.6rem]">
              A small studio,
              <br />
              deliberately.
            </h2>
          </Reveal>

          <Reveal delay={0.1}>
            <p className="mt-10 text-[15px] leading-[1.9] text-graphite/80">
              Atelier Nova was founded in 2008 by a pair of architects who wanted to stay close to the making. We take
              on a limited number of homes each year so that the people who draw your project are the same people who
              stand on your site.
            </p>
            <p className="mt-6 text-[15px] leading-[1.9] text-graphite/80">
              Our work sits between architecture and furniture — we design the shell and the pieces inside it, which is
              why our rooms tend to feel resolved rather than assembled. Everything is detailed for real life: finishes
              that age well, storage where it is actually needed, light you can live under at any hour.
            </p>
          </Reveal>

          <Reveal className="mt-14 grid gap-px bg-charcoal/10 sm:grid-cols-2" stagger={0.08}>
            {PROCESS.map((p) => (
              <div key={p.k} className="bg-ivory p-7">
                <p className="font-display text-sm text-clay">{p.k}</p>
                <h3 className="mt-4 font-display text-xl">{p.t}</h3>
                <p className="mt-3 text-[13px] leading-[1.8] text-graphite/70">{p.d}</p>
              </div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
