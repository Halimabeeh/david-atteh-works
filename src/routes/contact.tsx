import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact — David Atteh" },
      {
        name: "description",
        content:
          "Contact David Atteh — architect based in Abuja, Nigeria, working with International Eco Solutions on climate-responsive projects.",
      },
      { property: "og:title", content: "Contact — David Atteh" },
      { property: "og:description", content: "Begin a conversation about a residential, commercial or climate-responsive project." },
    ],
  }),
  component: Contact,
});

function Contact() {
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const location = String(fd.get("location") || "").trim();
    const message = String(fd.get("message") || "").trim();

    const subject = `Studio enquiry from ${name || "website visitor"}`;
    const body =
      `Name: ${name}\n` +
      `Email: ${email}\n` +
      `Project location: ${location}\n\n` +
      `${message}\n`;

    window.location.href =
      `mailto:davidatteh2015@gmail.com?subject=${encodeURIComponent(subject)}` +
      `&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <div className="pt-32">
      <section className="mx-auto max-w-7xl px-6 lg:px-10 pb-24 grid lg:grid-cols-12 gap-16">
        <div className="lg:col-span-6">
          <p className="eyebrow">Correspondence</p>
          <h1 className="mt-6 font-display text-5xl lg:text-7xl leading-[1] tracking-[-0.02em]">
            Begin a <em className="text-clay">conversation.</em>
          </h1>
          <p className="mt-8 text-lg text-muted-foreground max-w-md leading-relaxed">
            Every enquiry is answered personally. Tell me a little about the
            site, the brief, and the climate the building has to live in.
          </p>

          <dl className="mt-14 space-y-8">
            {[
              ["Personal", "davidatteh2015@gmail.com", "mailto:davidatteh2015@gmail.com"],
              ["Practice", "enquiries@internationalecosolutions.com.au", "mailto:enquiries@internationalecosolutions.com.au"],
              ["Telephone", "+234 813 297 1848", "tel:+2348132971848"],
              ["Based in", "Abuja, Nigeria", null],
              ["Company", "International Eco Solutions", null],
            ].map(([k, v, href]) => (
              <div key={k} className="border-t border-border pt-4 grid grid-cols-[auto_1fr] gap-6 items-baseline">
                <dt className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground w-32">
                  {k}
                </dt>
                {href ? (
                  <dd className="font-display text-xl text-clay break-all">
                    <a href={href as string} className="hover:underline">{v}</a>
                  </dd>
                ) : (
                  <dd className="font-display text-xl text-clay">{v}</dd>
                )}
              </div>
            ))}
          </dl>
        </div>

        <form
          className="lg:col-span-6 bg-ink p-10 lg:p-12 border border-border"
          onSubmit={handleSubmit}
        >
          <p className="eyebrow">Enquiry</p>
          <h2 className="mt-3 font-display text-3xl">Write to the studio.</h2>
          <div className="mt-10 grid gap-8">
            <Field label="Name" name="name" />
            <Field label="Email" name="email" type="email" />
            <Field label="Project location" name="location" />
            <div>
              <label className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Message
              </label>
              <textarea
                name="message"
                rows={5}
                className="mt-3 w-full bg-transparent border-b border-border focus:border-clay outline-none py-2 text-base resize-none transition-colors"
              />
            </div>
            <button
              type="submit"
              className="mt-4 group inline-flex items-center gap-3 text-sm tracking-[0.25em] uppercase text-clay w-fit"
            >
              Send enquiry
              <span className="h-px w-12 bg-clay transition-all group-hover:w-20" />
            </button>
            {sent && (
              <p className="text-xs text-muted-foreground">
                Your email app should have opened with the message ready to send. If nothing happened, please email <a className="text-clay hover:underline" href="mailto:davidatteh2015@gmail.com">davidatteh2015@gmail.com</a> directly.
              </p>
            )}
          </div>
        </form>
      </section>
    </div>
  );
}

function Field({ label, name, type = "text" }: { label: string; name: string; type?: string }) {
  return (
    <div>
      <label htmlFor={name} className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        className="mt-3 w-full bg-transparent border-b border-border focus:border-clay outline-none py-2 text-base transition-colors"
      />
    </div>
  );
}