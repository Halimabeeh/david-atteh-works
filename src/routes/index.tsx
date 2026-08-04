import { createFileRoute, Link } from "@tanstack/react-router";
import heroAsset from "@/assets/david/futuless-front.jpg.asset.json";
import p1 from "@/assets/david/futuless-angle-01.jpg.asset.json";
import p2 from "@/assets/david/futuless-driveway.jpg.asset.json";
import p3 from "@/assets/david/futuless-aerial.jpg.asset.json";
import p4 from "@/assets/david/futuless-facade-detail.jpg.asset.json";

const hero = heroAsset.url;

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "David Atteh — Architect · Climate-Responsive Design" },
      {
        name: "description",
        content:
          "Architect based in Abuja working with International Eco Solutions on residential, commercial and climate-responsive projects across Nigeria.",
      },
      { property: "og:title", content: "David Atteh — Architect" },
      {
        property: "og:description",
        content: "Selected works, climate-responsive research, and studio profile.",
      },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Home,
});

const shots = [
  { no: "01", title: "Volumetric Corner", type: "Facade study", img: p1.url },
  { no: "02", title: "Approach & Driveway", type: "Entry sequence", img: p2.url },
  { no: "03", title: "Roofline Aerial", type: "Site geometry", img: p3.url },
  { no: "04", title: "Balcony Detail", type: "Facade detail", img: p4.url },
];

function Home() {
  return (
    <>
      {/* Hero — asymmetric, editorial */}
      <section className="relative pt-28 pb-16 lg:pt-40 lg:pb-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
          <div className="lg:col-span-6 order-2 lg:order-1">
            <p className="eyebrow">Abuja · Practice folio 2026</p>
            <h1 className="mt-8 font-display text-5xl sm:text-6xl lg:text-8xl leading-[0.95] tracking-[-0.02em]">
              Buildings drawn <em className="text-clay">for the</em> climate they stand in.
            </h1>
            <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
              David Atteh is an architect based in Abuja. Through
              <span className="text-clay"> International Eco Solutions</span>, he
              designs residential and commercial buildings shaped by passive
              cooling, daylight and the long dry heat of the Nigerian sun.
            </p>
            <div className="mt-10 flex flex-wrap gap-8 items-center text-sm">
              <Link
                to="/projects"
                className="group inline-flex items-center gap-3 tracking-[0.25em] uppercase text-clay"
              >
                <span className="h-px w-10 bg-clay transition-all group-hover:w-16" />
                Selected Works
              </Link>
              <Link
                to="/contact"
                className="tracking-[0.25em] uppercase text-muted-foreground hover:text-clay transition-colors"
              >
                Begin a brief →
              </Link>
            </div>
          </div>
          <div className="lg:col-span-6 order-1 lg:order-2">
            <div className="relative overflow-hidden aspect-[4/5] bg-ink">
              <img
                src={hero}
                alt="Block of flats at Futuless Manor Estate, Lifecamp, Abuja — front elevation"
                width={1600}
                height={2000}
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
              <span className="text-clay">— Featured</span> · Block of Flats, Futuless Manor Estate, Lifecamp, Abuja
            </p>
          </div>
        </div>
      </section>

      {/* Ticker */}
      <div className="border-y border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-5 flex flex-wrap items-center justify-between gap-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
          <span>Residential</span>
          <span className="hidden sm:inline">Commercial</span>
          <span className="hidden sm:inline">Climate-responsive</span>
          <span className="text-clay">HSE · Construction supervision</span>
        </div>
      </div>

      {/* Featured project — magazine grid */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32">
        <div className="grid lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-5">
            <p className="eyebrow">Featured</p>
            <h2 className="mt-4 font-display text-5xl lg:text-6xl leading-[1] tracking-[-0.02em]">
              Block of Flats
              <br />
              <em className="text-clay">Futuless Manor.</em>
            </h2>
          </div>
          <div className="lg:col-span-6 lg:col-start-7 flex items-end">
            <p className="text-lg leading-relaxed text-foreground/80">
              A contemporary residential block at Futuless Manor Estate,
              Lifecamp, Abuja — organised around cantilevered balconies,
              stone-clad service cores and a rhythm of timber-lined
              openings that soften the west-facing sun.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-6 gap-3 sm:gap-5">
          {shots.map((s, i) => (
            <article
              key={s.no}
              className={`group ${
                i === 0
                  ? "col-span-6 lg:col-span-4 lg:row-span-2"
                  : "col-span-3 lg:col-span-2"
              }`}
            >
              <div
                className={`relative overflow-hidden bg-ink ${
                  i === 0 ? "aspect-[4/5]" : "aspect-square"
                }`}
              >
                <img
                  src={s.img}
                  alt={s.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.04]"
                />
                <span className="absolute top-4 left-4 text-[10px] tracking-[0.3em] text-background bg-clay/90 px-2 py-1">
                  — {s.no}
                </span>
              </div>
              <div className="mt-3">
                <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                  {s.type}
                </p>
                <h3 className="mt-1 font-display text-lg lg:text-xl">{s.title}</h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-14 flex justify-end">
          <Link
            to="/projects"
            className="group inline-flex items-center gap-3 text-sm tracking-[0.25em] uppercase text-foreground hover:text-clay transition-colors"
          >
            See the full project & plans
            <span className="h-px w-12 bg-foreground group-hover:bg-clay transition-all group-hover:w-20" />
          </Link>
        </div>
      </section>

      {/* Manifesto */}
      <section className="border-y border-border bg-ink">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 lg:py-32 grid lg:grid-cols-12 gap-10">
          <p className="eyebrow lg:col-span-2">Position</p>
          <blockquote className="lg:col-span-10 font-display text-3xl lg:text-5xl leading-[1.2] tracking-[-0.01em]">
            "Architecture in a hot climate is a quiet negotiation with the sun —
            passive strategies, deep shadow, and the long
            <em className="text-clay"> patience</em> of thoroughly built things."
            <footer className="mt-8 text-xs uppercase tracking-[0.3em] text-muted-foreground not-italic font-sans">
              — David Atteh · International Eco Solutions
            </footer>
          </blockquote>
        </div>
      </section>

      {/* On the record */}
      <section className="mx-auto max-w-7xl px-6 lg:px-10 py-24">
        <div className="grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">On the record</p>
            <h2 className="mt-4 font-display text-4xl">Study & practice.</h2>
          </div>
          <ul className="lg:col-span-8 divide-y divide-border border-t border-border">
            {[
              ["In progress", "M.Sc. Architecture — Climate-Responsive Design", "Yobe State Secretariat thesis"],
              ["2023", "B.Tech. Architecture (2:1)", "Modibbo Adama University, Yola"],
              ["2024", "NYSC — Professional experience", "Lenzo Homes Ltd"],
              ["2026", "Block of Flats · Futuless Manor Estate", "Lifecamp, Abuja"],
            ].map(([y, t, p]) => (
              <li key={t} className="grid grid-cols-[auto_1fr_auto] items-baseline gap-6 py-5">
                <span className="font-display text-clay tabular-nums w-24 italic">{y}</span>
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
