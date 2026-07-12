import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import front from "@/assets/david/futuless-front.jpg.asset.json";
import angle from "@/assets/david/futuless-angle-01.jpg.asset.json";
import facade from "@/assets/david/futuless-facade-detail.jpg.asset.json";
import rear from "@/assets/david/futuless-rear.jpg.asset.json";
import driveway from "@/assets/david/futuless-driveway.jpg.asset.json";
import entrance from "@/assets/david/futuless-entrance.jpg.asset.json";
import aerial from "@/assets/david/futuless-aerial.jpg.asset.json";
import planFirst from "@/assets/david/futuless-plan-first.jpg.asset.json";
import planSecond from "@/assets/david/futuless-plan-second.jpg.asset.json";

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Works — David Atteh" },
      {
        name: "description",
        content:
          "Selected works by architect David Atteh — including the block of flats at Futuless Manor Estate, Lifecamp, Abuja, with floor plans and elevations.",
      },
      { property: "og:title", content: "Works — David Atteh" },
      { property: "og:description", content: "Block of Flats at Futuless Manor Estate, Lifecamp, Abuja — renders and floor plans." },
      { property: "og:image", content: front.url },
    ],
  }),
  component: Projects,
});

const gallery = [
  { img: front.url, caption: "Front elevation" },
  { img: angle.url, caption: "Corner volumetric study" },
  { img: entrance.url, caption: "Entrance & balcony detail" },
  { img: driveway.url, caption: "Driveway & entry sequence" },
  { img: facade.url, caption: "Facade detail — timber & stone" },
  { img: rear.url, caption: "Rear elevation" },
  { img: aerial.url, caption: "Aerial — roof geometry" },
];

const plans = [
  { title: "First Floor Plan", img: planFirst.url },
  { title: "Second Floor Plan", img: planSecond.url },
];

function Projects() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  const close = useCallback(() => setLightbox(null), []);
  const next = useCallback(
    () => setLightbox((s) => (s ? { ...s, index: (s.index + 1) % s.images.length } : s)),
    [],
  );
  const prev = useCallback(
    () => setLightbox((s) => (s ? { ...s, index: (s.index - 1 + s.images.length) % s.images.length } : s)),
    [],
  );

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, close, next, prev]);

  const allImages = gallery.map((g) => g.img);

  return (
    <div className="pt-32">
      <header className="mx-auto max-w-7xl px-6 lg:px-10 pb-16">
        <p className="eyebrow">Selected works · 2026</p>
        <h1 className="mt-6 font-display text-6xl lg:text-8xl leading-[0.95] tracking-[-0.02em] max-w-4xl">
          A catalogue of <em className="text-clay">built</em> & in-progress works.
        </h1>
      </header>

      {/* Project 01 — Futuless Manor */}
      <article className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-5">
            <div className="flex items-baseline gap-4 text-xs uppercase tracking-[0.3em] text-clay">
              <span>— 01</span>
              <span className="text-muted-foreground">Residential · Block of Flats</span>
            </div>
            <h2 className="mt-4 font-display text-4xl lg:text-5xl leading-[1.05]">
              Block of Flats at{" "}
              <em className="text-clay">Futuless Manor</em> Estate.
            </h2>
            <p className="mt-3 text-muted-foreground">Lifecamp, Abuja</p>
            <p className="mt-8 leading-relaxed text-foreground/85 max-w-md">
              A contemporary residential block of flats designed around a
              central circulation core with paired units per floor. Cantilevered
              balconies, timber-lined openings and stone-clad accents give
              the elevation depth and shade against the strong Abuja sun.
              Interiors follow a generous, symmetrical plan with dedicated
              lounges, dining, kitchens and en-suite bedrooms across the
              first and second floors.
            </p>
            <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6 text-sm">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Location</dt>
                <dd className="mt-2 font-display text-lg text-clay">Abuja</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Year</dt>
                <dd className="mt-2 font-display text-lg">2026</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Status</dt>
                <dd className="mt-2 font-display text-lg">Visualised</dd>
              </div>
            </dl>
          </div>
          <div className="lg:col-span-7">
            <button
              type="button"
              onClick={() => setLightbox({ images: allImages, index: 0 })}
              className="relative overflow-hidden aspect-[4/5] w-full bg-ink cursor-zoom-in group"
            >
              <img
                src={front.url}
                alt="Block of flats at Futuless Manor Estate — front elevation"
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.03]"
              />
            </button>
            <div className="mt-3 grid grid-cols-3 sm:grid-cols-6 gap-2">
              {gallery.slice(1).map((g, gi) => (
                <button
                  type="button"
                  key={g.img}
                  onClick={() => setLightbox({ images: allImages, index: gi + 1 })}
                  className="relative overflow-hidden aspect-square bg-ink cursor-zoom-in group/thumb"
                  aria-label={g.caption}
                >
                  <img
                    src={g.img}
                    alt={g.caption}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </article>

      {/* Floor plans */}
      <section className="border-t border-border bg-ink/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-14">
            <div className="lg:col-span-4">
              <p className="eyebrow">Floor plans</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-4xl lg:text-6xl leading-[1.05] tracking-[-0.02em]">
                Symmetrical <em className="text-clay">paired-unit</em> planning.
              </h2>
              <p className="mt-6 max-w-2xl text-foreground/75 leading-relaxed">
                Two mirrored apartments share a central staircase and lift
                core. Each unit steps from a lounge and formal dining into
                the kitchen and private bedroom wing. Click any plan to view
                it in detail.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {plans.map((p, i) => (
              <button
                key={p.title}
                type="button"
                onClick={() => setLightbox({ images: plans.map((x) => x.img), index: i })}
                className="group block border border-border bg-background hover:border-clay transition-colors text-left"
              >
                <div className="relative overflow-hidden aspect-[16/10] bg-white">
                  <img
                    src={p.img}
                    alt={p.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                  />
                </div>
                <div className="p-5 flex items-start justify-between gap-4 border-t border-border">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-clay">
                      Futuless Manor · Residential
                    </p>
                    <h3 className="mt-2 font-display text-xl leading-snug">{p.title}</h3>
                  </div>
                  <span className="font-display text-xs uppercase tracking-[0.25em] text-muted-foreground group-hover:text-clay whitespace-nowrap mt-1">
                    View ↗
                  </span>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {lightbox && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 sm:p-8"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <button
            type="button"
            onClick={close}
            aria-label="Close"
            className="absolute top-4 right-4 sm:top-6 sm:right-6 h-12 w-12 flex items-center justify-center text-white/80 hover:text-clay text-3xl font-light"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center text-white/80 hover:text-clay text-3xl"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center text-white/80 hover:text-clay text-3xl"
          >
            ›
          </button>
          <img
            src={lightbox.images[lightbox.index]}
            alt=""
            onClick={(e) => e.stopPropagation()}
            className="max-h-full max-w-full object-contain select-none"
          />
          <p className="absolute bottom-4 left-0 right-0 text-center text-xs uppercase tracking-[0.3em] text-white/60">
            {lightbox.index + 1} / {lightbox.images.length}
          </p>
        </div>
      )}
    </div>
  );
}
