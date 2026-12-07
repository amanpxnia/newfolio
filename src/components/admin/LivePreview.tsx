"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";

// Live preview for the section editor. While you edit, the unsaved value is stored as a
// private draft (only your browser sees it, via Next.js draft mode) and the real page below
// reloads in place, keeping its scroll position. Saving publishes; leaving discards the draft.

const PAGES = ["/", "/work", "/blog", "/about", "/contact", "/cv", "/portfolio", "/music"];
type State = "idle" | "updating" | "error";

export default function LivePreview({ collection, value, dirty, defaultPath }: {
  collection: string;
  value: unknown;
  dirty: boolean;
  defaultPath: string;
}) {
  const frame = useRef<HTMLIFrameElement>(null);
  const restoreY = useRef<number | null>(null);
  const first = useRef(true);
  const [path, setPath] = useState(defaultPath);
  const [device, setDevice] = useState<"desktop" | "phone">("desktop");
  const [state, setState] = useState<State>("idle");

  const reload = () => {
    const w = frame.current?.contentWindow;
    if (!w) return;
    try { restoreY.current = w.scrollY; w.location.reload(); } catch { frame.current!.src = path; }
  };

  // Start clean: drop any draft left over from an earlier session.
  useEffect(() => {
    fetch(`/api/admin/preview/${collection}`, { method: "DELETE" }).catch(() => {});
    return () => { fetch(`/api/admin/preview/${collection}`, { method: "DELETE", keepalive: true }).catch(() => {}); };
  }, [collection]);

  // Push the draft shortly after typing stops, then refresh the page.
  useEffect(() => {
    if (first.current) { first.current = false; return; }
    setState("updating");
    const t = setTimeout(async () => {
      try {
        const res = await fetch(`/api/admin/preview/${collection}`, dirty
          ? { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ value }) }
          : { method: "DELETE" });
        if (!res.ok) throw new Error();
        reload();
      } catch {
        setState("error");
      }
    }, 450);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, dirty, collection]);

  const onLoad = () => {
    const w = frame.current?.contentWindow as (Window & { siteLenis?: { scrollTo: (y: number, o: object) => void } }) | null;
    const y = restoreY.current;
    restoreY.current = null;
    if (w && y) {
      const go = () => { w.siteLenis?.scrollTo(y, { immediate: true }); w.scrollTo(0, y); };
      go(); setTimeout(go, 80); setTimeout(go, 300);
    }
    setState((s) => (s === "error" ? s : "idle"));
  };

  return (
    <div className="flex h-full min-h-0 flex-col rounded-[4px] border border-rule bg-card">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-rule px-3 py-2">
        <div className="flex items-center gap-2">
          <span className={`h-[6px] w-[6px] ${state === "error" ? "bg-[#d14343]" : state === "updating" ? "animate-pulse bg-[var(--accent)]" : "bg-[#22a06b]"}`} aria-hidden />
          <span className="eyebrow" role="status">
            {state === "error" ? "Preview failed" : state === "updating" ? "Updating…" : dirty ? "Live preview · unsaved" : "Live preview"}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <select aria-label="Preview page" value={path} onChange={(e) => setPath(e.target.value)}
            className="rounded-[2px] border border-rule bg-paper px-1.5 py-0.5 font-[family-name:var(--font-space-mono)] text-[11px] text-muted">
            {[...new Set([defaultPath, ...PAGES])].map((p) => <option key={p} value={p}>{p}</option>)}
          </select>
          {(["desktop", "phone"] as const).map((d) => (
            <button key={d} type="button" onClick={() => setDevice(d)} aria-pressed={device === d}
              className={`rounded-[2px] px-1.5 py-0.5 font-[family-name:var(--font-space-mono)] text-[11px] uppercase ${device === d ? "bg-ink text-[var(--paper)]" : "text-muted hover:text-ink"}`}>
              {d}
            </button>
          ))}
          <a href={path} target="_blank" className="text-muted hover:text-ink" title="Open in a new tab" aria-label="Open preview in a new tab"><Icon name="arrow-up-right" size={10} /></a>
        </div>
      </div>
      <div className="flex min-h-0 flex-1 justify-center overflow-hidden bg-[color-mix(in_srgb,var(--ink)_4%,var(--card))] p-2">
        <iframe
          ref={frame}
          key={path}
          src={path}
          onLoad={onLoad}
          title="Live preview"
          className="h-full rounded-[2px] border border-rule bg-paper"
          style={{ width: device === "phone" ? 390 : "100%" }}
        />
      </div>
    </div>
  );
}
