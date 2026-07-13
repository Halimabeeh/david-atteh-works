import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/auth")({
  head: () => ({
    meta: [
      { title: "Studio access — Maryam Bornoma" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: AuthPage,
});

function AuthPage() {
  const navigate = useNavigate();
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      if (data.session) navigate({ to: "/admin" });
    });
  }, [navigate]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setNotice(null);
    setLoading(true);
    try {
      if (mode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: { emailRedirectTo: `${window.location.origin}/admin` },
        });
        if (error) throw error;
        if (data.session) {
          navigate({ to: "/admin" });
        } else {
          setNotice("Account created. Check your inbox to confirm your email, then sign in.");
          setMode("signin");
        }
      } else {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        navigate({ to: "/admin" });
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="pt-32 pb-24 min-h-screen">
      <div className="mx-auto max-w-md px-6">
        <p className="eyebrow">Studio · Private</p>
        <h1 className="mt-4 font-display text-4xl font-light">
          {mode === "signup" ? "Create account" : "Sign in"}
        </h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {mode === "signup"
            ? "Set up the studio account to manage projects."
            : "Access the studio admin panel to manage projects."}
        </p>

        <div className="mt-6 flex gap-2 text-[10px] uppercase tracking-[0.3em]">
          <button
            type="button"
            onClick={() => { setMode("signin"); setError(null); setNotice(null); }}
            className={`px-4 py-2 border ${mode === "signin" ? "border-clay text-clay" : "border-border text-muted-foreground hover:text-clay"}`}
          >
            Sign in
          </button>
          <button
            type="button"
            onClick={() => { setMode("signup"); setError(null); setNotice(null); }}
            className={`px-4 py-2 border ${mode === "signup" ? "border-clay text-clay" : "border-border text-muted-foreground hover:text-clay"}`}
          >
            Sign up
          </button>
        </div>

        <form onSubmit={submit} className="mt-10 space-y-5">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Password</label>
            <input
              type="password"
              required
              minLength={8}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          {notice && <p className="text-sm text-clay">{notice}</p>}
          <button
            type="submit"
            disabled={loading}
            className="w-full bg-clay text-background font-medium py-3 text-sm uppercase tracking-[0.2em] disabled:opacity-50"
          >
            {loading ? "…" : mode === "signup" ? "Create account" : "Sign in"}
          </button>
        </form>
      </div>
    </div>
  );
}
