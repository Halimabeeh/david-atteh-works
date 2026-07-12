import { createFileRoute } from "@tanstack/react-router";
import portraitAsset from "@/assets/david/portrait.jpg.asset.json";
const portrait = portraitAsset.url;

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "Profile — David Atteh" },
      {
        name: "description",
        content:
          "David Atteh — architect based in Abuja pursuing an M.Sc. in Climate-Responsive Architecture. Graduate of Modibbo Adama University (FUT Yola).",
      },
      { property: "og:title", content: "Profile — David Atteh" },
      { property: "og:description", content: "Architect based in Abuja, working on climate-responsive residential and public projects across Nigeria." },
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
              alt="David Atteh, architect"
              width={1024}
              height={1280}
              loading="lazy"
              className="h-full w-full object-cover"
            />
          </div>
          <p className="mt-4 text-xs uppercase tracking-[0.3em] text-muted-foreground">
            David Atteh — Architect, Abuja
          </p>
        </div>
        <div className="lg:col-span-7 lg:pt-10">
          <p className="eyebrow">Profile</p>
          <h1 className="mt-6 font-display text-5xl lg:text-7xl leading-[1] tracking-[-0.02em]">
            Designing for a <em className="text-clay">warming</em> climate.
          </h1>
          <div className="mt-10 space-y-6 text-lg leading-relaxed text-foreground/85 max-w-xl">
            <p>
              David Atteh is an architect based in Abuja, Nigeria, and a
              member of <span className="text-clay">International Eco Solutions</span> —
              a practice focused on climate-responsive residential and
              public buildings.
            </p>
            <p>
              His current M.Sc. research examines passive design strategies
              for hot-dry climates through the design of the Yobe State
              Secretariat in Damaturu — natural ventilation, daylighting
              and low-energy comfort as the primary generators of form.
            </p>
            <p>
              Alongside design, his work runs through construction
              supervision, HSE management, real estate development and
              property management — architecture followed from the first
              sketch to the moment the building is lived in.
            </p>
          </div>
        </div>
      </section>

      <section className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Education</p>
            <h2 className="mt-4 font-display text-4xl">
              A record of study.
            </h2>
            <p className="mt-4 text-sm text-muted-foreground max-w-xs leading-relaxed">
              From primary school in disciplined foundations to postgraduate
              research in climate-responsive architecture.
            </p>
          </div>
          <ol className="lg:col-span-8 space-y-12">
            {[
              [
                "M.Sc. Architecture (in progress)",
                "Research: Climate-Responsive Architecture — Integrating Passive Design Strategies for the Yobe State Secretariat, Damaturu. Focus on passive cooling, energy efficiency, natural ventilation and sustainable design for hot-dry climates.",
              ],
              [
                "National Youth Service Corps (NYSC)",
                "Completed the mandatory NYSC programme in Nigeria — practical professional experience with Lenzo Homes Ltd, contributing to national development.",
              ],
              [
                "B.Tech. Architecture — Second Class Upper (2:1)",
                "Modibbo Adama University (then Federal University of Technology, Yola). Foundation in architectural design, construction technology, building services and sustainable design.",
              ],
              [
                "SSCE — Evangel College, Gombe",
                "Secondary education with a comprehensive academic background; developed leadership, teamwork, communication and analytical skills.",
              ],
              [
                "Primary Certificate — Leaders Private School (LPS)",
                "Nursery and primary education — literacy, numeracy, critical thinking and character within a disciplined environment.",
              ],
            ].map(([t, d], i) => (
              <li key={t} className="grid grid-cols-[auto_1fr] gap-8 items-baseline border-b border-border pb-10">
                <span className="font-display text-5xl text-clay tabular-nums italic">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-2xl">{t}</h3>
                  <p className="mt-3 text-muted-foreground leading-relaxed max-w-xl">
                    {d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-border bg-ink/60">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-24 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-4">
            <p className="eyebrow">Practice</p>
            <h2 className="mt-4 font-display text-4xl">Areas of work.</h2>
          </div>
          <ul className="lg:col-span-8 grid sm:grid-cols-2 gap-x-10 gap-y-6 text-base">
            {[
              "Architectural design & project management",
              "Construction supervision & quality assurance",
              "Sustainable & climate-responsive building design",
              "Health, Safety & Environmental (HSE) management",
              "Real estate development",
              "Property management",
            ].map((t) => (
              <li key={t} className="border-t border-border pt-4">
                <span className="text-clay mr-3">—</span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}