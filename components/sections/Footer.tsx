export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="bg-charcoal px-6 py-16 text-ivory sm:px-10">
      <div className="mx-auto flex max-w-[1500px] flex-col gap-12 border-t border-ivory/10 pt-14 lg:flex-row lg:items-start lg:justify-between">
        <div>
          <div className="flex items-center gap-3">
            <span className="block h-6 w-6 rotate-45 border border-ivory/50" />
            <span className="font-display text-base tracking-[0.18em]">ATELIER NOVA</span>
          </div>
          <p className="mt-5 max-w-xs text-[13px] leading-relaxed text-ivory/55">
            Interior architecture and furniture, designed and made in Mumbai since 2008.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-x-14 gap-y-8 sm:grid-cols-3">
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-ivory/40">Studio</p>
            <ul className="mt-4 space-y-2 text-[13px] text-ivory/70">
              <li>
                <a className="transition-colors hover:text-gold" href="#about">
                  About
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-gold" href="#expertise">
                  Expertise
                </a>
              </li>
              <li>
                <a className="transition-colors hover:text-gold" href="#projects">
                  Projects
                </a>
              </li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-ivory/40">Spaces</p>
            <ul className="mt-4 space-y-2 text-[13px] text-ivory/70">
              <li>Living rooms</li>
              <li>Bedrooms</li>
              <li>Kitchens</li>
              <li>Balconies</li>
            </ul>
          </div>
          <div>
            <p className="text-[10px] uppercase tracking-luxe text-ivory/40">Reach us</p>
            <ul className="mt-4 space-y-2 text-[13px] text-ivory/70">
              <li>hello@ateliernova.studio</li>
              <li>+91 22 4000 1180</li>
              <li>Bandra West, Mumbai</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-14 flex max-w-[1500px] flex-col gap-3 border-t border-ivory/10 pt-8 text-[11px] text-ivory/40 sm:flex-row sm:items-center sm:justify-between">
        <p>© {year} Atelier Nova Design Studio. All rights reserved.</p>
        <p>Built as a real-time 3D walkthrough — no photographs, every room is geometry.</p>
      </div>
    </footer>
  );
}
