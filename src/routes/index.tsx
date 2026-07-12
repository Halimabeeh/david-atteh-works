import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/logistics-aerial-sunset.jpg.asset.json";
import p1 from "@/assets/logistics-aerial-day.jpg.asset.json";
import p2 from "@/assets/kitchen-interior.jpg.asset.json";
import p3 from "@/assets/logistics-walkway.jpg.asset.json";
import p4 from "@/assets/logistics-loading.jpg.asset.json";

const hero = heroAsset.url;
const project1 = p1.url;
const project2 = p2.url;
const project3 = p3.url;
const project4 = p4.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Maryam Bornoma — Architect & Environmental Designer" },
      {
        name: "description",
        content:
          "Independent architectural practice in Nigeria — logistics facilities, residences and interiors by Maryam Bornoma.",
      },
      { property: "og:title", content: "Maryam Bornoma — Architect" },
      {
        property: "og:description",
        content:
          "Architecture and interior design rooted in Nigeria.",
      },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Home,
});

const featured = [
  {
    no: "01",
    title: "Logistics & Transport Complex",
    place: "Nigeria",
    year: "2025",
    type: "Industrial",
    img: project1,
  },
  {
    no: "02",
    title: "Monochrome Kitchen",
    place: "Nigeria",
    year: "2025",
    type: "Interior",
    img: project2,
  },
  {
    no: "03",
    title: "Fleet Pavilion — Walkway",
    place: "Nigeria",
    year: "2025",
    type: "Civic",
    img: project3,
  },
  {
    no: "04",
    title: "Loading Bay — Sunset Study",
    place: "Nigeria",
    year: "2025",
    type: "Commercial",
    img: project4,
  },
];

function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen flex flex-col">
        <div className="absolute inset-0">
          <img
            src={hero}
            alt="Concrete villa at dusk with glowing golden interior light"
            width={1920}
            height={1080}
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-background/70 via-background/30 to-background" />
        </div>

        <div className="relative flex-1 flex items-end pt-32 pb-20">
          <div className="mx-auto max-w-7xl w-full px-6 lg:px-10 grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-8">
              <p className="eyebrow">Nigeria</p>
              <h1 className="mt-6 font-display text-5xl sm:text-7xl lg:text-8xl font-light leading-[0.95] tracking-[-0.03em]">
                Architecture
                <br />
                of <em className="text-gold not-italic font-normal">earth</em>,
                <br />
                light & intention.
              </h1>
            </div>
            <div className="lg:col-span-4 lg:pt-32 flex flex-col justify-end gap-6">
              <p className="text-base text-muted-foreground leading-relaxed max-w-sm">
                Maryam Bornoma is a Fulani Muslim architect and environmental
                designer working from northern Nigeria — drawing buildings,
                interiors and master plans for clients across the region.
              </p>
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 text-sm tracking-[0.2em] uppercase text-gold w-fit"
              >
                <span className="h-px w-10 bg-gold transition-all group-hover:w-16" />
                Selected Works
              </Link>
            </div>
          </div>
        </div>

        {/* Bottom ticker */}
        <div className="relative border-t border-border bg-background/80 backdrop-blur">
          <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            <span>Folio · 2026</span>
            <span className="hidden sm:inline">Industrial · Residential · Interior</span>
            <span className="text-gold">Nigeria</span>
          </div>
        </div>
      </section>

      {/* Featured — magazine layout */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 mb-16">
          <div className="lg:col-span-4">
            <p className="eyebrow">Folio</p>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl font-light leading-tight">
              Selected
              <br />
              <span className="text-gold">works.</span>
            </h2>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 flex items-end">
            <p className="text-lg leading-relaxed text-muted-foreground">
              A selection of recent work — logistics architecture, residential
              interiors and master plans that translate the climate, culture
              and rhythm of northern Nigeria into built form.
            </p>
          </div>
        </div>

        {/* Featured large + side */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12">
          <article className="lg:col-span-8 group">
            <div className="relative overflow-hidden bg-ink aspect-[4/5] lg:aspect-[4/4.5]">
              <img
                src={featured[0].img}
                alt={featured[0].title}
                width={1280}
                height={1600}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
              />
              <span className="absolute top-6 left-6 text-xs tracking-[0.3em] text-gold-soft">
                — {featured[0].no}
              </span>
            </div>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.3em] text-muted-foreground">
                  {featured[0].type} · {featured[0].place}
                </p>
                <h3 className="mt-2 font-display text-3xl lg:text-4xl font-medium">
                  {featured[0].title}
                </h3>
              </div>
              <span className="font-display text-xl text-gold">{featured[0].year}</span>
            </div>
          </article>

          <div className="lg:col-span-4 flex flex-col gap-10">
            {featured.slice(1).map((p) => (
              <article key={p.no} className="group">
                <div className="relative overflow-hidden bg-ink aspect-[5/4]">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1280}
                    height={900}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                  />
                  <span className="absolute top-4 left-4 text-[10px] tracking-[0.3em] text-gold-soft">
                    — {p.no}
                  </span>
                </div>
                <div className="mt-4 flex items-end justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground truncate">
                      {p.type} · {p.place}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-medium truncate">
                      {p.title}
                    </h3>
                  </div>
                  <span className="font-display text-sm text-gold shrink-0">{p.year}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="mt-16 flex justify-end">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 text-sm tracking-[0.25em] uppercase text-foreground hover:text-gold transition-colors"
          >
            All projects
            <span className="h-px w-12 bg-foreground group-hover:bg-gold transition-all group-hover:w-20" />
          </Link>
        </div>
      </section>

      {/* Manifesto strip */}
      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10">
          <p className="eyebrow lg:col-span-2">Manifesto</p>
          <blockquote className="lg:col-span-10 font-display text-3xl lg:text-5xl font-light leading-[1.15] tracking-tight">
            “To design here is to listen — to the harmattan, to the call of
            prayer, to the slow geometry of a courtyard in late{" "}
            <span className="text-gold italic">afternoon.</span>”
            <footer className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground not-italic font-sans">
              — Maryam Bornoma
            </footer>
          </blockquote>
        </div>
      </section>

      {/* Recognition */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Education & Practice</p>
            <h2 className="mt-4 font-display text-3xl font-light">
              On the record.
            </h2>
          </div>
          <ul className="lg:col-span-8 divide-y divide-border border-t border-border">
            {[
              ["—", "Double Honours, B.Sc. Architecture & Environmental Design", "Modibbo Adama University, Yola"],
              ["2025", "Logistics & Transport Complex", "Nigeria"],
              ["2025", "Monochrome Kitchen — Residential Interior", "Nigeria"],
              ["—", "Fulani Muslim Nigerian woman in architecture", "Breaking the stereotype"],
            ].map(([y, t, p]) => (
              <li key={t} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-6 py-5">
                <span className="font-display text-gold tabular-nums w-14">{y}</span>
                <span className="text-base">{t}</span>
                <span className="text-xs uppercase tracking-[0.25em] text-muted-foreground hidden sm:inline">
                  {p}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}