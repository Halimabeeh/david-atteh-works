import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect, useCallback } from "react";
import { supabase } from "@/integrations/supabase/client";
import aerialDay from "@/assets/logistics-aerial-day.jpg.asset.json";
import aerialSunset from "@/assets/logistics-aerial-sunset.jpg.asset.json";
import bay from "@/assets/logistics-bay.jpg.asset.json";
import parking from "@/assets/logistics-parking.jpg.asset.json";
import walkway from "@/assets/logistics-walkway.jpg.asset.json";
import loading from "@/assets/logistics-loading.jpg.asset.json";
import fleet from "@/assets/logistics-fleet.jpg.asset.json";
import interior from "@/assets/logistics-interior.jpg.asset.json";
import kitchen from "@/assets/kitchen-interior.jpg.asset.json";
import aerialDusk from "@/assets/logistics-aerial-dusk.jpg.asset.json";
import yardSunset from "@/assets/logistics-yard-sunset.jpg.asset.json";
import parkingSunset from "@/assets/logistics-parking-sunset.jpg.asset.json";
import gate from "@/assets/logistics-gate.jpg.asset.json";

import outpostFront from "@/assets/new/outpost-front.jpg.asset.json";
import outpostAngle from "@/assets/new/outpost-angle.jpg.asset.json";
import outpostDriveway from "@/assets/new/outpost-driveway.jpg.asset.json";
import outpostFacadeDetails from "@/assets/new/outpost-facade-details.jpg.asset.json";
import adminA from "@/assets/new/admin-interior-a.jpg.asset.json";
import adminB from "@/assets/new/admin-interior-b.jpg.asset.json";
import indStore from "@/assets/new/industrial-store.jpg.asset.json";
import indLocker from "@/assets/new/industrial-locker.jpg.asset.json";
import indDryline from "@/assets/new/industrial-dryline.jpg.asset.json";

import flat3Pdf from "@/assets/plans/3-bedroom-flat.pdf.asset.json";
import flat3Img from "@/assets/plans/3-bedroom-flat.jpg.asset.json";
import fauzyAPdf from "@/assets/plans/fauzy-doma-a.pdf.asset.json";
import fauzyAImg from "@/assets/plans/fauzy-doma-a.jpg.asset.json";
import fauzyBPdf from "@/assets/plans/fauzy-doma-b.pdf.asset.json";
import fauzyBImg from "@/assets/plans/fauzy-doma-b.jpg.asset.json";
import terracePdf from "@/assets/plans/terrace-flats.pdf.asset.json";
import terraceImg from "@/assets/plans/terrace-flats.jpg.asset.json";
import siteAPdf from "@/assets/plans/site-layout-a.pdf.asset.json";
import siteAImg from "@/assets/plans/site-layout-a.jpg.asset.json";
import siteBPdf from "@/assets/plans/site-layout-b.pdf.asset.json";
import siteBImg from "@/assets/plans/site-layout-b.jpg.asset.json";
import siteCPdf from "@/assets/plans/site-layout-c.pdf.asset.json";
import siteCImg from "@/assets/plans/site-layout-c.jpg.asset.json";

type Drawing = { title: string; type: string; pdf: string; img: string };

const drawings: Drawing[] = [
  { title: "3-Bedroom Flat", type: "Residential floor plan", img: flat3Img.url, pdf: flat3Pdf.url },
  { title: "4-Bedroom Terrace & 3-Bedroom Block of Flats", type: "Mixed residential", img: terraceImg.url, pdf: terracePdf.url },
  { title: "Fauzy Doma — Proposed Development I", type: "Development drawings", img: fauzyAImg.url, pdf: fauzyAPdf.url },
  { title: "Fauzy Doma — Proposed Development II", type: "Development drawings", img: fauzyBImg.url, pdf: fauzyBPdf.url },
  { title: "Site & Floor Layout — Scheme A", type: "Site planning", img: siteAImg.url, pdf: siteAPdf.url },
  { title: "Site & Floor Layout — Scheme B", type: "Site planning", img: siteBImg.url, pdf: siteBPdf.url },
  { title: "Site & Floor Layout — Scheme C", type: "Site planning", img: siteCImg.url, pdf: siteCPdf.url },
];

export const Route = createFileRoute("/projects")({
  head: () => ({
    meta: [
      { title: "Projects — Maryam Bornoma" },
      {
        name: "description",
        content:
          "A folio of architecture and interior projects by Maryam Bornoma — logistics complexes, residences and interiors across Nigeria.",
      },
      { property: "og:title", content: "Projects — Maryam Bornoma" },
      { property: "og:description", content: "Logistics, residential and interior works." },
      { property: "og:image", content: aerialDay.url },
    ],
  }),
  component: Projects,
});

type Project = {
  no: string;
  title: string;
  place: string;
  year: string;
  type: string;
  img: string;
  area: string;
  status: string;
  description: string;
  gallery?: string[];
};

const projects: Project[] = [
  {
    no: "01",
    title: "Logistics & Transport Complex",
    place: "Nigeria",
    year: "2025",
    type: "Industrial · Master plan",
    img: aerialDay.url,
    area: "3.2 ha",
    status: "Visualised",
    description:
      "A walled compound for a regional transport operator — gatehouse, administration block, covered loading bays, fleet parking and staff facilities. Steel portal frames and deep green roofs filter the harsh northern sun while organising movement between trucks, light vehicles and pedestrians.",
    gallery: [
      aerialSunset.url,
      aerialDusk.url,
      gate.url,
      bay.url,
      parking.url,
      parkingSunset.url,
      walkway.url,
      loading.url,
      fleet.url,
      yardSunset.url,
      interior.url,
    ],
  },
  {
    no: "02",
    title: "Monochrome Kitchen",
    place: "Yola, Nigeria",
    year: "2025",
    type: "Residential Interior",
    img: kitchen.url,
    area: "32 m²",
    status: "Visualised",
    description:
      "An L-shaped family kitchen finished in high-gloss white cabinetry, marbled stone counters and patterned ceramic to the ceiling. A central island anchors the room and gives the household a quiet stage for the daily rituals of cooking and gathering.",
  },
  {
    no: "03",
    title: "3-Bedroom Outpost Apartment",
    place: "Nigeria",
    year: "2026",
    type: "Residential · Visualisation",
    img: outpostFront.url,
    area: "—",
    status: "Visualised",
    description:
      "A low-slung 3-bedroom apartment tucked into a forested plot — a long floating roof plane, timber-slatted volumes and a bromeliad-planted drive set between concrete retaining walls. The building steps quietly into its landscape rather than sitting on top of it.",
    gallery: [outpostAngle.url, outpostDriveway.url, outpostFacadeDetails.url],
  },
  {
    no: "04",
    title: "Closeup Studies — Outpost Facade",
    place: "Nigeria",
    year: "2026",
    type: "Residential · Facade details",
    img: outpostFacadeDetails.url,
    area: "—",
    status: "Visualised",
    description:
      "Detail studies of the outpost's facade — sliding timber louvres, exposed concrete soffits, deep glazing reveals and the shaded transitions between interior and garden. The closeups isolate the language of the building at the hand's-reach scale.",
  },
  {
    no: "05",
    title: "Administrative Block — Interior Rendering",
    place: "Nigeria",
    year: "2026",
    type: "Interior · Administrative",
    img: adminA.url,
    area: "—",
    status: "Visualised",
    description:
      "Interior renders of the administrative building for an agro-industrial complex — a pitched corrugated ceiling, joined timber cabinetry, leather seating and a quiet display of certificates and product samples along a long working wall.",
    gallery: [adminB.url],
  },
  {
    no: "06",
    title: "Cassava Processing Facility",
    place: "Nigeria",
    year: "2026",
    type: "Industrial · Agro-processing",
    img: indDryline.url,
    area: "—",
    status: "Visualised",
    description:
      "A working agro-industrial facility for premium garri production — a naturally lit dry processing line, a timbered finished-product store with forklift access, and a staff locker room with numbered dark-wood units for PPE. Each space is designed for the choreography of the product moving through it.",
    gallery: [indStore.url, indLocker.url],
  },
];

function Projects() {
  const [lightbox, setLightbox] = useState<{ images: string[]; index: number } | null>(null);
  const [ownerProjects, setOwnerProjects] = useState<Project[]>([]);

  useEffect(() => {
    let cancelled = false;
    supabase
      .from("projects")
      .select("id, title, caption, image_url, sort_order, created_at")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false })
      .then(({ data }) => {
        if (cancelled || !data) return;
        const mapped: Project[] = data.map((r, i) => ({
          no: String(projects.length + i + 1).padStart(2, "0"),
          title: r.title,
          place: "",
          year: "",
          type: "New work",
          img: r.image_url,
          area: "—",
          status: "Visualised",
          description: r.caption ?? "",
        }));
        setOwnerProjects(mapped);
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const allProjects = [...projects, ...ownerProjects];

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

  return (
    <div className="pt-32">
      <header className="mx-auto max-w-7xl px-6 lg:px-10 pb-20">
        <p className="eyebrow">Folio · 2019 — 2026</p>
        <h1 className="mt-6 font-display text-6xl lg:text-8xl font-light leading-[0.95] tracking-[-0.03em] max-w-4xl">
          A catalogue of <em className="text-gold not-italic">built</em> & in-progress works.
        </h1>
      </header>

      <div className="border-t border-border">
        {allProjects.map((p, i) => (
          <article
            key={p.no}
            className={`border-b border-border ${i % 2 === 1 ? "bg-ink" : ""}`}
          >
            <div className="mx-auto max-w-7xl px-6 lg:px-10 py-12 lg:py-16 grid lg:grid-cols-12 gap-10 items-center">
              <div
                className={`lg:col-span-7 ${i % 2 === 1 ? "lg:order-2" : ""}`}
              >
                <div className="relative overflow-hidden aspect-[4/3] group bg-ink">
                  <img
                    src={p.img}
                    alt={p.title}
                    width={1280}
                    height={900}
                    loading="lazy"
                    onClick={() =>
                      p.gallery && setLightbox({ images: [p.img, ...p.gallery], index: 0 })
                    }
                    className={`h-full w-full object-cover transition-transform duration-[1500ms] group-hover:scale-[1.04] ${p.gallery ? "cursor-zoom-in" : ""}`}
                  />
                </div>
                {p.gallery && (
                  <div className="mt-4 grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {p.gallery.map((g, gi) => (
                      <button
                        type="button"
                        key={g}
                        onClick={() =>
                          setLightbox({ images: [p.img, ...(p.gallery as string[])], index: gi + 1 })
                        }
                        className="relative overflow-hidden aspect-square bg-ink cursor-zoom-in group/thumb"
                      >
                        <img
                          src={g}
                          alt=""
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover/thumb:scale-105"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="lg:col-span-5">
                <div className="flex items-baseline gap-4 text-xs uppercase tracking-[0.3em] text-gold">
                  <span>— {p.no}</span>
                  <span className="text-muted-foreground">{p.type}</span>
                </div>
                <h2 className="mt-4 font-display text-4xl lg:text-5xl font-light">
                  {p.title}
                </h2>
                <p className="mt-3 text-muted-foreground">{p.place}</p>
                <p className="mt-8 leading-relaxed text-foreground/85 max-w-md">
                  {p.description}
                </p>
                <dl className="mt-10 grid grid-cols-3 gap-6 border-t border-border pt-6 text-sm">
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Year</dt>
                    <dd className="mt-2 font-display text-lg text-gold">{p.year}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Area</dt>
                    <dd className="mt-2 font-display text-lg">{p.area}</dd>
                  </div>
                  <div>
                    <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">Status</dt>
                    <dd className="mt-2 font-display text-lg">{p.status}</dd>
                  </div>
                </dl>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="border-t border-border bg-ink/40">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-20 lg:py-28">
          <div className="grid lg:grid-cols-12 gap-10 mb-16">
            <div className="lg:col-span-4">
              <p className="eyebrow">Drawings · Working Sets</p>
            </div>
            <div className="lg:col-span-8">
              <h2 className="font-display text-4xl lg:text-6xl font-light leading-[1.05] tracking-[-0.02em]">
                Architectural <em className="text-gold not-italic">drawings</em> & site plans.
              </h2>
              <p className="mt-6 max-w-2xl text-foreground/75 leading-relaxed">
                A selection of measured drawings — residential floor plans, mixed-use blocks and site layouts prepared for clients across Nigeria. Click any sheet to open the full PDF.
              </p>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {drawings.map((d) => (
              <a
                key={d.title}
                href={d.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="group block border border-border bg-background hover:border-gold transition-colors"
              >
                <div className="relative overflow-hidden aspect-[3/4] bg-white">
                  <img
                    src={d.img}
                    alt={d.title}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex items-start justify-between gap-4 border-t border-border">
                  <div>
                    <p className="text-[10px] uppercase tracking-[0.3em] text-gold">{d.type}</p>
                    <h3 className="mt-2 font-display text-lg font-light leading-snug">{d.title}</h3>
                  </div>
                  <span className="font-display text-xs uppercase tracking-[0.25em] text-muted-foreground group-hover:text-gold whitespace-nowrap mt-1">
                    PDF ↗
                  </span>
                </div>
              </a>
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
            className="absolute top-4 right-4 sm:top-6 sm:right-6 h-12 w-12 flex items-center justify-center text-white/80 hover:text-gold text-3xl font-light"
          >
            ×
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); prev(); }}
            aria-label="Previous image"
            className="absolute left-2 sm:left-6 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center text-white/80 hover:text-gold text-3xl"
          >
            ‹
          </button>
          <button
            type="button"
            onClick={(e) => { e.stopPropagation(); next(); }}
            aria-label="Next image"
            className="absolute right-2 sm:right-6 top-1/2 -translate-y-1/2 h-12 w-12 flex items-center justify-center text-white/80 hover:text-gold text-3xl"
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