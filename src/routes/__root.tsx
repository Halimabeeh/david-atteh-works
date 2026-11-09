import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "David Atteh — Architect · Climate-Responsive Design" },
      { name: "description", content: "David Atteh is an architect based in Abuja, Nigeria — designing residential, commercial and climate-responsive buildings through International Eco Solutions." },
      { name: "author", content: "David Atteh" },
      { property: "og:title", content: "David Atteh — Architect · Climate-Responsive Design" },
      { property: "og:description", content: "Architecture rooted in Abuja — passive design, climate response, considered detail." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
    links: [
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Work+Sans:wght@300;400;500;600&display=swap",
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <div className="min-h-screen bg-background text-foreground">
        <SiteHeader />
        <main>
          <Outlet />
        </main>
        <SiteFooter />
      </div>
    </QueryClientProvider>
  );
}

function SiteHeader() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 backdrop-blur-md bg-background/70 border-b border-border">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 h-16 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-6">
        <Link to="/" className="flex items-baseline gap-3 min-w-0">
          <span className="font-display text-2xl tracking-tight truncate">
            David Atteh
          </span>
          <span className="hidden sm:inline text-[10px] uppercase tracking-[0.32em] text-clay">
            Architect · Abuja
          </span>
        </Link>
        <nav className="flex items-center gap-6 sm:gap-10 text-sm">
          {[
            { to: "/", label: "Index" },
            { to: "/projects", label: "Works" },
            { to: "/about", label: "Profile" },
            { to: "/contact", label: "Contact" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              activeOptions={{ exact: true }}
              className="text-muted-foreground hover:text-clay transition-colors"
              activeProps={{ className: "text-clay" }}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

function SiteFooter() {
  return (
    <footer className="border-t border-border mt-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10 py-16 grid gap-10 md:grid-cols-3">
        <div>
          <p className="eyebrow">Practice</p>
          <h3 className="mt-3 text-3xl font-display">David Atteh</h3>
          <p className="mt-3 text-sm text-muted-foreground max-w-xs leading-relaxed">
            Architect and climate-responsive designer working out of Abuja
            with <span className="text-clay">International Eco Solutions</span>.
          </p>
        </div>
        <div>
          <p className="eyebrow">Based in</p>
          <p className="mt-3 text-sm leading-relaxed">
            Abuja, Nigeria<br />
            Available across West Africa
          </p>
        </div>
        <div>
          <p className="eyebrow">Correspondence</p>
          <a href="mailto:davidatteh2015@gmail.com" className="mt-3 block text-sm hover:text-clay transition-colors break-all">
            davidatteh2015@gmail.com
          </a>
          <a href="mailto:enquiries@internationalecosolutions.com.au" className="block text-sm text-muted-foreground hover:text-clay transition-colors break-all">
            enquiries@internationalecosolutions.com.au
          </a>
          <a href="tel:+2348132971848" className="block text-sm text-muted-foreground hover:text-clay transition-colors">
            +234 813 297 1848
          </a>
        </div>
      </div>
      <div className="border-t border-border">
        <div className="mx-auto max-w-7xl px-6 lg:px-10 py-6 flex flex-wrap items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© {new Date().getFullYear()} David Atteh · International Eco Solutions</p>
          <p className="tracking-[0.3em] uppercase">Abuja</p>
        </div>
      </div>
    </footer>
  );
}
