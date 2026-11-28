"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo, useState } from "react";
import type { Post } from "@/content/posts";
import { Icon } from "@/components/ui/icons";

type Filter = "all" | "live" | "draft";

export default function PostList({ posts }: { posts: Post[] }) {
  const router = useRouter();
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<Filter>("all");
  const [busy, setBusy] = useState<string | null>(null);
  const [err, setErr] = useState<string | null>(null);

  const shown = useMemo(() => {
    const s = q.trim().toLowerCase();
    return posts.filter((p) => (filter === "all" || (filter === "draft") === !!p.draft) && (!s || `${p.title} ${p.category} ${p.summary}`.toLowerCase().includes(s)));
  }, [posts, q, filter]);

  const call = async (slug: string, init: RequestInit) => {
    setBusy(slug); setErr(null);
    const res = await fetch(`/api/admin/posts/${slug}`, init);
    setBusy(null);
    if (res.status === 401) { router.replace("/admin/login"); return false; }
    if (!res.ok) { setErr((await res.json().catch(() => ({}))).error ?? "Something went wrong."); return false; }
    router.refresh();
    return true;
  };
  const toggle = (p: Post) => call(p.slug, { method: "PUT", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ post: { ...p, draft: !p.draft || undefined } }) });
  const remove = (p: Post) => {
    if (!window.confirm(`Delete “${p.title}”? This removes it from the site and can't be undone.`)) return;
    call(p.slug, { method: "DELETE" });
  };

  const counts = { all: posts.length, live: posts.filter((p) => !p.draft).length, draft: posts.filter((p) => p.draft).length };

  return (
    <>
      <div className="mt-8 flex flex-wrap items-center gap-3">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search posts…" aria-label="Search posts"
          className="h-10 min-w-0 flex-1 rounded-[3px] border border-rule bg-card px-3 text-[15px] outline-none focus:border-[var(--accent)] sm:max-w-xs" />
        <div className="flex gap-1">
          {(["all", "live", "draft"] as const).map((f) => (
            <button key={f} type="button" onClick={() => setFilter(f)} aria-pressed={filter === f}
              className={`h-8 rounded-[2px] px-2.5 font-[family-name:var(--font-space-mono)] text-[12px] uppercase transition-colors ${filter === f ? "bg-ink text-[var(--paper)]" : "text-muted hover:text-ink"}`}>
              {f === "live" ? "Published" : f === "draft" ? "Drafts" : "All"} {counts[f]}
            </button>
          ))}
        </div>
      </div>
      {err && <p className="mt-3 text-[13.5px] text-[#d14343]">{err}</p>}

      <ul className="mt-6">
        {shown.map((p) => (
          <li key={p.slug} className="row grid-cols-[minmax(0,1fr)] gap-3 md:grid-cols-[72px_minmax(0,1fr)_auto] md:items-center md:gap-5" style={{ padding: "18px 0" }}>
            <div className="hidden aspect-[4/3] w-[72px] overflow-hidden rounded-[2px] border border-rule bg-card md:block">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              {p.cover && <img src={p.cover.url} alt="" className="h-full w-full object-cover" loading="lazy" />}
            </div>
            <Link href={`/admin/blog/${p.slug}`} className="group min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className={`tag pointer-events-none !h-[20px] !px-1.5 !text-[11px]`} style={{ ["--tag-bg" as string]: p.draft ? "var(--t4)" : "var(--t3)" }}>{p.draft ? "Draft" : "Live"}</span>
                <span className="eyebrow text-faint">{p.category} · {p.mins} min</span>
              </span>
              <span className="row-title mt-1.5 block truncate text-[17px] font-medium tracking-[-0.015em]">{p.title}</span>
              <span className="mt-0.5 block truncate text-[14px] text-muted">{p.summary}</span>
            </Link>
            <div className="flex flex-wrap items-center gap-4 text-[13.5px]">
              <Link href={`/admin/blog/${p.slug}`} className="tlink">Edit</Link>
              <a href={`/blog/${p.slug}`} target="_blank" className="text-muted hover:text-ink">View <Icon name="arrow-up-right" size={10} /></a>
              <button type="button" className="text-muted hover:text-ink" onClick={() => toggle(p)} disabled={busy === p.slug}>{p.draft ? "Publish" : "Unpublish"}</button>
              <button type="button" className="text-[#d14343] hover:underline" onClick={() => remove(p)} disabled={busy === p.slug}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
      {!shown.length && <p className="mt-10 text-center text-[15px] text-muted">{posts.length ? "No posts match." : "No posts yet. Write the first one."}</p>}
    </>
  );
}
