"use client";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { formatDate, type Post, type PostBlock, type PostImage } from "@/content/posts";
import PostBody, { PostFigure } from "@/components/PostBody";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Icon } from "@/components/ui/icons";
import { measure, uploadImage } from "@/components/admin/upload";
import { markdownToBlocks, readingMinutes } from "@/components/admin/markdown";

const input = "w-full rounded-[3px] border border-rule bg-card px-3 py-2 text-[15px] outline-none transition-colors focus:border-[var(--accent)]";
const label = "eyebrow mb-1.5 block";
const mini = "grid h-7 min-w-7 place-items-center rounded-[2px] border border-rule px-1.5 text-[12px] text-muted transition-colors hover:border-[var(--accent)] hover:text-ink disabled:opacity-30";

type Kind = "p" | "h" | "list" | "quote" | "img";
const KINDS: { kind: Kind; label: string }[] = [
  { kind: "p", label: "Paragraph" },
  { kind: "h", label: "Heading" },
  { kind: "list", label: "List" },
  { kind: "quote", label: "Quote" },
  { kind: "img", label: "Image" },
];
const kindOf = (b: PostBlock): Kind => ("img" in b ? "img" : "h" in b ? "h" : "list" in b ? "list" : "quote" in b ? "quote" : "p");
const blank = (k: Kind): PostBlock => (k === "h" ? { h: "" } : k === "list" ? { list: [""] } : k === "quote" ? { quote: "" } : k === "img" ? { img: "", alt: "" } : { p: "" });

type Row = { id: number; b: PostBlock };
let seq = 0;
const rows = (body: PostBlock[]): Row[] => body.map((b) => ({ id: ++seq, b }));

const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[̀-ͯ]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80);

/** JSON with sorted keys, so field order never counts as a change. */
const stable = (v: unknown): string =>
  JSON.stringify(v, (_k, x) => (x && typeof x === "object" && !Array.isArray(x) ? Object.fromEntries(Object.entries(x).sort(([a], [b]) => a.localeCompare(b))) : x));

const EMPTY: Post = { slug: "", title: "", category: "", mins: 1, summary: "", body: [{ p: "" }], draft: true, date: new Date().toISOString().slice(0, 10) };

// ───────────── Image picker (upload, drop, paste URL) ─────────────

function ImagePicker({ value, onChange, compact = false }: { value?: PostImage; onChange: (v: PostImage | undefined) => void; compact?: boolean }) {
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [over, setOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const take = async (file?: File | null) => {
    if (!file) return;
    setBusy(true); setErr(null);
    try {
      const up = await uploadImage(file);
      onChange({ url: up.url, w: up.w, h: up.h, alt: value?.alt ?? "" });
    } catch (e) {
      setErr(e instanceof Error ? e.message : "Upload failed.");
    } finally {
      setBusy(false);
    }
  };
  const fromUrl = async () => {
    const url = window.prompt("Image URL (https://…)");
    if (!url) return;
    if (!/^https:\/\//.test(url)) { setErr("Use an https:// link."); return; }
    const dims = await measure(url);
    onChange({ url, ...dims, alt: value?.alt ?? "" });
  };

  if (value?.url) {
    return (
      <div className="grid gap-3">
        <div className="overflow-hidden rounded-[3px] border border-rule bg-card">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={value.url} alt="" className={`w-full object-cover ${compact ? "max-h-56" : "max-h-80"}`} />
        </div>
        <label className="block">
          <span className={label}>Alt text <span className="text-faint normal-case">(describe the image; required)</span></span>
          <input className={input} value={value.alt} onChange={(e) => onChange({ ...value, alt: e.target.value })} placeholder="e.g. Waitlist growth chart, Jan to Mar" />
        </label>
        <div className="flex flex-wrap gap-3 text-[13.5px]">
          <button type="button" className="tlink" onClick={() => fileRef.current?.click()} disabled={busy}>{busy ? "Uploading…" : "Replace"}</button>
          <button type="button" className="text-muted hover:text-ink" onClick={() => onChange(undefined)}>Remove</button>
          {err && <span className="text-[#d14343]">{err}</span>}
        </div>
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => take(e.target.files?.[0])} />
      </div>
    );
  }

  return (
    <div
      onDragOver={(e) => { e.preventDefault(); setOver(true); }}
      onDragLeave={() => setOver(false)}
      onDrop={(e) => { e.preventDefault(); setOver(false); take(e.dataTransfer.files?.[0]); }}
      className={`grid place-items-center gap-2 rounded-[3px] border border-dashed px-4 text-center transition-colors ${compact ? "py-6" : "py-10"} ${over ? "border-[var(--accent)] bg-[var(--accent-soft)]" : "border-rule bg-card"}`}
    >
      <p className="text-[14px] text-muted">{busy ? "Uploading to the CDN…" : "Drop an image here"}</p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button type="button" className="btn btn-ghost !h-9 !text-[13.5px]" onClick={() => fileRef.current?.click()} disabled={busy}>Choose file</button>
        <button type="button" className="text-[13.5px] text-muted hover:text-ink" onClick={fromUrl} disabled={busy}>or paste a link</button>
      </div>
      <p className="text-[12px] text-faint">JPG, PNG, WebP, AVIF or GIF. Big photos are resized to 2000px.</p>
      {err && <p className="text-[13px] text-[#d14343]">{err}</p>}
      <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => take(e.target.files?.[0])} />
    </div>
  );
}

// ───────────── One block ─────────────

function BlockField({ b, onChange }: { b: PostBlock; onChange: (b: PostBlock) => void }) {
  const grow = (e: React.FormEvent<HTMLTextAreaElement>) => { const t = e.currentTarget; t.style.height = "auto"; t.style.height = `${t.scrollHeight + 2}px`; };
  if ("img" in b)
    return (
      <div className="grid gap-3">
        <ImagePicker compact value={b.img ? { url: b.img, alt: b.alt, w: b.width, h: b.height } : undefined} onChange={(v) => onChange(v ? { img: v.url, alt: v.alt, width: v.w, height: v.h, caption: b.caption } : { img: "", alt: "" })} />
        {b.img && <input className={input} value={b.caption ?? ""} onChange={(e) => onChange({ ...b, caption: e.target.value })} placeholder="Caption (optional)" />}
      </div>
    );
  if ("h" in b) return <input className={`${input} serif text-[22px] tracking-[-0.02em]`} value={b.h} onChange={(e) => onChange({ h: e.target.value })} placeholder="Heading" />;
  if ("quote" in b) return <textarea className={`${input} serif italic text-[19px]`} rows={2} onInput={grow} value={b.quote} onChange={(e) => onChange({ quote: e.target.value })} placeholder="A line worth quoting" />;
  if ("list" in b)
    return (
      <label className="block">
        <textarea className={input} rows={Math.max(3, b.list.length + 1)} value={b.list.join("\n")} onChange={(e) => onChange({ list: e.target.value.split("\n") })} placeholder={"One item per line\nSecond item"} />
        <span className="mt-1 block text-[12px] text-faint">One item per line.</span>
      </label>
    );
  return <textarea className={`${input} leading-relaxed`} rows={4} onInput={grow} value={b.p} onChange={(e) => onChange({ p: e.target.value })} placeholder="Write…" />;
}

// ───────────── Editor ─────────────

export default function PostEditor({ initial, isNew, related, categories }: { initial?: Post; isNew: boolean; related: { slug: string; title: string }[]; categories: string[] }) {
  const router = useRouter();
  const start = initial ?? EMPTY;
  const [post, setPost] = useState<Omit<Post, "body">>(() => { const { body: _b, ...rest } = start; void _b; return rest; });
  const [blocks, setBlocks] = useState<Row[]>(() => rows(start.body));
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [minsTouched, setMinsTouched] = useState(!isNew);
  const [tab, setTab] = useState<"write" | "preview">("write");
  // Wide screens: editor and live preview side by side (no tabs).
  const [wide, setWide] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1280px)");
    const on = () => setWide(mq.matches);
    on(); mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  const [importing, setImporting] = useState<string | null>(null);
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });
  const savedRef = useRef(stable(start));

  const body = useMemo(() => blocks.map((r) => r.b), [blocks]);
  const full: Post = useMemo(() => ({ ...post, body }), [post, body]);
  const dirty = stable(full) !== savedRef.current;

  // Auto slug (new posts) and auto reading time, until edited by hand.
  const set = <K extends keyof Post>(k: K, v: Post[K]) => setPost((p) => ({ ...p, [k]: v }));
  useEffect(() => { if (!slugTouched) setPost((p) => ({ ...p, slug: slugify(p.title) })); }, [post.title, slugTouched]);
  useEffect(() => { if (!minsTouched) setPost((p) => ({ ...p, mins: readingMinutes(body) })); }, [body, minsTouched]);

  const setBlock = (id: number, b: PostBlock) => setBlocks((rs) => rs.map((r) => (r.id === id ? { ...r, b } : r)));
  const addBlock = (k: Kind, after?: number) =>
    setBlocks((rs) => {
      const row = { id: ++seq, b: blank(k) };
      if (after === undefined) return [...rs, row];
      const i = rs.findIndex((r) => r.id === after);
      return [...rs.slice(0, i + 1), row, ...rs.slice(i + 1)];
    });
  const move = (i: number, d: -1 | 1) => setBlocks((rs) => { const j = i + d; if (j < 0 || j >= rs.length) return rs; const c = rs.slice(); [c[i], c[j]] = [c[j], c[i]]; return c; });
  const remove = (id: number) => setBlocks((rs) => rs.filter((r) => r.id !== id));
  const convert = (id: number, k: Kind) =>
    setBlocks((rs) => rs.map((r) => {
      if (r.id !== id) return r;
      const b0 = r.b;
      const text = "img" in b0 ? "" : "p" in b0 ? b0.p : "h" in b0 ? b0.h : "quote" in b0 ? b0.quote : b0.list.join("\n");
      const b: PostBlock = k === "p" ? { p: text } : k === "h" ? { h: text } : k === "quote" ? { quote: text } : k === "list" ? { list: text.split("\n") } : blank("img");
      return { ...r, b };
    }));

  // Clean before sending: drop empty list lines and empty trailing paragraphs.
  const payload = (): Post => ({
    ...full,
    body: full.body
      .map((b) => ("list" in b ? { list: b.list.map((x) => x.trim()).filter(Boolean) } : b))
      .filter((b) => !("p" in b && !b.p.trim()) && !("list" in b && !b.list.length)),
  });

  const save = useCallback(async (publish?: boolean) => {
    const out = payload();
    if (publish !== undefined) out.draft = !publish || undefined;
    setStatus({ kind: "busy" });
    const url = isNew ? "/api/admin/posts" : `/api/admin/posts/${initial!.slug}`;
    const res = await fetch(url, { method: isNew ? "POST" : "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ post: out }) });
    if (res.status === 401) { router.replace("/admin/login"); return; }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) { setStatus({ kind: "err", msg: data.error ?? "Save failed." }); return; }
    const saved: Post = data.post;
    savedRef.current = stable(saved);
    setPost(() => { const { body: _b, ...rest } = saved; void _b; return rest; });
    setBlocks(rows(saved.body));
    setStatus({ kind: "ok", msg: saved.draft ? "Draft saved." : "Saved. Live on the site." });
    if (isNew || saved.slug !== initial?.slug) router.replace(`/admin/blog/${saved.slug}`);
    router.refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [full, isNew, initial, router]);

  const del = async () => {
    if (isNew) { router.push("/admin/blog"); return; }
    if (!window.confirm(`Delete “${post.title || initial!.slug}”? This removes it from the site and can't be undone.`)) return;
    setStatus({ kind: "busy" });
    const res = await fetch(`/api/admin/posts/${initial!.slug}`, { method: "DELETE" });
    if (!res.ok) { setStatus({ kind: "err", msg: "Delete failed." }); return; }
    savedRef.current = stable(full);
    router.push("/admin/blog");
    router.refresh();
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); if (dirty) save(); } };
    const onLeave = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("beforeunload", onLeave); };
  }, [dirty, save]);

  const applyImport = () => {
    const parsed = markdownToBlocks(importing ?? "");
    if (!parsed.length) { setImporting(null); return; }
    const onlyEmpty = blocks.length === 1 && "p" in blocks[0].b && !blocks[0].b.p.trim();
    setBlocks((rs) => (onlyEmpty ? rows(parsed) : [...rs, ...rows(parsed)]));
    setImporting(null);
  };

  const busy = status.kind === "busy";
  const live = !isNew && !initial?.draft;

  return (
    <main className={`mx-auto w-full px-4 pb-32 pt-8 md:px-8 ${wide ? "max-w-[1760px]" : "max-w-[1100px]"}`}>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="min-w-0">
          <Link href="/admin/blog" className="eyebrow transition-colors hover:text-ink"><Icon name="arrow-left" className="mr-2" />All posts</Link>
          <h1 className="serif mt-3 truncate text-[clamp(28px,4vw,40px)] leading-[1.05] tracking-[-0.035em]">{isNew ? "New post" : post.title || "Untitled"}</h1>
        </div>
        {!wide && <div className="tags flex items-center gap-2" role="tablist" aria-label="Editor view">
          {(["write", "preview"] as const).map((t) => (
            <button key={t} type="button" role="tab" aria-selected={tab === t} onClick={() => setTab(t)} className="tag" style={{ ["--tag-bg" as string]: tab === t ? "var(--t1)" : "var(--card)" }}>
              {t === "write" ? "Write" : "Preview"}
            </button>
          ))}
        </div>}
      </div>

      {wide ? (
        <div className="mt-8 grid grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-8">
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* Main column: title, summary, body */}
          <div className="grid min-w-0 content-start gap-6">
            <label className="block">
              <span className={label}>Title</span>
              <input className={`${input} serif text-[26px] tracking-[-0.03em]`} value={post.title} onChange={(e) => set("title", e.target.value)} placeholder="A short, concrete title" autoFocus={isNew} />
            </label>
            <label className="block">
              <span className={label}>Summary <span className="normal-case text-faint">(shown in lists and link previews)</span></span>
              <textarea className={input} rows={2} value={post.summary} onChange={(e) => set("summary", e.target.value)} placeholder="One sentence on what the reader learns." />
            </label>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">Body</span>
                <button type="button" className="text-[13px] text-muted hover:text-ink" onClick={() => setImporting(importing === null ? "" : null)}>
                  {importing === null ? "Paste text / Markdown" : "Cancel import"}
                </button>
              </div>

              {importing !== null && (
                <div className="card mb-4 grid gap-3 p-4">
                  <textarea className={`${input} font-mono text-[13px]`} rows={10} value={importing} onChange={(e) => setImporting(e.target.value)} placeholder={"Paste your draft. Supported:\n# Heading\n- list item\n> quote\n![alt text](https://image-url)\nBlank lines separate paragraphs."} autoFocus />
                  <div className="flex items-center gap-3">
                    <button type="button" className="btn btn-ghost !h-9" onClick={applyImport}>Add as blocks</button>
                    <span className="text-[12.5px] text-faint">{markdownToBlocks(importing).length} blocks</span>
                  </div>
                </div>
              )}

              <ol className="grid gap-3">
                {blocks.map((r, i) => {
                  const k = kindOf(r.b);
                  return (
                    <li key={r.id} className="card group min-w-0 p-3 md:p-4">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <select
                          aria-label="Block type"
                          value={k}
                          onChange={(e) => convert(r.id, e.target.value as Kind)}
                          className="rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 font-[family-name:var(--font-space-mono)] text-[11px] uppercase text-muted"
                        >
                          {KINDS.map((x) => <option key={x.kind} value={x.kind}>{x.label}</option>)}
                        </select>
                        <div className="flex items-center gap-1.5">
                          <button type="button" className={mini} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><Icon name="arrow-up" size={10} /></button>
                          <button type="button" className={mini} onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label="Move down"><Icon name="arrow-down" size={10} /></button>
                          <button type="button" className={mini} onClick={() => addBlock("p", r.id)} aria-label="Add paragraph below" title="Add paragraph below">+</button>
                          <button type="button" className={mini} onClick={() => remove(r.id)} aria-label="Delete block"><Icon name="close" size={9} /></button>
                        </div>
                      </div>
                      <BlockField b={r.b} onChange={(b) => setBlock(r.id, b)} />
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="eyebrow mr-1">Add</span>
                {KINDS.map((x) => (
                  <button key={x.kind} type="button" className="pill transition-colors hover:text-ink hover:[box-shadow:inset_0_0_0_1px_var(--accent)]" onClick={() => addBlock(x.kind)}>
                    + {x.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Side column: publishing details */}
          <aside className="grid content-start gap-5 lg:sticky lg:top-20 lg:self-start">
            <div className="card grid gap-4 p-4">
              {!isNew && <div>
                <span className={label}>Status</span>
                <div className="grid grid-cols-2 gap-1 rounded-[3px] border border-rule p-1">
                  {[{ v: true, l: "Draft" }, { v: false, l: "Published" }].map((o) => (
                    <button key={o.l} type="button" onClick={() => set("draft", o.v || undefined)} aria-pressed={!!post.draft === o.v}
                      className={`rounded-[2px] py-1.5 font-[family-name:var(--font-space-mono)] text-[12px] uppercase transition-colors ${!!post.draft === o.v ? "bg-ink text-[var(--paper)]" : "text-muted hover:text-ink"}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[12px] text-faint">{post.draft ? "Hidden from the site. You can preview it while signed in." : "Visible on the site after you save."}</p>
              </div>}

              <label className="block">
                <span className={label}>URL</span>
                <div className="flex items-center rounded-[3px] border border-rule bg-card focus-within:border-[var(--accent)]">
                  <span className="pl-3 text-[13px] text-faint">/blog/</span>
                  <input className="w-full bg-transparent py-2 pr-3 text-[14px] outline-none" value={post.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value) || e.target.value.toLowerCase()); }} placeholder="post-url" />
                </div>
                {!isNew && post.slug !== initial?.slug && <span className="mt-1 block text-[12px] text-[#b7791f]">Changing the URL breaks old links to this post.</span>}
              </label>

              <label className="block">
                <span className={label}>Category</span>
                <input className={input} list="post-categories" value={post.category} onChange={(e) => set("category", e.target.value)} placeholder="e.g. Growth economics" />
                <datalist id="post-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
              </label>

              <label className="block">
                <span className={label}>Publish date</span>
                <input className={input} type="date" value={post.date ?? ""} onChange={(e) => set("date", e.target.value || undefined)} />
              </label>

              <label className="block">
                <span className={label}>Starting reads</span>
                <input className={input} type="number" min={0} value={post.baseViews ?? 0} onChange={(e) => set("baseViews", Number(e.target.value) || undefined)} />
                <span className="mt-1 block text-[12px] text-faint">Shown reads = this number + real reads. Set 0 to show real reads only.</span>
              </label>

              <label className="block">
                <span className={label}>Reading time (min)</span>
                <input className={input} type="number" min={1} max={120} value={post.mins} onChange={(e) => { setMinsTouched(true); set("mins", Number(e.target.value) || 1); }} />
                {!minsTouched && <span className="mt-1 block text-[12px] text-faint">Worked out from the word count.</span>}
              </label>

              <label className="block">
                <span className={label}>Related case study</span>
                <select className={input} value={post.related ?? ""} onChange={(e) => set("related", e.target.value || undefined)}>
                  <option value="">None</option>
                  {related.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
                </select>
              </label>
            </div>

            <div className="card p-4">
              <span className={label}>Cover image</span>
              <ImagePicker value={post.cover} onChange={(v) => set("cover", v)} />
            </div>

            {!isNew && (
              <div className="flex flex-wrap items-center gap-4 px-1 text-[13.5px]">
                <a href={`/blog/${initial!.slug}`} target="_blank" className="tlink">View on site <Icon name="arrow-up-right" /></a>
                <button type="button" onClick={del} className="text-[#d14343] hover:underline" disabled={busy}>Delete post</button>
              </div>
            )}
          </aside>
        </div>
          <aside className="sticky top-[72px] h-[calc(100vh-72px-88px)] min-w-0 overflow-y-auto rounded-[4px] border border-rule bg-paper px-8 pb-10 pt-6">
            <div className="eyebrow mb-8 flex items-center gap-2"><span className="h-[6px] w-[6px] bg-[#22a06b]" aria-hidden />Live preview</div>
        <article className="mx-auto max-w-[680px]">
          {post.draft && <p className="tag pointer-events-none" style={{ ["--tag-bg" as string]: "var(--t4)" }}>Draft</p>}
          <div className="eyebrow mt-6">{post.mins} min read{post.date ? <> · {formatDate(post.date)}</> : null}</div>
          <h2 className="serif mt-4 text-[clamp(36px,5.6vw,64px)] leading-[1.02] tracking-[-0.04em]">{post.title || "Untitled"}</h2>
          <p className="lede mt-5">{post.summary}</p>
          {post.cover?.url && <div className="mt-10"><PostFigure img={post.cover} /></div>}
          <div className="mt-12 border-t border-rule pt-12"><PostBody body={payload().body.filter((b) => !("img" in b) || b.img)} /></div>
        </article>
          </aside>
        </div>
      ) : tab === "preview" ? (
        <div className="mt-10">
        <article className="mx-auto max-w-[680px]">
          {post.draft && <p className="tag pointer-events-none" style={{ ["--tag-bg" as string]: "var(--t4)" }}>Draft</p>}
          <div className="eyebrow mt-6">{post.mins} min read{post.date ? <> · {formatDate(post.date)}</> : null}</div>
          <h2 className="serif mt-4 text-[clamp(36px,5.6vw,64px)] leading-[1.02] tracking-[-0.04em]">{post.title || "Untitled"}</h2>
          <p className="lede mt-5">{post.summary}</p>
          {post.cover?.url && <div className="mt-10"><PostFigure img={post.cover} /></div>}
          <div className="mt-12 border-t border-rule pt-12"><PostBody body={payload().body.filter((b) => !("img" in b) || b.img)} /></div>
        </article>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_300px]">
          {/* Main column: title, summary, body */}
          <div className="grid min-w-0 content-start gap-6">
            <label className="block">
              <span className={label}>Title</span>
              <input className={`${input} serif text-[26px] tracking-[-0.03em]`} value={post.title} onChange={(e) => set("title", e.target.value)} placeholder="A short, concrete title" autoFocus={isNew} />
            </label>
            <label className="block">
              <span className={label}>Summary <span className="normal-case text-faint">(shown in lists and link previews)</span></span>
              <textarea className={input} rows={2} value={post.summary} onChange={(e) => set("summary", e.target.value)} placeholder="One sentence on what the reader learns." />
            </label>

            <div>
              <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                <span className="eyebrow">Body</span>
                <button type="button" className="text-[13px] text-muted hover:text-ink" onClick={() => setImporting(importing === null ? "" : null)}>
                  {importing === null ? "Paste text / Markdown" : "Cancel import"}
                </button>
              </div>

              {importing !== null && (
                <div className="card mb-4 grid gap-3 p-4">
                  <textarea className={`${input} font-mono text-[13px]`} rows={10} value={importing} onChange={(e) => setImporting(e.target.value)} placeholder={"Paste your draft. Supported:\n# Heading\n- list item\n> quote\n![alt text](https://image-url)\nBlank lines separate paragraphs."} autoFocus />
                  <div className="flex items-center gap-3">
                    <button type="button" className="btn btn-ghost !h-9" onClick={applyImport}>Add as blocks</button>
                    <span className="text-[12.5px] text-faint">{markdownToBlocks(importing).length} blocks</span>
                  </div>
                </div>
              )}

              <ol className="grid gap-3">
                {blocks.map((r, i) => {
                  const k = kindOf(r.b);
                  return (
                    <li key={r.id} className="card group min-w-0 p-3 md:p-4">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <select
                          aria-label="Block type"
                          value={k}
                          onChange={(e) => convert(r.id, e.target.value as Kind)}
                          className="rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 font-[family-name:var(--font-space-mono)] text-[11px] uppercase text-muted"
                        >
                          {KINDS.map((x) => <option key={x.kind} value={x.kind}>{x.label}</option>)}
                        </select>
                        <div className="flex items-center gap-1.5">
                          <button type="button" className={mini} onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move up"><Icon name="arrow-up" size={10} /></button>
                          <button type="button" className={mini} onClick={() => move(i, 1)} disabled={i === blocks.length - 1} aria-label="Move down"><Icon name="arrow-down" size={10} /></button>
                          <button type="button" className={mini} onClick={() => addBlock("p", r.id)} aria-label="Add paragraph below" title="Add paragraph below">+</button>
                          <button type="button" className={mini} onClick={() => remove(r.id)} aria-label="Delete block"><Icon name="close" size={9} /></button>
                        </div>
                      </div>
                      <BlockField b={r.b} onChange={(b) => setBlock(r.id, b)} />
                    </li>
                  );
                })}
              </ol>

              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="eyebrow mr-1">Add</span>
                {KINDS.map((x) => (
                  <button key={x.kind} type="button" className="pill transition-colors hover:text-ink hover:[box-shadow:inset_0_0_0_1px_var(--accent)]" onClick={() => addBlock(x.kind)}>
                    + {x.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Side column: publishing details */}
          <aside className="grid content-start gap-5 lg:sticky lg:top-20 lg:self-start">
            <div className="card grid gap-4 p-4">
              {!isNew && <div>
                <span className={label}>Status</span>
                <div className="grid grid-cols-2 gap-1 rounded-[3px] border border-rule p-1">
                  {[{ v: true, l: "Draft" }, { v: false, l: "Published" }].map((o) => (
                    <button key={o.l} type="button" onClick={() => set("draft", o.v || undefined)} aria-pressed={!!post.draft === o.v}
                      className={`rounded-[2px] py-1.5 font-[family-name:var(--font-space-mono)] text-[12px] uppercase transition-colors ${!!post.draft === o.v ? "bg-ink text-[var(--paper)]" : "text-muted hover:text-ink"}`}>
                      {o.l}
                    </button>
                  ))}
                </div>
                <p className="mt-1.5 text-[12px] text-faint">{post.draft ? "Hidden from the site. You can preview it while signed in." : "Visible on the site after you save."}</p>
              </div>}

              <label className="block">
                <span className={label}>URL</span>
                <div className="flex items-center rounded-[3px] border border-rule bg-card focus-within:border-[var(--accent)]">
                  <span className="pl-3 text-[13px] text-faint">/blog/</span>
                  <input className="w-full bg-transparent py-2 pr-3 text-[14px] outline-none" value={post.slug} onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value) || e.target.value.toLowerCase()); }} placeholder="post-url" />
                </div>
                {!isNew && post.slug !== initial?.slug && <span className="mt-1 block text-[12px] text-[#b7791f]">Changing the URL breaks old links to this post.</span>}
              </label>

              <label className="block">
                <span className={label}>Category</span>
                <input className={input} list="post-categories" value={post.category} onChange={(e) => set("category", e.target.value)} placeholder="e.g. Growth economics" />
                <datalist id="post-categories">{categories.map((c) => <option key={c} value={c} />)}</datalist>
              </label>

              <label className="block">
                <span className={label}>Publish date</span>
                <input className={input} type="date" value={post.date ?? ""} onChange={(e) => set("date", e.target.value || undefined)} />
              </label>

              <label className="block">
                <span className={label}>Starting reads</span>
                <input className={input} type="number" min={0} value={post.baseViews ?? 0} onChange={(e) => set("baseViews", Number(e.target.value) || undefined)} />
                <span className="mt-1 block text-[12px] text-faint">Shown reads = this number + real reads. Set 0 to show real reads only.</span>
              </label>

              <label className="block">
                <span className={label}>Reading time (min)</span>
                <input className={input} type="number" min={1} max={120} value={post.mins} onChange={(e) => { setMinsTouched(true); set("mins", Number(e.target.value) || 1); }} />
                {!minsTouched && <span className="mt-1 block text-[12px] text-faint">Worked out from the word count.</span>}
              </label>

              <label className="block">
                <span className={label}>Related case study</span>
                <select className={input} value={post.related ?? ""} onChange={(e) => set("related", e.target.value || undefined)}>
                  <option value="">None</option>
                  {related.map((c) => <option key={c.slug} value={c.slug}>{c.title}</option>)}
                </select>
              </label>
            </div>

            <div className="card p-4">
              <span className={label}>Cover image</span>
              <ImagePicker value={post.cover} onChange={(v) => set("cover", v)} />
            </div>

            {!isNew && (
              <div className="flex flex-wrap items-center gap-4 px-1 text-[13.5px]">
                <a href={`/blog/${initial!.slug}`} target="_blank" className="tlink">View on site <Icon name="arrow-up-right" /></a>
                <button type="button" onClick={del} className="text-[#d14343] hover:underline" disabled={busy}>Delete post</button>
              </div>
            )}
          </aside>
        </div>
      )}

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-[color-mix(in_srgb,var(--paper)_92%,transparent)] backdrop-blur">
        <div className={`mx-auto flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8 ${wide ? "max-w-[1760px]" : "max-w-[1100px]"}`}>
          <span className="text-[13.5px]" role="status" style={{ color: status.kind === "err" ? "#d14343" : undefined }}>
            {busy ? "Saving…" : status.msg ?? (dirty ? "Unsaved changes" : isNew ? "New post" : live ? "Live on the site" : "Draft")}
          </span>
          <div className="flex items-center gap-3">
            {isNew && <button type="button" className="btn btn-ghost" onClick={() => save(false)} disabled={busy}>Save draft</button>}
            <ShinyButton size="sm" onClick={() => save(isNew ? true : undefined)} disabled={busy || (!isNew && !dirty)}>
              {isNew ? "Publish" : "Save changes"}
            </ShinyButton>
          </div>
        </div>
      </div>
    </main>
  );
}
