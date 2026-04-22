import Script from "next/script";

const PHONE = "(559) 994-7548";
const TEL = "+15599947548";

const services = [
  {
    n: "01",
    name: "Weekly Lawn Care",
    body: "Mow, edge, blow — scheduled every week so your yard never catches you off guard. Residential and commercial.",
  },
  {
    n: "02",
    name: "Lawn Reseeding",
    body: "Thin patches and bare spots brought back to a thick, even green. Keith's lawn was Steve's first reseed — it still looks new.",
  },
  {
    n: "03",
    name: "Yard Cleanup",
    body: "Post-storm debris, overgrown corners, seasonal reset. We leave the property cleaner than we found it.",
  },
  {
    n: "04",
    name: "Sprinkler Maintenance",
    body: "Valve tuning, nozzle replacement, and timer checks so your water isn't running down the sidewalk.",
  },
  {
    n: "05",
    name: "Landscaping",
    body: "Small installs, replacement shrubs, mulching, and bed rework. A full makeover is a conversation, not a form.",
  },
];

const reviews = [
  {
    name: "Dale Mungaray",
    ago: "3 years ago",
    stars: 5,
    text: "Great experience with Steven and his crew. Very efficient and got the job done faster than expected. Will use and recommend in the future.",
  },
  {
    name: "Ernesto Rojas",
    ago: "3 years ago",
    stars: 5,
    text: "Steven has never failed to impress. Always goes above and beyond — a true professional who services the property exactly as requested.",
  },
  {
    name: "Keith Harrison",
    ago: "7 years ago",
    stars: 5,
    text: "Steve and his father have cared for our yard for two years. They reseeded the lawn beautifully and are always looking for ways to make it more attractive.",
  },
];

const hours = [
  ["Mon", "8:00 – 5:00"],
  ["Tue", "8:00 – 5:00"],
  ["Wed", "8:00 – 5:00"],
  ["Thu", "8:00 – 5:00"],
  ["Fri", "8:00 – 5:00"],
  ["Sat", "8:00 – 3:00"],
  ["Sun", "Closed"],
];

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-[color:var(--sun)]" aria-hidden>
      <path d="M12 2l2.9 6.6 7.1.6-5.4 4.7 1.6 7-6.2-3.8-6.2 3.8 1.6-7L2 9.2l7.1-.6L12 2z" />
    </svg>
  );
}

function Leaf() {
  return (
    <svg viewBox="0 0 24 24" className="w-4 h-4 stroke-[color:var(--moss)]" fill="none" strokeWidth="1.5" aria-hidden>
      <path d="M20 4c-9 0-14 5-14 14 0 0 0-10 12-12" strokeLinecap="round" />
      <path d="M20 4c0 9-5 14-14 14" strokeLinecap="round" />
    </svg>
  );
}

export default function Home() {
  const ld = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: "Lazcano Gardening Service",
    image: "https://growlocalvisibility.com/og/lazcano.jpg",
    telephone: PHONE,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Fresno",
      addressRegion: "CA",
      addressCountry: "US",
    },
    areaServed: ["Fresno", "Clovis", "Central Valley"],
    description:
      "Family-owned lawn care and landscaping in Fresno, CA. Steven Lazcano and his father — 4.7 stars from 36 Google reviews.",
    url: "https://lazcano-gardening-service.vercel.app",
    aggregateRating: { "@type": "AggregateRating", ratingValue: "4.7", reviewCount: "36" },
    openingHours: ["Mo-Fr 08:00-17:00", "Sa 08:00-15:00"],
  };

  return (
    <main id="main" className="bg-[color:var(--paper)] text-[color:var(--ink)]">
      <Script id="ld" type="application/ld+json" strategy="afterInteractive">
        {JSON.stringify(ld)}
      </Script>

      {/* Top bar */}
      <header className="border-b hairline">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <a href="#" className="flex items-center gap-2">
            <Leaf />
            <span className="display text-lg font-semibold">Lazcano</span>
            <span className="mono text-[10px] uppercase tracking-[0.2em] text-[color:var(--moss)]">Gardening · Fresno</span>
          </a>
          <nav className="hidden md:flex items-center gap-7 text-sm">
            <a href="#services" className="hover:text-[color:var(--moss)]">Services</a>
            <a href="#story" className="hover:text-[color:var(--moss)]">The Family</a>
            <a href="#reviews" className="hover:text-[color:var(--moss)]">Reviews</a>
            <a href="#visit" className="hover:text-[color:var(--moss)]">Service Area</a>
          </nav>
          <a
            href={`tel:${TEL}`}
            className="mono text-xs uppercase tracking-widest px-4 py-2 bg-[color:var(--ink)] text-[color:var(--paper)] rounded-full hover:bg-[color:var(--moss)] transition-colors"
          >
            {PHONE}
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden grow-stripe">
        <div className="max-w-6xl mx-auto px-6 pt-20 pb-28 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7 fade-rise">
            <div className="flex items-center gap-2 mb-6 flex-wrap">
              <span className="chip"><Star /> 4.7 · 36 Google reviews</span>
              <span className="chip">Steven &amp; his dad</span>
              <span className="chip">Fresno · Clovis</span>
            </div>
            <h1 className="display text-5xl md:text-7xl leading-[1.02] font-semibold tracking-tight">
              Lawns <em className="italic text-[color:var(--moss)]">held</em> by a father and son who <span className="marker">show up on the day they said.</span>
            </h1>
            <p className="mt-8 text-lg md:text-xl max-w-xl text-[color:var(--ink)]/80">
              Weekly mowing. Reseeding that takes. Sprinkler repairs that stop wasting water. For Fresno, Clovis, and the Central Valley families who just want their yard handled.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`tel:${TEL}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[color:var(--moss)] text-white hover:bg-[color:var(--ink)] transition active:scale-[0.97]"
              >
                <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden>
                  <path d="M20 17l-4-1-3 3a14 14 0 01-8-8l3-3-1-4H3a17 17 0 0018 18v-4z" />
                </svg>
                <span className="font-medium">Call Steven</span>
                <span className="mono text-sm">{PHONE}</span>
              </a>
              <a href="#services" className="text-[color:var(--ink)] underline decoration-[color:var(--moss)] decoration-2 underline-offset-4 hover:text-[color:var(--moss)]">
                See what we do →
              </a>
            </div>
          </div>

          <aside className="lg:col-span-5 lg:pt-10">
            <div className="border hairline bg-white/60 backdrop-blur-sm p-7 rounded-sm">
              <div className="mono text-[10px] uppercase tracking-[0.22em] text-[color:var(--moss)]">Week of service</div>
              <div className="display text-3xl mt-2 leading-tight">
                Same crew.<br/> Same day. <em className="italic">Every week.</em>
              </div>
              <ul className="mt-6 divide-y hairline text-sm">
                {hours.map(([d, t]) => (
                  <li key={d} className="flex justify-between py-2">
                    <span className="mono text-xs uppercase tracking-widest">{d}</span>
                    <span className={t === "Closed" ? "text-[color:var(--ink)]/40" : ""}>{t}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-5 mono text-[11px] uppercase tracking-widest text-[color:var(--ink)]/60">
                Serving Fresno · Clovis · Central Valley
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Trust bar */}
      <section className="border-y hairline bg-[color:var(--paper)]">
        <div className="max-w-6xl mx-auto px-6 py-6 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            ["4.7", "Google rating"],
            ["36", "Verified reviews"],
            ["Weekly", "Most common service"],
            ["Father + Son", "On every job"],
          ].map(([top, bot]) => (
            <div key={bot}>
              <div className="display text-2xl md:text-3xl">{top}</div>
              <div className="mono text-[10px] uppercase tracking-widest text-[color:var(--ink)]/60 mt-1">{bot}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Services */}
      <section id="services" className="max-w-6xl mx-auto px-6 py-24">
        <div className="grid md:grid-cols-12 gap-10 mb-14">
          <div className="md:col-span-4">
            <div className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--moss)]">What we do</div>
            <h2 className="display text-4xl md:text-5xl mt-3 leading-tight">
              Five things,<br/><em className="italic text-[color:var(--moss)]">done properly.</em>
            </h2>
          </div>
          <p className="md:col-span-8 text-lg text-[color:var(--ink)]/75 md:pt-4">
            We don't do everything. We do the recurring yard work a home actually needs — and we do it on a schedule you can rely on. If you need something custom, call and we'll tell you honestly whether it's our lane.
          </p>
        </div>

        <ol className="divide-y hairline border-y hairline">
          {services.map((s) => (
            <li key={s.n} className="grid grid-cols-12 gap-4 py-7 items-baseline hover:bg-[color:var(--moss)]/5 transition-colors">
              <span className="col-span-2 mono text-[color:var(--moss)] text-sm">{s.n}</span>
              <h3 className="col-span-10 md:col-span-4 display text-2xl md:text-3xl">{s.name}</h3>
              <p className="col-span-12 md:col-span-6 text-[color:var(--ink)]/75">{s.body}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Story */}
      <section id="story" className="bg-[color:var(--moss)] text-[color:var(--paper)]">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-12 gap-10 items-start">
          <div className="md:col-span-5">
            <div className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--sun)]">Who shows up</div>
            <h2 className="display text-4xl md:text-5xl mt-3 leading-tight">
              Steven, his dad, <em className="italic">and a truck that smells like fresh grass.</em>
            </h2>
          </div>
          <div className="md:col-span-7 space-y-5 text-lg leading-relaxed text-[color:var(--paper)]/90">
            <p>
              Lazcano Gardening is a two-man family business. Steven Lazcano runs it. His father has been on the truck since day one. On a weekly route you'll see them both — not a rotating crew, not a subcontractor, not someone new every time.
            </p>
            <p>
              That's why Keith Harrison called out two <em>years</em> of continuous care in his review. Why Ernesto wrote that we "always go above and beyond." Why Dale said we finished faster than expected. The same two people turn up, notice what's changed in your yard, and handle it.
            </p>
            <p className="display text-2xl italic text-[color:var(--sun)]">
              It's not a business model. It's our name on the gate.
            </p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section id="reviews" className="max-w-6xl mx-auto px-6 py-24">
        <div className="flex items-end justify-between mb-14 flex-wrap gap-4">
          <div>
            <div className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--moss)]">From Google</div>
            <h2 className="display text-4xl md:text-5xl mt-3">In their words.</h2>
          </div>
          <div className="text-right">
            <div className="display text-5xl leading-none">4.7</div>
            <div className="flex gap-1 mt-2 justify-end">{[0,1,2,3,4].map(i => <Star key={i} />)}</div>
            <div className="mono text-[11px] uppercase tracking-widest mt-1 text-[color:var(--ink)]/60">36 reviews</div>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-0 border-y hairline divide-x hairline">
          {reviews.map((r) => (
            <figure key={r.name} className="p-8">
              <div className="flex gap-1 mb-4">{Array.from({length: r.stars}).map((_, i) => <Star key={i} />)}</div>
              <blockquote className="display text-xl leading-snug italic text-[color:var(--ink)]/90">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 mono text-[11px] uppercase tracking-widest text-[color:var(--ink)]/60">
                {r.name} · {r.ago}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>

      {/* Visit / CTA */}
      <section id="visit" className="bg-[color:var(--ink)] text-[color:var(--paper)]">
        <div className="max-w-6xl mx-auto px-6 py-24 grid md:grid-cols-12 gap-10 items-end">
          <div className="md:col-span-7">
            <div className="mono text-[11px] uppercase tracking-[0.22em] text-[color:var(--sun)]">Service Area</div>
            <h2 className="display text-4xl md:text-6xl mt-3 leading-[1.02]">
              Fresno. Clovis. <em className="italic text-[color:var(--sun)]">Everywhere the valley is green.</em>
            </h2>
            <p className="mt-6 text-lg text-[color:var(--paper)]/80 max-w-lg">
              Call Steven on his cell. Weekly routes typically book two properties ahead — so the sooner you call, the sooner you're on the calendar.
            </p>
          </div>
          <div className="md:col-span-5">
            <a
              href={`tel:${TEL}`}
              className="block border border-[color:var(--sun)] p-8 hover:bg-[color:var(--sun)] hover:text-[color:var(--ink)] transition-colors active:scale-[0.98] rounded-sm"
            >
              <div className="mono text-[11px] uppercase tracking-[0.22em]">Call or text</div>
              <div className="display text-4xl mt-2">{PHONE}</div>
              <div className="mono text-[11px] uppercase tracking-widest mt-4">Mon–Fri 8–5 · Sat 8–3</div>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t hairline">
        <div className="max-w-6xl mx-auto px-6 py-10 flex flex-wrap gap-6 items-center justify-between text-sm">
          <div className="flex items-center gap-3">
            <Leaf />
            <span className="display text-base font-semibold">Lazcano Gardening Service</span>
          </div>
          <div className="mono text-[11px] uppercase tracking-widest text-[color:var(--ink)]/60">
            Fresno · Clovis · Central Valley · © {new Date().getFullYear()}
          </div>
          <a href={`tel:${TEL}`} className="mono text-[11px] uppercase tracking-widest hover:text-[color:var(--moss)]">
            {PHONE}
          </a>
        </div>
      </footer>
    </main>
  );
}
