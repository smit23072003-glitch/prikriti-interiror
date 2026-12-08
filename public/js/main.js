/* =========================================================================
   Prakriti Interior — premium interior design studio
   Static site. No build step. GSAP + ScrollTrigger + Lenis.
   ========================================================================= */

/* -------------------------------------------------------------------------
   1. CONFIGURATION — edit everything below to rebrand the site
   ------------------------------------------------------------------------- */

const SITE = {
  name: "Prakriti Interior",
  tagline: "Spaces worth coming home to",
  location: "Himmatnagar, Gujarat",
  phone: "+91 98765 43210",
  email: "studio@prakritiinterior.com",
  whatsapp: "919876543210",            // digits only, with country code
  instagram: "https://instagram.com/",
  address: "Unit 04, Motipura Circle, Himmatnagar, Gujarat 383001"
};

/* Set this to your form handler (Formspree, Basin, your own API …).
   While it is null the form validates but refuses to claim it was sent. */
const FORM_ENDPOINT = null;

/* Bump this whenever scripts/process.sh regenerates the hero videos.

   The media is served with a one-year immutable cache, which is right for
   files this large — but it also means a browser that has already taken a
   copy will never ask for it again. Without a new token in the URL, anyone
   who loaded a previous build keeps that build, broken or not, for a year.
   Changing this string changes the URL, so everyone picks up the new cut
   at once and the long cache stays safe to keep. */
const MEDIA_VERSION = "60fps-portrait-lean";
const versioned = url => url + (url.includes("?") ? "&" : "?") + "v=" + MEDIA_VERSION;

/* How the hero moves. Raise the band heights to make the walkthrough slower
   (more scrolling per room); raise the durations to make the room changes
   more languid; lower `lerp` to make the video glide further behind the
   scroll instead of tracking it tightly.

   `maxRate` and `slack` are the governor. The footage is never allowed to run
   faster than `maxRate` × real time, in either direction, so every clip plays
   from its first frame to its last and back again — a flick of the wheel
   cannot skip past a room. `slack` is how far ahead of the footage the scroll
   is allowed to get before it is held back; that small window is what keeps
   the page feeling scrolled rather than hijacked. */
const HERO_MOTION = {
  bandVH: 0.55,        // viewport heights of scroll per room, desktop
  bandVHMobile: 0.38,  // …and on screens under 900px, where a swipe is shorter
  lerp: 0.32,          // 0–1. lower = smoother and lazier, higher = snappier
  maxRate: 7.0,        // hard ceiling on playback speed, × real time
  slack: 0.55,         // seconds of footage the scroll may run ahead
  outDuration: 0.80,   // seconds, outgoing room falling back
  inDuration: 0.95,    // seconds, incoming room resolving
  titleStagger: 0.045, // seconds between letters
  accentDuration: 1.1  // seconds for the accent colour to cross-fade
};

const PROJECTS = [
  {
    id: "living-room",
    number: "01",
    title: "The Living Room",
    category: "Living Spaces",
    description: "An expression of elegance, balance and timeless architecture.",
    video: "media/hero/living-room.mp4",
    mobileVideo: "media/hero/living-room-m.mp4",
    poster: "media/posters/living-room.jpg",
    mobilePoster: "media/posters/living-room-m.jpg",
    thumb: "media/portfolio/living-room.webp",
    accent: "#A87954"
  },
  {
    id: "kitchen",
    number: "02",
    title: "The Kitchen",
    category: "Kitchen & Dining",
    description: "Where everyday rituals meet exceptional craftsmanship.",
    video: "media/hero/kitchen.mp4",
    mobileVideo: "media/hero/kitchen-m.mp4",
    poster: "media/posters/kitchen.jpg",
    mobilePoster: "media/posters/kitchen-m.jpg",
    thumb: "media/portfolio/kitchen.webp",
    accent: "#C9AA78"
  },
  {
    id: "bedroom",
    number: "03",
    title: "The Bedroom",
    category: "Private Spaces",
    description: "Designed for comfort. Refined for the senses.",
    video: "media/hero/bedroom.mp4",
    mobileVideo: "media/hero/bedroom-m.mp4",
    poster: "media/posters/bedroom.jpg",
    mobilePoster: "media/posters/bedroom-m.jpg",
    thumb: "media/portfolio/bedroom.webp",
    accent: "#D8C6A8"
  },
  {
    id: "balcony",
    number: "04",
    title: "The Balcony",
    category: "Outdoor Living",
    description: "An open-air sanctuary. Natural textures, quiet luxury and thoughtful outdoor living.",
    video: "media/hero/balcony.mp4",
    mobileVideo: "media/hero/balcony-m.mp4",
    poster: "media/posters/balcony.jpg",
    mobilePoster: "media/posters/balcony-m.jpg",
    thumb: "media/portfolio/balcony.webp",
    accent: "#697B61"
  }
];

const PROCESS_STEPS = [
  { n: "01", t: "Discover", d: "Understanding the client's lifestyle, requirements, aspirations and budget.", art: "plan" },
  { n: "02", t: "Concept",  d: "Developing the design direction, layout, materials and visual identity.",     art: "sketch" },
  { n: "03", t: "Design",   d: "Creating detailed interior plans, lighting concepts, finishes and specifications.", art: "elevation" },
  { n: "04", t: "Execute",  d: "Coordinating craftsmanship, materials, site work and installation.",          art: "frame" },
  { n: "05", t: "Reveal",   d: "Presenting a finished space where every detail has its place.",               art: "arch" }
];

const MATERIALS = [
  { n: "01", t: "Natural Marble",         d: "Book-matched slabs, honed rather than polished, detailed to keep the veining continuous.", swatch: "linear-gradient(135deg,#FCFAF5,#EAE4D9 48%,#CDC5B6)" },
  { n: "02", t: "Warm Wood",              d: "Solid and veneered oak, walnut and teak, finished with penetrating oil so the grain stays open.", swatch: "linear-gradient(135deg,#D9B183,#B07F4A 50%,#855B2F)" },
  { n: "03", t: "Premium Fabrics",        d: "Wool, linen and bouclé chosen for how they wear, not only for how they photograph.", swatch: "linear-gradient(135deg,#F2E9D8,#DCCBAC 52%,#BCA885)" },
  { n: "04", t: "Architectural Lighting", d: "Layered circuits — cove, task, accent and decorative — specified at the plan stage.", swatch: "linear-gradient(135deg,#FFF8E8,#F2DCAC 46%,#C9A24F)" },
  { n: "05", t: "Metal Finishes",         d: "Brushed brass, blackened steel and antique bronze, used as punctuation rather than decoration.", swatch: "linear-gradient(135deg,#EFE0BC,#CFAF78 52%,#9A7B46)" },
  { n: "06", t: "Natural Stone",          d: "Limestone, travertine and granite for floors and thresholds that improve with age.", swatch: "linear-gradient(135deg,#EDE8DF,#CFC8BA 50%,#A39B8C)" }
];

const SERVICES = [
  { n: "01", t: "Residential Interiors",           d: "Full interior architecture for apartments, villas and family homes." },
  { n: "02", t: "Luxury Home Design",              d: "High-specification residences where every element is drawn and made to measure." },
  { n: "03", t: "Modular Kitchen Design",          d: "Cabinetry, appliance integration, stone selection and installation supervision." },
  { n: "04", t: "Bedroom & Living Spaces",         d: "Panelling, wardrobe systems, soft furnishing and layered lighting circuits." },
  { n: "05", t: "Commercial Interiors",            d: "Offices, hospitality and retail spaces designed around how people move." },
  { n: "06", t: "Space Planning & Consultation",   d: "Layout studies, feasibility and specification advice as a standalone service." },
  { n: "07", t: "Lighting & Ceiling Design",       d: "Cove detailing, circuit planning and fixture specification from first drawings." },
  { n: "08", t: "Turnkey Interior Solutions",      d: "Design through to handover, with our own site teams and snag list closed before you move in." }
];

/* DEMO CONTENT — replace with real, permissioned testimonials before publishing.
   These are written placeholders, not real client reviews. */
const TESTIMONIALS = [
  { q: "They listened for a long time before they drew anything. The plan that came back solved problems we had stopped noticing.", name: "Client name", role: "Project type, Himmatnagar" },
  { q: "The detailing is what sets it apart. Every junction, every shadow gap, every switch position was decided on purpose.", name: "Client name", role: "Project type, Himmatnagar" },
  { q: "Site ran to the drawings. When something had to change, we heard about it from the studio first, not from the contractor.", name: "Client name", role: "Project type, Himmatnagar" },
  { q: "Two years in it still looks considered rather than decorated. That was exactly the brief.", name: "Client name", role: "Project type, Himmatnagar" }
];

const MARQUEE_ROWS = [
  ["Thoughtful design", "Timeless spaces", "Modern architecture"],
  ["Designed to live", "Created to last", "Details matter"]
];

/* -------------------------------------------------------------------------
   2. ENVIRONMENT
   ------------------------------------------------------------------------- */

const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch = window.matchMedia("(hover: none)").matches;
const mqMobile = window.matchMedia("(max-width: 899px)");

const $  = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));
const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);

document.documentElement.classList.add("js");

/* a pinned hero and restored scroll position do not mix — always start at the top */
if ("scrollRestoration" in history) history.scrollRestoration = "manual";

let lenis = null;
let heroCtl = null;

/* Set by the hero. Any deliberate jump — a nav link, a menu item, a room
   tick, the scroll cue — calls this first, because the hero's scroll
   governor would otherwise drag the visitor straight back. Without it every
   link on the page is dead for as long as the hero is pinned. */
let heroRelease = () => {};

/* True while the hero is pinned. The bar reads this: inside the hero the
   scroll is being actively corrected by the governor many times a second, so
   anything that reacts to scroll *direction* would flap. */
let heroPinned = false;
const teardown = [];

/* -------------------------------------------------------------------------
   3. SITE DATA BINDING
   ------------------------------------------------------------------------- */

function bindSite() {
  const waLink = "https://wa.me/" + String(SITE.whatsapp).replace(/\D/g, "");
  const telLink = "tel:" + String(SITE.phone).replace(/[^\d+]/g, "");
  const mailLink = "mailto:" + SITE.email;

  $$("[data-site]").forEach(el => {
    switch (el.dataset.site) {
      case "name":        el.textContent = SITE.name; break;
      case "location":    el.textContent = SITE.location; break;
      case "phone":       el.textContent = SITE.phone; break;
      case "email":       el.textContent = SITE.email; break;
      case "address":     el.textContent = SITE.address; break;
      case "phone-link":  el.setAttribute("href", telLink); break;
      case "email-link":  el.setAttribute("href", mailLink); break;
      case "whatsapp-link": el.setAttribute("href", waLink); break;
      case "instagram":   el.setAttribute("href", SITE.instagram); break;
    }
  });

  document.title = SITE.name + " — Interior Design & Architecture Studio";
  const y = $("#year");
  if (y) y.textContent = new Date().getFullYear();
}

/* -------------------------------------------------------------------------
   4. TEMPLATES
   ------------------------------------------------------------------------- */

const ART = {
  plan:      '<svg viewBox="0 0 160 70"><rect x="2" y="6" width="94" height="58"/><rect x="96" y="6" width="62" height="34"/><line x1="40" y1="6" x2="40" y2="64"/><line x1="2" y1="40" x2="40" y2="40"/><circle cx="68" cy="34" r="11"/></svg>',
  sketch:    '<svg viewBox="0 0 160 70"><path d="M4 64 L40 14 L76 64"/><path d="M60 64 L96 22 L132 64"/><line x1="2" y1="64" x2="158" y2="64"/><circle cx="118" cy="16" r="7"/></svg>',
  elevation: '<svg viewBox="0 0 160 70"><rect x="4" y="18" width="40" height="46"/><rect x="52" y="4" width="46" height="60"/><rect x="106" y="26" width="50" height="38"/><line x1="52" y1="30" x2="98" y2="30"/><line x1="106" y1="46" x2="156" y2="46"/></svg>',
  frame:     '<svg viewBox="0 0 160 70"><rect x="8" y="8" width="144" height="54"/><line x1="8" y1="8" x2="152" y2="62"/><line x1="152" y1="8" x2="8" y2="62"/><rect x="62" y="26" width="36" height="18"/></svg>',
  arch:      '<svg viewBox="0 0 160 70"><path d="M20 64 L20 34 A28 28 0 0 1 76 34 L76 64"/><path d="M92 64 L92 24 L148 24 L148 64"/><line x1="2" y1="64" x2="158" y2="64"/></svg>'
};

function buildMarquee() {
  MARQUEE_ROWS.forEach((words, i) => {
    const row = $("#mq" + (i + 1));
    if (!row) return;
    const chunk = words.map(w => `<span>${w} <em>&#10022;</em></span>`).join("");
    row.innerHTML = chunk.repeat(4);
  });
}

function buildHeroNav() {
  const ul = $("#heroNav");
  if (!ul) return;
  ul.innerHTML = PROJECTS.map((p, i) => `
    <li><button type="button" data-go="${i}" aria-current="${i === 0}"
            aria-label="${p.title}" title="${p.title}">
      <i></i>
    </button></li>`).join("");
}

function buildProcess() {
  const track = $("#processTrack");
  if (!track) return;
  track.innerHTML = PROCESS_STEPS.map(s => `
    <article class="p-card">
      <p class="p-card__num">${s.n}</p>
      <h3 class="p-card__title">${s.t}</h3>
      <p class="p-card__desc">${s.d}</p>
      <div class="p-card__art" aria-hidden="true">${ART[s.art] || ""}</div>
    </article>`).join("");
}

function buildSpaces() {
  const grid = $("#spacesGrid");
  if (!grid) return;
  grid.innerHTML = PROJECTS.map(p => `
    <article class="s-card" data-id="${p.id}" data-cursor="DISCOVER">
      <div class="s-card__media">
        <img src="${p.thumb}" alt="${p.title} — ${p.category}" loading="lazy" decoding="async" width="960" height="423">
        <video muted playsinline loop preload="none"
               data-src="${p.video}" data-src-mobile="${p.mobileVideo}"
               poster="${p.poster}" aria-hidden="true"></video>
        <div class="s-card__shade"></div>
        <span class="s-card__corner" style="border-color:${p.accent}"></span>
        <div class="s-card__meta">
          <div>
            <p class="mono" style="color:${p.accent}">${p.category}</p>
            <h3 class="s-card__name">${p.title}</h3>
            <p class="s-card__desc">${p.description}</p>
          </div>
          <span class="s-card__view">View<i></i></span>
        </div>
      </div>
    </article>`).join("");
}

function buildMaterials() {
  const list = $("#matList");
  if (!list) return;
  list.innerHTML = MATERIALS.map(m => `
    <li class="m-item" data-swatch="${m.swatch}">
      <span class="m-item__num">${m.n}</span>
      <div>
        <h3 class="m-item__name">${m.t}</h3>
        <p class="m-item__desc">${m.d}</p>
      </div>
    </li>`).join("");
}

function buildServices() {
  const list = $("#servicesList");
  if (!list) return;
  list.innerHTML = SERVICES.map(s => `
    <li class="srv">
      <span class="srv__fill" aria-hidden="true"></span>
      <div class="srv__inner">
        <span class="srv__num">${s.n}</span>
        <div>
          <h3 class="srv__name">${s.t}</h3>
          <p class="srv__desc">${s.d}</p>
        </div>
        <span class="srv__arrow" aria-hidden="true">&#8599;</span>
      </div>
    </li>`).join("");

  const fc = $("#footerServices");
  if (fc) {
    SERVICES.slice(0, 5).forEach(s => {
      const a = document.createElement("a");
      a.href = "#services";
      a.textContent = s.t;
      fc.appendChild(a);
    });
  }
}

function buildTestimonials() {
  const track = $("#quotesTrack");
  const dots = $("#quotesDots");
  if (!track || !dots) return;
  track.innerHTML = TESTIMONIALS.map(t => `
    <blockquote class="q-slide">
      <p>&ldquo;${t.q}&rdquo;</p>
      <footer><i></i><div><strong>${t.name}</strong><span class="mono">${t.role}</span></div></footer>
    </blockquote>`).join("");
  dots.innerHTML = TESTIMONIALS.map((_, i) =>
    `<li><button type="button" data-dot="${i}" aria-current="${i === 0}" aria-label="Testimonial ${i + 1}"></button></li>`
  ).join("");
}

function buildFooterMark() {
  const el = $("#footerMark");
  if (!el) return;
  el.innerHTML = SITE.name.split("").map(ch =>
    `<span>${ch === " " ? "&nbsp;" : ch}</span>`
  ).join("");

  // size the wordmark so it always fits the shell, whatever the studio is called
  const fit = () => {
    const chars = Math.max(SITE.name.length, 4);
    const shell = el.parentElement.clientWidth || window.innerWidth;
    // Cormorant caps average ~0.62em wide; leave a little breathing room
    el.style.fontSize = Math.min(shell / (chars * 0.70), 250) + "px";
  };
  fit();
  window.addEventListener("resize", fit);
  teardown.push(() => window.removeEventListener("resize", fit));
}

/* split "A<br>B" headings into animatable line spans */
function splitMaskedHeadings() {
  $$(".reveal-mask").forEach(h => {
    const lines = h.innerHTML.split(/<br\s*\/?>/i);
    h.innerHTML = lines.map(l => `<span>${l}</span>`).join("");
  });
}

/* wrap each word of the about paragraph so it can illuminate */
function splitIlluminate() {
  const el = $("#aboutPara");
  if (!el) return;
  el.innerHTML = el.textContent.trim().split(/\s+/)
    .map(w => `<b>${w}</b>`).join(" ");
}

/* -------------------------------------------------------------------------
   5. LOADER
   ------------------------------------------------------------------------- */

const loader = {
  el: $("#loader"),
  countEl: $("#loaderCount"),
  barEl: $("#loaderBar"),
  msgEl: $("#loaderMsg"),
  value: 0,
  ceiling: 92,
  done: false,
  timer: null,

  messages: ["Preparing the space", "Crafting the details", "Revealing the vision"],

  start() {
    document.body.classList.add("is-loading");
    let msgIndex = 0;
    this.timer = setInterval(() => {
      if (this.done) return;
      const step = this.value < 60 ? 2.4 : this.value < 85 ? 1.1 : 0.4;
      this.set(Math.min(this.ceiling, this.value + step * (0.6 + Math.random())));
      const next = this.value < 38 ? 0 : this.value < 72 ? 1 : 2;
      if (next !== msgIndex) {
        msgIndex = next;
        this.msgEl.style.opacity = "0";
        setTimeout(() => {
          this.msgEl.textContent = this.messages[msgIndex];
          this.msgEl.style.opacity = "1";
        }, 260);
      }
    }, 90);

    // hard ceiling — never trap the visitor
    setTimeout(() => this.finish(), 4500);
  },

  set(v) {
    this.value = v;
    this.countEl.textContent = String(Math.round(v)).padStart(3, "0");
    this.barEl.style.width = v + "%";
  },

  finish() {
    if (this.done) return;
    this.done = true;
    clearInterval(this.timer);
    this.set(100);

    const reveal = () => {
      document.body.classList.remove("is-loading");
      this.el.setAttribute("aria-hidden", "true");
      if (window.ScrollTrigger) ScrollTrigger.refresh();
    };

    if (reduced || !window.gsap) {
      this.el.style.display = "none";
      reveal();
      return;
    }

    gsap.timeline({ onComplete: () => { this.el.style.display = "none"; reveal(); } })
      .to(".loader__inner", { opacity: 0, y: -14, duration: .45, ease: "power2.in" }, 0)
      .to(".loader__half--top",    { yPercent: -100, duration: 1.05, ease: "expo.inOut" }, .3)
      .to(".loader__half--bottom", { yPercent:  100, duration: 1.05, ease: "expo.inOut" }, .3)
      .add(() => { document.body.classList.remove("is-loading"); }, .4);
  }
};

/* -------------------------------------------------------------------------
   6. SMOOTH SCROLL
   ------------------------------------------------------------------------- */

function initLenis() {
  if (reduced || typeof Lenis === "undefined") return;

  lenis = new Lenis({ duration: 1.1, smoothWheel: true, touchMultiplier: 1.6 });
  window.lenis = lenis;   // handy handle for integrators and debugging
  lenis.on("scroll", ScrollTrigger.update);
  gsap.ticker.add(t => lenis.raf(t * 1000));
  gsap.ticker.lagSmoothing(0);
  teardown.push(() => lenis && lenis.destroy());
}

/* Named goTo, not scrollTo: a top-level `function scrollTo` in a classic
   script would overwrite window.scrollTo for the whole page. */
function goTo(target, opts = {}) {
  const duration = opts.duration ?? 1.2;
  heroRelease((duration + .35) * 1000);
  if (lenis) { lenis.scrollTo(target, { duration, ...opts }); return; }
  if (typeof target === "number") { window.scrollTo(0, target); return; }
  const el = typeof target === "string" ? $(target) : target;
  if (el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY);
}

function initAnchors() {
  $$('a[href^="#"]').forEach(a => {
    a.addEventListener("click", e => {
      const id = a.getAttribute("href");
      if (!id || id === "#") return;
      const el = $(id);
      if (!el) return;
      e.preventDefault();
      closeMenu();
      goTo(el);
    });
  });
}

/* -------------------------------------------------------------------------
   7. NAVIGATION
   ------------------------------------------------------------------------- */

function initNav() {
  const nav = $("#nav");
  const burger = $("#burger");
  const menu = $("#menu");
  /* The bar is fixed. It does not hide on scroll-down and reappear on
     scroll-up, because the hero's governor corrects the scroll position many
     times a second and any reaction to scroll *direction* flaps against it -
     which is what made the bar blink and smear over the footage.

     The only thing that changes is whether it carries a background, and that
     uses two thresholds far enough apart that a pixel of movement cannot
     toggle it. */
  const STUCK_ON = 72;
  const STUCK_OFF = 40;

  const onScroll = () => {
    const y = window.scrollY;
    const stuck = nav.classList.contains("is-stuck");
    if (!stuck && y > STUCK_ON) nav.classList.add("is-stuck");
    else if (stuck && y < STUCK_OFF) nav.classList.remove("is-stuck");
  };

  window.addEventListener("scroll", onScroll, { passive: true });
  teardown.push(() => window.removeEventListener("scroll", onScroll));

  burger.addEventListener("click", () => {
    menu.classList.contains("is-open") ? closeMenu() : openMenu();
  });

  document.addEventListener("keydown", e => {
    if (e.key === "Escape") closeMenu();
  });
}

function openMenu() {
  $("#menu").classList.add("is-open");
  $("#menu").setAttribute("aria-hidden", "false");
  $("#burger").setAttribute("aria-expanded", "true");
  $("#burger").setAttribute("aria-label", "Close menu");
  document.body.classList.add("menu-open");
  if (lenis) lenis.stop();
}

function closeMenu() {
  const menu = $("#menu");
  if (!menu.classList.contains("is-open")) return;
  menu.classList.remove("is-open");
  menu.setAttribute("aria-hidden", "true");
  $("#burger").setAttribute("aria-expanded", "false");
  $("#burger").setAttribute("aria-label", "Open menu");
  document.body.classList.remove("menu-open");
  if (lenis) lenis.start();
}

/* -------------------------------------------------------------------------
   8. HERO — four rooms, scroll-scrubbed video
   ------------------------------------------------------------------------- */

function createHero() {
  const stage = $("#heroStage");
  const media = $("#heroMedia");
  const frame = $("#heroFrame");
  if (!stage || !media) return null;

  const useMobile = mqMobile.matches;
  const layers = [];
  const objectURLs = [];

  /* ---- DOM ---- */
  PROJECTS.forEach((p, i) => {
    const layer = document.createElement("div");
    layer.className = "hero__layer" + (i === 0 ? " is-live" : "");
    layer.style.zIndex = String(10 + i);

    const img = document.createElement("img");
    /* A phone gets the portrait still, so the frame it sees before the video
       decodes is the frame the video will arrive in. If that file is missing
       the landscape one stands in — a room with no video AND no image is the
       one failure a visitor cannot read past. */
    img.src = (useMobile && p.mobilePoster) || p.poster;
    img.addEventListener("error", () => {
      if (!img.src.endsWith(p.poster)) img.src = p.poster;
    }, { once: true });
    img.alt = p.title + " — " + p.category;
    img.decoding = "async";
    if (i > 0) img.loading = "lazy";

    const video = document.createElement("video");
    video.muted = true;
    video.defaultMuted = true;
    video.playsInline = true;
    video.setAttribute("playsinline", "");
    video.setAttribute("webkit-playsinline", "");
    video.preload = "auto";
    video.setAttribute("aria-hidden", "true");

    layer.append(img, video);
    media.appendChild(layer);

    layers.push({ el: layer, img, video, project: p, ready: false, current: 0, duration: 10 });
  });

  /* initial visual state so there is never a flash */
  if (window.gsap) {
    layers.forEach((l, i) => {
      gsap.set(l.el, { opacity: i === 0 ? 1 : 0, scale: i === 0 ? 1 : 1.12 });
    });
  }

  /* ---- loading ---- */
  async function loadLayer(l) {
    const url = versioned(useMobile ? l.project.mobileVideo : l.project.video);
    try {
      const res = await fetch(url, { cache: "force-cache" });
      if (!res.ok) throw new Error(res.status + " " + res.statusText);
      const blob = await res.blob();
      const objURL = URL.createObjectURL(blob);
      objectURLs.push(objURL);
      l.video.src = objURL;

      await new Promise((resolve, reject) => {
        const ok = () => { cleanup(); resolve(); };
        const bad = () => { cleanup(); reject(new Error("decode failed: " + url)); };
        const cleanup = () => {
          l.video.removeEventListener("loadeddata", ok);
          l.video.removeEventListener("error", bad);
        };
        l.video.addEventListener("loadeddata", ok, { once: true });
        l.video.addEventListener("error", bad, { once: true });
        l.video.load();
      });

      // prime for iOS: a muted play/pause unlocks programmatic seeking
      try { await l.video.play(); l.video.pause(); } catch (_) { /* autoplay blocked — seeking still works */ }
      l.video.currentTime = 0;

      if (Number.isFinite(l.video.duration) && l.video.duration > 0) l.duration = l.video.duration;
      l.ready = true;
      l.el.classList.add("has-frame");   // fades the poster out, video is decoded
      return true;
    } catch (err) {
      console.warn("[hero] falling back to poster for", l.project.id, err.message);
      l.ready = false;                   // poster stays visible — no black frame
      return false;
    }
  }

  async function loadAll() {
    if (reduced) {
      // reduced motion: the posters are the hero. Download no video at all.
      loader.finish();
      return;
    }
    await loadLayer(layers[0]);          // first room gates the loader
    loader.finish();
    for (let i = 1; i < layers.length; i++) await loadLayer(layers[i]);
  }

  /* ---- scrubbing ---- */
  let index = 0;
  let accentTween = null;

  const seek = (l, time, force) => {
    if (!l.ready) return;
    const v = l.video;
    if (v.seeking && !force) return;
    if (force || Math.abs(v.currentTime - time) > 0.008) {
      try { v.currentTime = clamp(time, 0, l.duration - 0.02); } catch (_) {}
    }
  };

  function setAccent(hex) {
    const root = document.documentElement;
    const from = getComputedStyle(root).getPropertyValue("--accent").trim() || hex;
    if (reduced || !window.gsap) { root.style.setProperty("--accent", hex); return; }
    if (accentTween) accentTween.kill();
    const proxy = { t: 0 };
    accentTween = gsap.to(proxy, {
      t: 1, duration: HERO_MOTION.accentDuration, ease: "power2.inOut",
      onUpdate() { root.style.setProperty("--accent", gsap.utils.interpolate(from, hex, proxy.t)); }
    });
  }

  /* Nothing textual is drawn over the footage. All this does now is move the
     accent colour and the active tick mark. */
  function paintRoom(i) {
    setAccent(PROJECTS[i].accent);
    $$("#heroNav button").forEach((b, bi) =>
      b.setAttribute("aria-current", String(bi === i)));
  }

  function transition(to, from) {
    layers.forEach((l, i) => l.el.classList.toggle("is-live", i === to));
    paintRoom(to);

    if (reduced || !window.gsap) {
      layers.forEach((l, i) => gsap && gsap.set(l.el, { opacity: i === to ? 1 : 0 }));
      return;
    }

    const a = layers[from], b = layers[to];
    const back = to < from;

    gsap.killTweensOf(layers.map(l => l.el));

    // Any room that is neither leaving nor arriving (a jump of more than one
    // band, from the room navigation) is cleared instantly so it cannot flash.
    layers.forEach((l, i) => {
      if (i !== to && i !== from) gsap.set(l.el, { opacity: 0 });
    });

    // Scrolling forward, the room you leave falls away from you and the new one
    // arrives from beyond it. Scrolling back, that reverses exactly: the room
    // you leave pushes past the camera and the previous one rises back up.
    /* Scale and opacity only. Both are handled by the compositor without
       touching a pixel, so a room change costs the same whether the footage
       is 720p or 4K. A blur here looked marginally richer and cost more than
       everything else on the page put together. */
    const leaveTo    = back ? { scale: 1.16 } : { scale: 0.84 };
    const arriveFrom = back ? { scale: 0.86, xPercent: -2.2 }
                            : { scale: 1.14, xPercent: 2.2 };

    gsap.to(a.el, {
      ...leaveTo, opacity: 0,
      duration: HERO_MOTION.outDuration, ease: "power2.inOut", overwrite: "auto"
    });

    /* No opacity in the "from": the arriving room fades up from wherever it
       currently is. Forcing it to 0 made any re-entry snap to black first. */
    gsap.fromTo(b.el,
      { ...arriveFrom },
      { scale: 1, xPercent: 0, opacity: 1,
        duration: HERO_MOTION.inDuration, ease: "power3.out", overwrite: "auto" }
    );
  }

  /* ---- ScrollTrigger ----

     The trigger no longer drives the footage directly. It only reports where
     the scroll *wants* to be (`targetP`, 0–1 across all four bands). A second
     value, `shownP`, is where the footage actually is, and it is the one that
     picks the room and the frame. `shownP` only ever moves continuously and
     only ever at a bounded speed, which is what guarantees that every clip
     plays end to end, forwards and in reverse, however hard the wheel is
     spun. */
  const bandVH = () =>
    (mqMobile.matches ? HERO_MOTION.bandVHMobile : HERO_MOTION.bandVH);
  const N = PROJECTS.length;

  let targetP = 0;       // where the scroll says we are
  let shownP  = 0;       // where the footage is. Never jumps, never races.
  let jumping = false;   // true only while a deliberate jump is in flight
  let jumpTimer = 0;

  /* Stand the governor down for `ms`, so a link can actually go where it
     says it goes. While this is up the footage simply tracks the scroll. */
  heroRelease = (ms = 1600) => {
    jumping = true;
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(() => { jumping = false; }, ms);
  };

  const st = ScrollTrigger.create({
    trigger: "#hero",
    start: "top top",
    end: () => "+=" + (window.innerHeight * bandVH() * PROJECTS.length),
    pin: stage,
    pinSpacing: true,
    anticipatePin: 1,
    invalidateOnRefresh: true,
    onUpdate(self) { targetP = self.progress; },
    onToggle(self) { document.body.classList.toggle("hero-pinned", self.isActive); }
  });

  /* Total seconds of footage in the whole hero, used to convert between clip
     time and trigger progress. */
  const totalSeconds = () => layers.reduce((n, l) => n + l.duration, 0);

  const setScroll = y => {
    if (lenis) lenis.scrollTo(y, { immediate: true, force: true, lock: true });
    else window.scrollTo(0, y);
  };

  /* ---- interpolation loop ----

     One pass per animation frame: advance the footage toward the scroll at a
     capped rate, then, if the scroll has run further ahead (or further back)
     than `slack` allows, pull it back to the edge of that window. The second
     half is the part that refuses a fast scroll — it costs the visitor
     nothing at a normal scrolling speed, because the window is never
     reached. */
  /* GSAP hands the ticker the frame delta in milliseconds. It is clamped so a
     backgrounded tab cannot return and advance the footage in one leap. */
  const tick = (time, deltaMs) => {
    const dt = Math.min((deltaMs || 16.7) / 1000, 1 / 15);

    const secs = totalSeconds() || 1;

    if (jumping) {
      shownP = targetP;
    } else {
      const gap = targetP - shownP;
      if (Math.abs(gap) < 1e-6) {
        shownP = targetP;
      } else {
        const cap = (HERO_MOTION.maxRate * dt) / secs;   // progress per frame
        shownP = clamp(shownP + clamp(gap * HERO_MOTION.lerp, -cap, cap), 0, 1);
      }
    }

    /* which room, and how far into it.

       The room only changes once the footage is a little way PAST the
       boundary, not exactly on it. Park the scroll on a boundary and a
       finger's wobble would otherwise flip the room back and forth every
       frame, restarting the crossfade each time - a visible blink. Inside the
       margin the outgoing room simply holds its first or last frame. */
    const raw = clamp(shownP, 0, 0.999999) * N;
    const H = 0.02;
    let next = index;
    if (raw > index + 1 + H)      next = clamp(Math.floor(raw - H), 0, N - 1);
    else if (raw < index - H)     next = clamp(Math.floor(raw + H), 0, N - 1);
    const local = clamp(raw - next, 0, 1);

    if (next !== index) {
      const prev = index;
      index = next;
      transition(index, prev);
      // the arriving clip is placed on the right frame before it is revealed
      seek(layers[index], local * layers[index].duration, true);
    }

    const l = layers[index];
    if (l && l.ready) {
      l.current = local * l.duration;
      seek(l, l.current, false);
    }

    const bar = $("#heroProgress");
    if (bar) bar.style.height = (shownP * 100).toFixed(2) + "%";

    /* ---- the governor ---- */
    if (jumping || !st || st.end <= st.start) return;

    const span = st.end - st.start;
    const y = lenis ? lenis.scroll : window.scrollY;

    // Above the hero, or past it with every clip already played, there is
    // nothing to hold back.
    if (y < st.start - 2) return;
    if (shownP >= 1 - 1e-5 && y > st.end) return;

    const slackP = clamp(HERO_MOTION.slack / secs, 0, 0.5);
    const lo = st.start + span * clamp(shownP - slackP, 0, 1);
    const hi = st.start + span * clamp(shownP + slackP, 0, 1);

    if (y > hi + 0.5)      setScroll(hi);
    else if (y < lo - 0.5) setScroll(lo);
  };
  if (!reduced) gsap.ticker.add(tick);

  /* ---- room navigation ---- */
  /* A tick mark is a deliberate jump, so the governor stands aside for it —
     otherwise picking room four would mean sitting through rooms two and
     three at walking pace. */
  $$("#heroNav button").forEach(b => {
    b.addEventListener("click", () => {
      const i = Number(b.dataset.go);
      const span = st.end - st.start;
      const p = (i + 0.42) / PROJECTS.length;
      targetP = shownP = p;
      goTo(st.start + span * p, { duration: .9 });
    });
  });

  /* ---- frame reacts to the cursor (never the footage) ----

     This tilt is applied to the element that holds all four videos, so the
     loop that drives it has to stop the moment it has nothing to say. It runs
     only while the pointer is still catching up and only while the hero is on
     screen; the rest of the time there is no rAF at all. */
  let frameRaf = 0;
  let heroOnScreen = true;
  const pointer = { x: 0, y: 0, tx: 0, ty: 0 };

  const frameLoop = () => {
    frameRaf = 0;
    pointer.x += (pointer.tx - pointer.x) * .06;
    pointer.y += (pointer.ty - pointer.y) * .06;
    frame.style.transform =
      `perspective(1400px) rotateY(${(pointer.x * 1.6).toFixed(3)}deg) rotateX(${(pointer.y * -1.2).toFixed(3)}deg)`;

    const settled = Math.abs(pointer.tx - pointer.x) < 0.0008 &&
                    Math.abs(pointer.ty - pointer.y) < 0.0008;
    if (!settled && heroOnScreen) frameRaf = requestAnimationFrame(frameLoop);
  };

  const onMove = e => {
    pointer.tx = (e.clientX / window.innerWidth - .5) * 2;
    pointer.ty = (e.clientY / window.innerHeight - .5) * 2;
    if (!frameRaf && heroOnScreen) frameRaf = requestAnimationFrame(frameLoop);
  };

  const heroIO = new IntersectionObserver(([e]) => { heroOnScreen = e.isIntersecting; },
                                          { rootMargin: "10% 0px" });
  heroIO.observe(stage);

  if (!reduced && !isTouch) {
    window.addEventListener("pointermove", onMove, { passive: true });
  }

  paintRoom(0);
  loadAll();

  return {
    destroy() {
      st.kill();
      gsap.ticker.remove(tick);
      window.removeEventListener("pointermove", onMove);
      clearTimeout(jumpTimer);
      heroRelease = () => {};
      document.body.classList.remove("hero-pinned");
      heroIO.disconnect();
      cancelAnimationFrame(frameRaf);
      layers.forEach(l => { try { l.video.pause(); l.video.removeAttribute("src"); l.video.load(); } catch (_) {} });
      objectURLs.forEach(u => URL.revokeObjectURL(u));
      media.innerHTML = "";
    }
  };
}

/* -------------------------------------------------------------------------
   9. SECTION ANIMATIONS
   ------------------------------------------------------------------------- */

function initReveals() {
  if (reduced) return;

  $$(".reveal-mask span").forEach(line => {
    gsap.from(line, {
      yPercent: 112, duration: 1.15, ease: "expo.out",
      scrollTrigger: { trigger: line, start: "top 88%" }
    });
  });

  const simple = [
    ".sec-head", ".about__stats > div", ".plate", ".about__quote",
    ".m-item", ".srv", ".film__copy > *", ".quotes__viewport",
    ".quotes__controls", ".form .field", ".form__foot", ".contact__ctas .cta",
    ".contact__addr", ".footer__col"
  ];
  simple.forEach(sel => {
    $$(sel).forEach((el, i) => {
      gsap.from(el, {
        y: 30, opacity: 0, duration: .95, ease: "power3.out", delay: (i % 4) * .05,
        scrollTrigger: { trigger: el, start: "top 90%" }
      });
    });
  });

  // image plates parallax
  $$("[data-parallax]").forEach(fig => {
    const img = $("img", fig);
    if (!img) return;
    const amt = Number(fig.dataset.parallax) || 10;
    gsap.fromTo(img,
      { yPercent: -amt / 2, scale: 1.1 },
      { yPercent: amt / 2, ease: "none",
        scrollTrigger: { trigger: fig, start: "top bottom", end: "bottom top", scrub: .6 } });
  });

  // signature space cards — clip-path reveal
  // The hidden state is set here, never in CSS, so that if this code does not
  // run (reduced motion, no GSAP) the cards are simply visible.
  $$(".s-card__media").forEach(el => {
    gsap.fromTo(el,
      { clipPath: "inset(0 0 100% 0)" },
      { clipPath: "inset(0 0 0% 0)", duration: 1.3, ease: "expo.out",
        scrollTrigger: { trigger: el, start: "top 86%" } });
  });
}

function initIlluminate() {
  const el = $("#aboutPara");
  if (!el) return;
  const words = $$("b", el);
  if (!words.length) return;

  if (reduced) { words.forEach(w => w.classList.add("lit")); return; }

  ScrollTrigger.create({
    trigger: el,
    start: "top 78%",
    end: "bottom 52%",
    scrub: true,
    onUpdate(self) {
      const lit = Math.round(self.progress * words.length);
      words.forEach((w, i) => w.classList.toggle("lit", i < lit));
    }
  });
}

function initMarquee() {
  const rows = $$(".marquee");
  if (!rows.length) return;

  if (reduced) return;

  const tweens = rows.map(row => {
    const inner = $(".marquee__row", row);
    const dir = Number(row.dataset.dir) || 1;
    const width = inner.scrollWidth / 4;   // one repetition
    gsap.set(inner, { x: dir > 0 ? 0 : -width });
    return gsap.to(inner, {
      x: dir > 0 ? -width : 0,
      duration: 22, ease: "none", repeat: -1
    });
  });

  ScrollTrigger.create({
    trigger: ".marquee-wrap",
    start: "top bottom", end: "bottom top",
    onUpdate(self) {
      const v = clamp(self.getVelocity() / 420, -4, 4);
      tweens.forEach((t, i) => {
        t.timeScale(1 + Math.abs(v));
        gsap.set(rows[i], { skewX: clamp(v * 1.4, -7, 7) * (i ? -1 : 1) });
      });
    }
  });
  const settle = () => gsap.to(rows, { skewX: 0, duration: .6, ease: "power2.out" });
  window.addEventListener("scrollend", settle);
  teardown.push(() => window.removeEventListener("scrollend", settle));
}

function initProcess() {
  const viewport = $("#processViewport");
  const track = $("#processTrack");
  if (!viewport || !track) return;

  // mobile and reduced motion read it as a normal horizontal swipe list
  const enable = () => !reduced && window.innerWidth >= 900;

  ScrollTrigger.matchMedia
    ? null
    : null;

  let st = null;
  const build = () => {
    if (st) { st.kill(); st = null; gsap.set(track, { x: 0 }); }
    if (!enable()) { viewport.style.overflowX = "auto"; return; }
    viewport.style.overflowX = "hidden";

    const distance = () => Math.max(0, track.scrollWidth - window.innerWidth + 40);
    st = ScrollTrigger.create({
      trigger: ".process",
      start: "top top",
      end: () => "+=" + distance(),
      pin: viewport,
      pinSpacing: true,
      scrub: .8,
      invalidateOnRefresh: true,
      onRefresh: self => gsap.set(track, { x: -distance() * self.progress }),
      onUpdate: self => gsap.set(track, { x: -distance() * self.progress })
    });
  };
  build();
  teardown.push(() => st && st.kill());

  // parallax inside each card
  if (!reduced) {
    $$(".p-card", track).forEach((card, i) => {
      gsap.fromTo($(".p-card__art", card),
        { y: 16 }, { y: -16, ease: "none",
          scrollTrigger: { trigger: ".process", start: "top top", end: "bottom top", scrub: 1 } });
    });
  }
}

function initMaterials() {
  const items = $$(".m-item");
  const swatch = $("#matSwatch");
  if (!items.length || !swatch) return;

  items.forEach(item => {
    const apply = () => {
      items.forEach(i => i.classList.remove("is-active"));
      item.classList.add("is-active");
      swatch.style.background = item.dataset.swatch;
    };
    item.addEventListener("pointerenter", apply);
    if (!reduced) {
      ScrollTrigger.create({ trigger: item, start: "top 60%", end: "bottom 45%", onToggle: s => s.isActive && apply() });
    }
  });
  items[0].classList.add("is-active");
  swatch.style.background = items[0].dataset.swatch;
}

function initStatement() {
  if (reduced) return;
  $$(".statement__line").forEach(line => {
    const from = Number(line.dataset.from) || 1;
    gsap.fromTo(line,
      { xPercent: from * 26, opacity: 0, filter: "blur(10px)" },
      { xPercent: 0, opacity: 1, filter: "blur(0px)",
        ease: "none",
        scrollTrigger: { trigger: line, start: "top 92%", end: "top 42%", scrub: .9 } });
  });
}

function initFooterMark() {
  if (reduced) return;
  gsap.from("#footerMark span", {
    yPercent: 118, duration: 1.2, ease: "expo.out", stagger: .035,
    scrollTrigger: { trigger: "#footerMark", start: "top 92%" }
  });
}

/* -------------------------------------------------------------------------
   10. NON-HERO VIDEO — only decode near the viewport
   ------------------------------------------------------------------------- */

function initLazyVideo() {
  const vids = $$("video[data-src]");
  if (!vids.length) return;

  if (reduced) return;                    // posters only

  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      const v = entry.target;
      if (entry.isIntersecting) {
        if (!v.src) {
          v.src = mqMobile.matches && v.dataset.srcMobile ? v.dataset.srcMobile : v.dataset.src;
          v.load();
        }
        v.play().then(() => {
          const card = v.closest(".s-card");
          if (card) card.classList.add("is-playing");
        }).catch(() => {});
      } else {
        v.pause();
        const card = v.closest(".s-card");
        if (card) card.classList.remove("is-playing");
      }
    });
  }, { rootMargin: "120px 0px", threshold: 0.25 });

  vids.forEach(v => io.observe(v));
  teardown.push(() => io.disconnect());
}

/* -------------------------------------------------------------------------
   11. TESTIMONIAL CAROUSEL
   ------------------------------------------------------------------------- */

function initQuotes() {
  const track = $("#quotesTrack");
  if (!track) return;
  const dots = $$("#quotesDots button");
  let i = 0;

  const go = n => {
    i = (n + TESTIMONIALS.length) % TESTIMONIALS.length;
    track.style.transform = `translate3d(${-i * 100}%,0,0)`;
    dots.forEach((d, di) => d.setAttribute("aria-current", String(di === i)));
  };

  $("#qPrev").addEventListener("click", () => go(i - 1));
  $("#qNext").addEventListener("click", () => go(i + 1));
  dots.forEach(d => d.addEventListener("click", () => go(Number(d.dataset.dot))));
  go(0);
}

/* -------------------------------------------------------------------------
   12. CONTACT FORM — validates, and never fakes a submission
   ------------------------------------------------------------------------- */

function initForm() {
  const form = $("#form");
  if (!form) return;
  const status = $("#formStatus");
  const submit = $("#formSubmit");

  const RULES = {
    name:        v => v.trim().length >= 2            || "Please enter your name",
    email:       v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) || "Enter a valid email address",
    phone:       v => v.replace(/\D/g, "").length >= 8 || "Enter a valid phone number",
    projectType: v => !!v                              || "Select a project type",
    location:    v => v.trim().length >= 2             || "Where is the property?",
    budget:      v => !!v                              || "Select an approximate budget",
    message:     v => v.trim().length >= 12            || "Tell us a little more (12+ characters)"
  };

  const fieldOf = name => form.querySelector(`[name="${name}"]`).closest(".field");

  function validateOne(name) {
    const input = form.querySelector(`[name="${name}"]`);
    const res = RULES[name](input.value);
    const field = fieldOf(name);
    const err = form.querySelector(`[data-err="${name}"]`);
    const ok = res === true;
    field.classList.toggle("is-invalid", !ok);
    err.textContent = ok ? "" : res;
    input.setAttribute("aria-invalid", String(!ok));
    return ok;
  }

  Object.keys(RULES).forEach(name => {
    const input = form.querySelector(`[name="${name}"]`);
    input.addEventListener("blur", () => validateOne(name));
    input.addEventListener("input", () => {
      if (fieldOf(name).classList.contains("is-invalid")) validateOne(name);
    });
  });

  form.addEventListener("submit", async e => {
    e.preventDefault();
    status.className = "form__status";
    status.textContent = "";

    const allOk = Object.keys(RULES).map(validateOne).every(Boolean);
    if (!allOk) {
      status.classList.add("is-error");
      status.textContent = "Please correct the highlighted fields.";
      form.querySelector(".is-invalid input, .is-invalid select, .is-invalid textarea")?.focus();
      return;
    }

    const data = Object.fromEntries(new FormData(form).entries());

    if (!FORM_ENDPOINT) {
      /* No mailbox is wired up yet. Never pretend an enquiry was sent - but
         say it in the visitor's language, not the developer's, and hand them
         a one-click way to send it for real. */
      status.classList.add("is-note");
      const subject = encodeURIComponent("Project enquiry \u2014 " + data.name);
      const body = encodeURIComponent(
        Object.entries(data).map(([k, v]) => k + ": " + v).join("\n")
      );
      status.innerHTML =
        "This site is not yet connected to a mailbox, so your enquiry has " +
        "<strong>not</strong> been sent. " +
        '<a href="mailto:' + SITE.email + "?subject=" + subject + "&body=" + body +
        '">Send it by email</a> \u2014 everything you typed is already filled in ' +
        '\u2014 or call <a href="tel:' + SITE.phone.replace(/\s/g, "") + '">' +
        SITE.phone + "</a>.";
      return;
    }

    submit.disabled = true;
    submit.querySelector("span").textContent = "Sending…";
    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error("Server responded " + res.status);
      status.classList.add("is-ok");
      status.textContent = "Thank you — your enquiry has been sent. We will be in touch shortly.";
      form.reset();
    } catch (err) {
      status.classList.add("is-error");
      status.textContent = "We could not send that enquiry (" + err.message + "). Please email us instead.";
    } finally {
      submit.disabled = false;
      submit.querySelector("span").textContent = "Submit enquiry";
    }
  });
}

/* -------------------------------------------------------------------------
   13. CURSOR + MAGNETIC BUTTONS
   ------------------------------------------------------------------------- */

function initCursor() {
  if (isTouch || reduced) return;
  const cur = $("#cursor");
  const dot = $(".cursor__dot", cur);
  const ring = $(".cursor__ring", cur);
  const label = $("#cursorLabel");
  if (!cur) return;

  const p = { x: innerWidth / 2, y: innerHeight / 2, rx: innerWidth / 2, ry: innerHeight / 2 };
  let raf = 0;

  /* Self-stopping: the ring chases the pointer, and once it has arrived the
     loop ends. A cursor that idles with a live requestAnimationFrame costs a
     frame of work for every frame of the page's life, for nothing. */
  const loop = () => {
    raf = 0;
    p.rx += (p.x - p.rx) * .16;
    p.ry += (p.y - p.ry) * .16;
    dot.style.transform = `translate(${p.x}px,${p.y}px) translate(-50%,-50%)`;
    ring.style.transform = `translate(${p.rx}px,${p.ry}px) translate(-50%,-50%)`;
    if (Math.abs(p.x - p.rx) > .1 || Math.abs(p.y - p.ry) > .1) {
      raf = requestAnimationFrame(loop);
    }
  };
  const move = e => {
    p.x = e.clientX; p.y = e.clientY;
    if (!raf) raf = requestAnimationFrame(loop);
  };
  window.addEventListener("pointermove", move, { passive: true });
  raf = requestAnimationFrame(loop);

  const enter = e => {
    const t = e.target.closest("[data-cursor]");
    if (!t) return;
    label.textContent = t.dataset.cursor;
    cur.classList.add("is-label");
  };
  const leave = e => {
    if (e.target.closest("[data-cursor]")) cur.classList.remove("is-label");
  };
  document.addEventListener("pointerover", enter);
  document.addEventListener("pointerout", leave);

  teardown.push(() => {
    window.removeEventListener("pointermove", move);
    document.removeEventListener("pointerover", enter);
    document.removeEventListener("pointerout", leave);
    cancelAnimationFrame(raf);
  });
}

function initMagnetic() {
  if (isTouch || reduced) return;
  $$(".magnetic").forEach(el => {
    const move = e => {
      const r = el.getBoundingClientRect();
      const x = e.clientX - r.left - r.width / 2;
      const y = e.clientY - r.top - r.height / 2;
      gsap.to(el, { x: x * .28, y: y * .32, duration: .5, ease: "power3.out" });
    };
    const out = () => gsap.to(el, { x: 0, y: 0, duration: .7, ease: "elastic.out(1,.45)" });
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", out);
  });
}

/* -------------------------------------------------------------------------
   14. BOOT
   ------------------------------------------------------------------------- */

function boot() {
  bindSite();
  buildMarquee();
  buildHeroNav();
  buildProcess();
  buildSpaces();
  buildMaterials();
  buildServices();
  buildTestimonials();
  buildFooterMark();
  splitMaskedHeadings();
  splitIlluminate();

  loader.start();

  const hasGsap = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
    // Remove GSAP's frame-rate cap so the ticker runs at the display's own
    // refresh rate — 120 Hz on a 120 Hz panel, not a fixed 60.
    gsap.ticker.fps(-1);
  }

  initNav();
  initAnchors();
  initQuotes();
  initForm();
  initMaterials();

  if (!hasGsap) {
    // No GSAP (offline CDN): everything still reads, hero shows its poster.
    console.warn("[site] GSAP unavailable — running without scroll animation.");
    const first = PROJECTS[0];
    $("#heroMedia").innerHTML =
      `<div class="hero__layer is-live" style="opacity:1"><img src="${first.poster}" alt="${first.title}"></div>`;
    loader.finish();
    return;
  }

  initLenis();
  initCursor();
  initMagnetic();
  initLazyVideo();

  heroCtl = createHero();

  initReveals();
  initIlluminate();
  initMarquee();
  initProcess();
  initStatement();
  initFooterMark();

  // fonts settled → layout is final
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => ScrollTrigger.refresh());
  }
  window.addEventListener("load", () => ScrollTrigger.refresh());

  // rebuild the hero if the viewport crosses the mobile breakpoint
  let wasMobile = mqMobile.matches;
  const onResize = () => {
    if (mqMobile.matches === wasMobile) { ScrollTrigger.refresh(); return; }
    wasMobile = mqMobile.matches;
    if (heroCtl) heroCtl.destroy();
    heroCtl = createHero();
    ScrollTrigger.refresh();
  };
  let rt = 0;
  window.addEventListener("resize", () => { clearTimeout(rt); rt = setTimeout(onResize, 280); });
}

function destroyAll() {
  if (heroCtl) heroCtl.destroy();
  teardown.forEach(fn => { try { fn(); } catch (_) {} });
  if (window.ScrollTrigger) ScrollTrigger.getAll().forEach(t => t.kill());
}
window.addEventListener("pagehide", destroyAll);

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", boot, { once: true });
} else {
  boot();
}
