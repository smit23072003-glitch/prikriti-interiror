import Reveal from '@/components/ui/Reveal';

const STATS = [
  { k: '140+', v: 'Homes delivered' },
  { k: '18', v: 'Years in practice' },
  { k: '9', v: 'Design awards' },
  { k: '100%', v: 'In-house execution' },
];

export default function Philosophy() {
  return (
    <section id="philosophy" className="relative bg-ivory px-6 py-28 text-charcoal sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal>
          <p className="text-[10px] uppercase tracking-luxe text-clay">Our design philosophy</p>
        </Reveal>

        <div className="mt-10 grid gap-14 lg:grid-cols-12 lg:gap-20">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-[2.6rem] leading-[1.02] sm:text-[4.4rem]">
              Spaces That Feel
              <br />
              Like Home.
            </h2>
          </Reveal>

          <Reveal className="lg:col-span-5 lg:pt-6" delay={0.12}>
            <p className="text-[15px] leading-[1.9] text-graphite/80">
              We design interiors that are quiet, considered and built to last. Every plan begins with how a family
              actually moves through a day — where the light falls at seven in the morning, where a conversation
              naturally gathers, where a door should never have been.
            </p>
            <p className="mt-6 text-[15px] leading-[1.9] text-graphite/80">
              From that, we draw proportion, material and light: honest stone, warm timber, soft layered lighting and
              detailing restrained enough to still feel right in twenty years. Elegant, functional, timeless — and
              unmistakably yours.
            </p>
          </Reveal>
        </div>

        <Reveal className="mt-24 grid grid-cols-2 gap-x-8 gap-y-12 border-t border-charcoal/10 pt-14 lg:grid-cols-4" stagger={0.1}>
          {STATS.map((s) => (
            <div key={s.k}>
              <p className="font-display text-4xl text-charcoal sm:text-5xl">{s.k}</p>
              <p className="mt-3 text-[10px] uppercase tracking-luxe text-smoke">{s.v}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
