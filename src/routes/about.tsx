import { createFileRoute } from "@tanstack/react-router";
import portraitAsset from "@/assets/portrait-real.jpg.asset.json";
const portrait = portraitAsset.url;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Studio — Maryam Bornoma" },
      {
        name: "description",
        content:
          "Maryam Bornoma — Fulani Muslim architect and environmental designer from Nigeria. Graduate of Modibbo Adama University.",
      },
      { property: "og:title", content: "Studio — Maryam Bornoma" },
      { property: "og:description", content: "Architect and environmental designer based in Nigeria, working remotely with clients across the country." },
      { property: "og:image", content: portrait },
    ],
  }),
  component: About,
});

function About() {
  return (
    <div className="pt-32">
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24 grid lg:grid-cols-12 gap-12">
        <div className="lg:col-span-5">
          <div className="relative overflow-hidden aspect-[4/5] bg-ink">
            <img
              src={portrait}
              alt="Maryam Bornoma, architect"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            Maryam Bornoma — Architect & Environmental Designer
          </p>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <p className="eyebrow">Studio</p>
          <h1 className="mt-6 font-display text-5xl lg:text-7xl font-light leading-[0.95] tracking-[-0.03em]">
            Drawing from <em className="text-gold not-italic">home.</em>
          </h1>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/90 max-w-xl">
            <p>
              Maryam Bornoma is a Fulani Muslim architect and environmental
              designer based in Nigeria. She is one
              of the few Fulani Muslim Nigerian women practising architecture
              today — a quiet act of breaking stereotypes through the work
              itself.
            </p>
            <p>
              She holds a <span className="text-gold">Double Honours degree
              in Architecture and Environmental Design</span> from Modibbo
              Adama University, Yola — a rigorous training that shapes a
              practice equally attentive to building, climate and landscape.
            </p>
            <p>
              Her projects range from large logistics and transport
              facilities to residential interiors, each conceived from the
              site outward — the harmattan wind, the long northern light,
              the courtyard, the threshold, the hand.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Practice</p>
            <h2 className="mt-4 font-display text-3xl font-light">
              How we work.
            </h2>
          </div>
          <ol className="lg:col-span-8 space-y-12">
            {[
              ["Listening", "Every project begins with the site, the client, the climate and the cultural fabric it must belong to."],
              ["Drawing", "Plans, sections, environmental studies and 3D renders — the design tested in light and shadow before it is built."],
              ["Delivering", "From schematic design through construction, the work is followed closely on site until the building is ready to be lived in."],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[auto_1fr] gap-8 items-baseline border-b border-border pb-10">
                <span className="font-display text-5xl text-gold tabular-nums">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl font-medium">{t}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-xl">
                    {d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </div>
  );
}