import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Manage projects — Maryam Bornoma" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});

type ProjectRow = {
  id: string;
  title: string;
  caption: string;
  image_url: string;
  sort_order: number;
  created_at: string;
};

async function isAdmin(userId: string) {
  const { data } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });
  return !!data;
}


function Admin() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [title, setTitle] = useState("");
  const [caption, setCaption] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState<string>("");

  async function load() {
    setLoading(true);
    const { data, error } = await supabase
      .from("projects")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false });
    if (error) setError(error.message);
    setRows((data ?? []) as ProjectRow[]);
    setLoading(false);
  }

  useEffect(() => {
    supabase.auth.getUser().then(async ({ data, error }) => {
      const user = data.user;
      if (error || !user) {
        navigate({ to: "/auth" });
        return;
      }
      setEmail(user.email ?? "");
      const admin = await isAdmin(user.id);
      if (!admin) {
        await supabase.auth.signOut();
        navigate({ to: "/auth" });
      }
    });
    load();
  }, []);

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!file) {
      setError("Please choose a photo.");
      return;
    }
    setError(null);
    setSaving(true);
    try {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "jpg";
      const path = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
      const up = await supabase.storage.from("project-photos").upload(path, file, {
        cacheControl: "31536000",
        upsert: false,
      });
      if (up.error) throw up.error;
      const signed = await supabase.storage
        .from("project-photos")
        .createSignedUrl(path, 60 * 60 * 24 * 365 * 10); // 10 years
      if (signed.error) throw signed.error;
      const image_url = signed.data.signedUrl;
      const ins = await supabase.from("projects").insert({
        title: title.trim(),
        caption: caption.trim(),
        image_url,
        sort_order: 0,
      });
      if (ins.error) throw ins.error;
      setTitle("");
      setCaption("");
      setFile(null);
      const el = document.getElementById("photo-input") as HTMLInputElement | null;
      if (el) el.value = "";
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this project?")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) {
      setError(error.message);
      return;
    }
    await load();
  }

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-4xl px-6 lg:px-10">
        <div className="flex items-start justify-between gap-6 flex-wrap">
          <div>
            <p className="eyebrow">Studio · Admin</p>
            <h1 className="mt-4 font-display text-5xl font-light">Manage projects</h1>
            {email && (
              <p className="mt-2 text-sm text-muted-foreground">Signed in as {email}</p>
            )}
          </div>
          <button
            type="button"
            onClick={signOut}
            className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-gold border border-border px-4 py-2"
          >
            Sign out
          </button>
        </div>

        <form onSubmit={submit} className="mt-12 border border-border p-6 lg:p-8 space-y-5 bg-ink/30">
          <h2 className="font-display text-xl font-light">Add a new project</h2>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Title</label>
            <input
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 3-bedroom outpost apartment"
              className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Caption</label>
            <textarea
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              rows={3}
              placeholder="Short description shown under the photo"
              className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-gold resize-y"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Photo</label>
            <input
              id="photo-input"
              type="file"
              accept="image/*"
              required
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-gold file:text-background file:cursor-pointer file:uppercase file:tracking-[0.2em] file:text-xs"
            />
          </div>
          {error && <p className="text-sm text-red-400">{error}</p>}
          <button
            type="submit"
            disabled={saving}
            className="bg-gold text-background font-medium px-6 py-3 text-sm uppercase tracking-[0.2em] disabled:opacity-50"
          >
            {saving ? "Uploading…" : "Add project"}
          </button>
        </form>

        <div className="mt-16">
          <h2 className="font-display text-2xl font-light mb-6">
            Your projects {rows.length > 0 && <span className="text-muted-foreground text-base">({rows.length})</span>}
          </h2>
          {loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No projects yet. Add your first one above — it will appear on the Projects page.
            </p>
          ) : (
            <div className="grid sm:grid-cols-2 gap-6">
              {rows.map((r) => (
                <article key={r.id} className="border border-border bg-background">
                  <div className="aspect-[4/3] bg-ink overflow-hidden">
                    <img src={r.image_url} alt={r.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-lg font-light">{r.title}</h3>
                    {r.caption && (
                      <p className="mt-2 text-sm text-muted-foreground leading-relaxed">{r.caption}</p>
                    )}
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      className="mt-4 text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}