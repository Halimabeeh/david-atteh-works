import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/integrations/supabase/client";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Manage projects — David Atteh" },
      { name: "robots", content: "noindex,nofollow" },
    ],
  }),
  component: Admin,
});

type ProjectRow = {
  id: string;
  title: string;
  caption: string;
  location: string;
  image_url: string;
  pdf_url: string | null;
  sort_order: number;
  created_at: string;
};

const emptyForm = {
  title: "",
  caption: "",
  location: "",
  imageFile: null as File | null,
  pdfFile: null as File | null,
};

async function isAdmin(userId: string) {
  const { data } = await supabase.rpc("has_role", {
    _user_id: userId,
    _role: "admin",
  });
  return !!data;
}

async function uploadToBucket(file: File, kind: "image" | "pdf"): Promise<string> {
  const ext = file.name.split(".").pop()?.toLowerCase() ?? (kind === "pdf" ? "pdf" : "jpg");
  const path = `${kind}s/${Date.now()}-${Math.random().toString(36).slice(2, 8)}.${ext}`;
  const up = await supabase.storage.from("project-photos").upload(path, file, {
    cacheControl: "31536000",
    upsert: false,
  });
  if (up.error) throw up.error;
  const signed = await supabase.storage
    .from("project-photos")
    .createSignedUrl(path, 60 * 60 * 24 * 365 * 10); // 10 years
  if (signed.error) throw signed.error;
  return signed.data.signedUrl;
}

function Admin() {
  const navigate = useNavigate();
  const [rows, setRows] = useState<ProjectRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [email, setEmail] = useState<string>("");
  const dragId = useRef<string | null>(null);
  const formRef = useRef<HTMLFormElement | null>(null);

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
      if (error || !user) return navigate({ to: "/auth" });
      setEmail(user.email ?? "");
      const admin = await isAdmin(user.id);
      if (!admin) {
        await supabase.auth.signOut();
        navigate({ to: "/auth" });
      }
    });
    load();
  }, []);

  function resetForm() {
    setForm(emptyForm);
    setEditingId(null);
    formRef.current?.reset();
  }

  function startEdit(r: ProjectRow) {
    setEditingId(r.id);
    setForm({
      title: r.title,
      caption: r.caption,
      location: r.location ?? "",
      imageFile: null,
      pdfFile: null,
    });
    formRef.current?.reset();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function signOut() {
    await supabase.auth.signOut();
    navigate({ to: "/auth" });
  }

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!editingId && !form.imageFile) {
      setError("Please choose a cover image.");
      return;
    }
    setSaving(true);
    try {
      let image_url: string | undefined;
      let pdf_url: string | null | undefined;
      if (form.imageFile) image_url = await uploadToBucket(form.imageFile, "image");
      if (form.pdfFile) pdf_url = await uploadToBucket(form.pdfFile, "pdf");

      if (editingId) {
        const patch: {
          title: string;
          caption: string;
          location: string;
          image_url?: string;
          pdf_url?: string;
        } = {
          title: form.title.trim(),
          caption: form.caption.trim(),
          location: form.location.trim(),
        };
        if (image_url) patch.image_url = image_url;
        if (pdf_url) patch.pdf_url = pdf_url;
        const { error } = await supabase.from("projects").update(patch).eq("id", editingId);
        if (error) throw error;
      } else {
        const maxOrder = rows.reduce((m, r) => Math.max(m, r.sort_order), 0);
        const { error } = await supabase.from("projects").insert({
          title: form.title.trim(),
          caption: form.caption.trim(),
          location: form.location.trim(),
          image_url: image_url!,
          pdf_url: pdf_url ?? null,
          sort_order: maxOrder + 10,
        });
        if (error) throw error;
      }
      resetForm();
      await load();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Save failed");
    } finally {
      setSaving(false);
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this project? This cannot be undone.")) return;
    const { error } = await supabase.from("projects").delete().eq("id", id);
    if (error) return setError(error.message);
    if (editingId === id) resetForm();
    await load();
  }

  async function reorder(fromId: string, toId: string) {
    if (fromId === toId) return;
    const list = [...rows];
    const fromIdx = list.findIndex((r) => r.id === fromId);
    const toIdx = list.findIndex((r) => r.id === toId);
    if (fromIdx < 0 || toIdx < 0) return;
    const [moved] = list.splice(fromIdx, 1);
    list.splice(toIdx, 0, moved);
    // Renumber
    const renumbered = list.map((r, i) => ({ ...r, sort_order: (i + 1) * 10 }));
    setRows(renumbered);
    const updates = renumbered.map((r) =>
      supabase.from("projects").update({ sort_order: r.sort_order }).eq("id", r.id),
    );
    const results = await Promise.all(updates);
    const firstErr = results.find((r) => r.error);
    if (firstErr?.error) {
      setError(firstErr.error.message);
      await load();
    }
  }

  return (
    <div className="pt-32 pb-24">
      <div className="mx-auto max-w-5xl px-6 lg:px-10">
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
            className="text-xs uppercase tracking-[0.3em] text-muted-foreground hover:text-clay border border-border px-4 py-2"
          >
            Sign out
          </button>
        </div>

        <form
          ref={formRef}
          onSubmit={submit}
          className="mt-12 border border-border p-6 lg:p-8 space-y-5 bg-ink/30"
        >
          <div className="flex items-center justify-between">
            <h2 className="font-display text-xl font-light">
              {editingId ? "Edit project" : "Add a new project"}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={resetForm}
                className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-clay"
              >
                Cancel edit
              </button>
            )}
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Title</label>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="e.g. 5-Bedroom Duplex + BQ"
                className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-clay"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Location</label>
              <input
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                placeholder="e.g. Lifecamp, Abuja"
                className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-clay"
              />
            </div>
          </div>

          <div>
            <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">Caption</label>
            <textarea
              value={form.caption}
              onChange={(e) => setForm({ ...form, caption: e.target.value })}
              rows={3}
              placeholder="Short description shown under the photo"
              className="w-full bg-transparent border border-border px-4 py-3 text-sm focus:outline-none focus:border-clay resize-y"
            />
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                Cover image {editingId && <span className="normal-case tracking-normal text-muted-foreground/70">(leave empty to keep current)</span>}
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setForm({ ...form, imageFile: e.target.files?.[0] ?? null })}
                className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-clay file:text-background file:cursor-pointer file:uppercase file:tracking-[0.2em] file:text-xs"
              />
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-[0.3em] text-muted-foreground mb-2">
                PDF (optional)
              </label>
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setForm({ ...form, pdfFile: e.target.files?.[0] ?? null })}
                className="w-full text-sm file:mr-4 file:py-2 file:px-4 file:border-0 file:bg-border file:text-foreground file:cursor-pointer file:uppercase file:tracking-[0.2em] file:text-xs"
              />
            </div>
          </div>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            type="submit"
            disabled={saving}
            className="bg-clay text-background font-medium px-6 py-3 text-sm uppercase tracking-[0.2em] disabled:opacity-50"
          >
            {saving ? "Saving…" : editingId ? "Save changes" : "Add project"}
          </button>
        </form>

        <div className="mt-16">
          <div className="flex items-baseline justify-between mb-6">
            <h2 className="font-display text-2xl font-light">
              Projects {rows.length > 0 && <span className="text-muted-foreground text-base">({rows.length})</span>}
            </h2>
            {rows.length > 1 && (
              <p className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground">
                Drag ⋮⋮ to reorder
              </p>
            )}
          </div>

          {loading ? (
            <p className="text-sm text-muted-foreground">Loading…</p>
          ) : rows.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              No projects yet. Add your first one above — it will appear on the Works page.
            </p>
          ) : (
            <ul className="space-y-3">
              {rows.map((r) => (
                <li
                  key={r.id}
                  draggable
                  onDragStart={() => { dragId.current = r.id; }}
                  onDragOver={(e) => e.preventDefault()}
                  onDrop={(e) => {
                    e.preventDefault();
                    if (dragId.current) reorder(dragId.current, r.id);
                    dragId.current = null;
                  }}
                  className={`flex gap-4 border border-border bg-background p-3 items-center ${
                    editingId === r.id ? "border-clay" : ""
                  }`}
                >
                  <span
                    className="cursor-grab text-muted-foreground hover:text-clay select-none px-1"
                    aria-hidden
                    title="Drag to reorder"
                  >
                    ⋮⋮
                  </span>
                  <div className="h-20 w-28 flex-shrink-0 bg-ink overflow-hidden">
                    <img src={r.image_url} alt={r.title} className="h-full w-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="font-display text-base font-light truncate">{r.title}</h3>
                    {r.location && (
                      <p className="text-xs uppercase tracking-[0.25em] text-clay/80 mt-0.5">{r.location}</p>
                    )}
                    {r.caption && (
                      <p className="text-xs text-muted-foreground leading-relaxed mt-1 line-clamp-2">{r.caption}</p>
                    )}
                    {r.pdf_url && (
                      <a
                        href={r.pdf_url}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-1 inline-block text-[10px] uppercase tracking-[0.25em] text-clay hover:underline"
                      >
                        View PDF ↗
                      </a>
                    )}
                  </div>
                  <div className="flex flex-col gap-2">
                    <button
                      type="button"
                      onClick={() => startEdit(r)}
                      className="text-[10px] uppercase tracking-[0.3em] border border-border px-3 py-1.5 hover:border-clay hover:text-clay"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(r.id)}
                      className="text-[10px] uppercase tracking-[0.3em] text-muted-foreground hover:text-red-400"
                    >
                      Delete
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}