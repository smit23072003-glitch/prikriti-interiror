import Reveal from '@/components/ui/Reveal';

const SERVICES = [
  {
    n: '01',
    title: 'Residential Interiors',
    body:
      'Whole-home design from first plan to final styling — layouts, joinery, finishes, lighting and furniture, delivered turnkey by our own site team.',
    points: ['Space planning', 'Turnkey execution', 'Bespoke joinery'],
  },
  {
    n: '02',
    title: 'Luxury Living Spaces',
    body:
      'Living and entertaining rooms built around sightlines and light: layered ceilings, stone and timber feature walls, and seating planned for real conversation.',
    points: ['False ceiling design', 'Feature walls', 'Layered lighting'],
  },
  {
    n: '03',
    title: 'Modular Kitchens',
    body:
      'Ergonomic, beautifully engineered kitchens — fluted lacquer fronts, stone worktops, integrated appliances and warm task lighting under every cabinet.',
    points: ['Modular systems', 'Stone worktops', 'Appliance integration'],
  },
  {
    n: '04',
    title: 'Outdoor & Balcony Design',
    body:
      'Balconies and terraces treated as rooms: weatherproof decking, green walls, lounge seating and lighting that makes the space usable after dark.',
    points: ['Decking & pergolas', 'Vertical gardens', 'Outdoor furniture'],
  },
];

export default function Expertise() {
  return (
    <section id="expertise" className="relative bg-bone px-6 py-28 text-charcoal sm:px-10 sm:py-40">
      <div className="mx-auto max-w-[1500px]">
        <Reveal className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-clay">Our expertise</p>
            <h2 className="mt-7 font-display text-[2.4rem] leading-[1.04] sm:text-[3.8rem]">What we do.</h2>
          </div>
          <p className="max-w-xs text-[13px] leading-relaxed text-graphite/70">
            Four practices, one studio. Most of our clients begin with a single room and stay for the whole house.
          </p>
        </Reveal>

        <Reveal className="mt-20 grid gap-px bg-charcoal/10 sm:grid-cols-2 lg:grid-cols-4" stagger={0.1}>
          {SERVICES.map((s) => (
            <article
              key={s.n}
              className="group relative flex flex-col bg-bone p-9 transition-colors duration-500 hover:bg-ivory sm:p-10"
            >
              <span className="font-display text-sm text-clay">{s.n}</span>
              <h3 className="mt-7 font-display text-2xl leading-snug">{s.title}</h3>
              <span className="mt-6 block h-px w-10 bg-charcoal/25 transition-all duration-500 group-hover:w-20 group-hover:bg-gold" />
              <p className="mt-6 text-[13.5px] leading-[1.85] text-graphite/75">{s.body}</p>
              <ul className="mt-8 space-y-2 border-t border-charcoal/10 pt-6">
                {s.points.map((p) => (
                  <li key={p} className="text-[11px] uppercase tracking-[0.18em] text-smoke">
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
