import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import front from "@/assets/david/futuless-front.jpg.asset.json";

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

type ProjectRow = {
  id: string;
  title: string;
  caption: string;
  location: string;
  image_url: string;
  pdf_url: string | null;
  sort_order: number;
};

function Projects() {
  const [projects, setProjects] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);

  useEffect(() => {
    supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        setProjects((data ?? []) as ProjectRow[]);
        setLoading(false);
      });
  }, []);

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

  const allImages = projects.map((p) => p.image_url);

  return (
    <div className="pt-32">
      <header className="mx-auto max-w-7xl px-6 lg:px-10 pb-16">
        <p className="eyebrow">Selected works · 2026</p>
        <h1 className="mt-6 font-display text-6xl lg:text-8xl leading-[0.95] tracking-[-0.02em] max-w-4xl">
          A catalogue of <em className="text-clay">built</em> & in-progress works.
        </h1>
        <p className="mt-8 max-w-2xl text-foreground/75 leading-relaxed">
          Residential and mixed-use commissions across Abuja — renders, floor
          plans and site layouts. Click any image to view it full-size.
        </p>
      </header>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16">
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading works…</p>
          ) : projects.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No works published yet.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-14">
              {projects.map((p, i) => (
                <article key={p.id} className="group">
                  <button
                    type="button"
                    onClick={() => setLightbox({ images: allImages, index: i })}
                    className="relative block w-full aspect-[4/5] bg-ink overflow-hidden cursor-zoom-in"
                  >
                    <img
                      src={p.image_url}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-[1200ms] group-hover:scale-[1.03]"
                    />
                  </button>
                  <div className="mt-5">
                    <div className="flex items-baseline gap-3 text-[10px] uppercase tracking-[0.3em] text-clay">
                      <span>— {String(i + 1).padStart(2, "0")}</span>
                      {p.location && (
                        <span className="text-muted-foreground">{p.location}</span>
                      )}
                    </div>
                    <h2 className="mt-3 font-display text-2xl leading-snug">
                      {p.title}
                    </h2>
                    {p.caption && (
                      <p className="mt-3 text-sm text-foreground/75 leading-relaxed">
                        {p.caption}
                      </p>
                    )}
                    {p.pdf_url && (
                      <a
                        href={p.pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-4 inline-block text-[10px] uppercase tracking-[0.3em] text-clay hover:underline"
                      >
                        Download PDF ↗
                      </a>
                    )}
                  </div>
                </article>
              ))}
            </div>
          )}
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
