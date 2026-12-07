"use client";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { ShinyButton } from "@/components/ui/shiny-button";
import { Icon } from "@/components/ui/icons";
import LivePreview from "@/components/admin/LivePreview";

// Form editor generated from the content's own shape.
// strings → text fields, numbers → number fields, booleans → checkboxes,
// arrays → reorderable lists, objects → grouped fields.

type Json = string | number | boolean | null | Json[] | { [k: string]: Json };
type Path = (string | number)[];

// Fields with a fixed set of values get a dropdown.
const ENUMS: Record<string, string[]> = {
  evidence: ["mine", "company", "reported"],
};
const ENUM_HINT: Record<string, string> = {
  evidence: "mine = my result · company = “Company context” tag · reported = “Reported during engagement” tag",
};

// Starter items for lists that ship empty.
const TEMPLATES: Record<string, Json> = {
  music: { title: "", artist: "", note: "", link: "" },
  books: { title: "", author: "", status: "read", note: "", link: "" },
  gear: { group: "", items: [{ name: "", note: "", link: "" }] },
  testimonials: { quote: "", name: "", role: "" },
};

const humanize = (k: string | number) =>
  typeof k === "number" ? `#${k + 1}` : k.replace(/([a-z0-9])([A-Z])/g, "$1 $2").replace(/[_-]/g, " ").replace(/^./, (c) => c.toUpperCase());

const isObj = (v: Json): v is { [k: string]: Json } => typeof v === "object" && v !== null && !Array.isArray(v);

/** Short title for a collapsed list item. */
function summary(v: Json): string {
  if (typeof v === "string") return v;
  if (isObj(v)) {
    for (const k of ["title", "name", "label", "company", "headline", "problem", "capability", "group", "slug", "value", "text", "quote", "h", "p"]) {
      const x = v[k];
      if (typeof x === "string" && x) return x;
    }
    const first = Object.values(v).find((x) => typeof x === "string" && x);
    if (typeof first === "string") return first;
  }
  if (Array.isArray(v)) return `${v.length} items`;
  return "";
}

function setIn(root: Json, path: Path, val: Json): Json {
  if (!path.length) return val;
  const [h, ...rest] = path;
  if (Array.isArray(root)) {
    const copy = root.slice();
    copy[h as number] = setIn(copy[h as number], rest, val);
    return copy;
  }
  const o = (root ?? {}) as { [k: string]: Json };
  return { ...o, [h]: setIn(o[h as string], rest, val) };
}

function blankLike(v: Json): Json {
  if (typeof v === "string") return "";
  if (typeof v === "number") return 0;
  if (typeof v === "boolean") return false;
  if (Array.isArray(v)) return v.length ? [blankLike(v[0])] : [];
  if (isObj(v)) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, k in ENUMS && typeof x === "string" ? x : blankLike(x)]));
  return null;
}

function matches(v: Json, key: string, q: string): boolean {
  if (!q) return true;
  if (key.toLowerCase().includes(q)) return true;
  if (typeof v === "string") return v.toLowerCase().includes(q);
  if (typeof v === "number") return String(v).includes(q);
  if (Array.isArray(v)) return v.some((x) => matches(x, "", q));
  if (isObj(v)) return Object.entries(v).some(([k, x]) => matches(x, k, q));
  return false;
}

const input = "w-full rounded-[9px] border border-rule bg-card px-3 py-2 text-[15px] outline-none transition-colors focus:border-[var(--accent)]";
const miniBtn = "grid h-7 min-w-7 place-items-center rounded-[7px] border border-rule px-1.5 text-[12px] text-muted transition-colors hover:border-[var(--accent)] hover:text-ink disabled:opacity-30";

type FieldProps = { k: string | number; v: Json; path: Path; onSet: (p: Path, v: Json) => void; q: string; depth: number };

function Leaf({ k, v, path, onSet }: FieldProps) {
  const id = path.join(".");
  const key = String(k);
  if (typeof v === "boolean") {
    return (
      <label className="flex items-center gap-2 text-[14px]">
        <input type="checkbox" checked={v} onChange={(e) => onSet(path, e.target.checked)} /> {humanize(k)}
      </label>
    );
  }
  if (typeof v === "number") {
    return (
      <label className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
        <span className="text-[12.5px] font-medium text-muted">{humanize(k)}</span>
        <input id={id} type="number" value={v} onChange={(e) => onSet(path, e.target.value === "" ? 0 : Number(e.target.value))} className={input} />
      </label>
    );
  }
  const s = (v ?? "") as string;
  if (ENUMS[key]) {
    return (
      <label className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
        <span className="text-[12.5px] font-medium text-muted">{humanize(k)}</span>
        <select value={s} onChange={(e) => onSet(path, e.target.value)} className={input}>
          {ENUMS[key].map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        {ENUM_HINT[key] && <span className="text-[11.5px] text-faint">{ENUM_HINT[key]}</span>}
      </label>
    );
  }
  const long = s.length > 70 || s.includes("\n");
  return (
    <label className="grid grid-cols-[minmax(0,1fr)] gap-1.5">
      {typeof k === "string" && <span className="text-[12.5px] font-medium text-muted">{humanize(k)}</span>}
      {long ? (
        <textarea id={id} value={s} rows={Math.min(10, Math.max(2, Math.ceil(s.length / 90)))} onChange={(e) => onSet(path, e.target.value)} className={`${input} leading-relaxed`} />
      ) : (
        <input id={id} value={s} onChange={(e) => onSet(path, e.target.value)} className={input} />
      )}
    </label>
  );
}

function ListField({ k, v: raw, path, onSet, q, depth }: Omit<FieldProps, "v"> & { v: Json[] }) {
  const v: Json[] = raw;
  const key = String(k);
  const template: Json | undefined = v.length ? blankLike(v[v.length - 1]) : TEMPLATES[key];
  const move = (i: number, d: number) => {
    const j = i + d;
    if (j < 0 || j >= v.length) return;
    const copy: Json[] = [...v];
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
    onSet(path, copy);
  };
  const scalar = v.every((x) => typeof x === "string" || typeof x === "number");
  return (
    <div className="grid grid-cols-[minmax(0,1fr)] gap-2">
      <div className="flex items-center justify-between gap-3">
        <span className="text-[12.5px] font-medium text-muted">{humanize(k)} <span className="text-faint">({v.length})</span></span>
        {template !== undefined && (
          <button type="button" className={miniBtn} onClick={() => onSet(path, [...v, template])}>+ Add</button>
        )}
      </div>
      <ol className="grid grid-cols-[minmax(0,1fr)] gap-2">
        {v.map((item, i) => {
          if (!matches(item, "", q)) return null;
          const controls = (
            <span className="flex shrink-0 items-center gap-1">
              <button type="button" className={miniBtn} onClick={(e) => { e.preventDefault(); move(i, -1); }} disabled={i === 0} aria-label="Move up"><Icon name="arrow-up" size={10} /></button>
              <button type="button" className={miniBtn} onClick={(e) => { e.preventDefault(); move(i, 1); }} disabled={i === v.length - 1} aria-label="Move down"><Icon name="arrow-down" size={10} /></button>
              <button type="button" className={miniBtn} onClick={(e) => { e.preventDefault(); onSet(path, [...v.slice(0, i + 1), JSON.parse(JSON.stringify(item)), ...v.slice(i + 1)]); }} aria-label="Duplicate">⧉</button>
              <button type="button" className={miniBtn} onClick={(e) => { e.preventDefault(); if (confirm("Remove this item?")) onSet(path, v.filter((_, j) => j !== i)); }} aria-label="Remove"><Icon name="close" size={9} /></button>
            </span>
          );
          if (scalar) {
            return (
              <li key={i} className="flex items-start gap-2">
                <div className="min-w-0 flex-1"><Leaf k={i} v={item} path={[...path, i]} onSet={onSet} q={q} depth={depth + 1} /></div>
                <div className="pt-1.5">{controls}</div>
              </li>
            );
          }
          return (
            <li key={i} className="min-w-0">
              <details className="min-w-0 rounded-[11px] border border-rule bg-[var(--paper)]" open={!!q}>
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-3 py-2.5">
                  <span className="min-w-0 truncate text-[14px] font-medium"><span className="mr-2 text-faint">{i + 1}</span>{summary(item) || "Untitled"}</span>
                  {controls}
                </summary>
                <div className="border-t border-rule p-3">
                  <Field k={i} v={item} path={[...path, i]} onSet={onSet} q={q} depth={depth + 1} bare />
                </div>
              </details>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function Field(props: FieldProps & { bare?: boolean }) {
  const { k, v, path, onSet, q, depth, bare } = props;
  if (Array.isArray(v)) return <ListField {...props} v={v} />;
  if (isObj(v)) {
    const entries = Object.entries(v).filter(([ck, cv]) => matches(cv, ck, q));
    const body = (
      <div className="grid grid-cols-[minmax(0,1fr)] gap-3.5">
        {entries.map(([ck, cv]) => <Field key={ck} k={ck} v={cv} path={[...path, ck]} onSet={onSet} q={q} depth={depth + 1} />)}
      </div>
    );
    if (bare) return body;
    return (
      <fieldset className={depth === 0 ? "card p-5 md:p-6" : "rounded-[12px] border border-rule p-4"}>
        <legend className={depth === 0 ? "px-1 text-[16px] font-semibold tracking-[-0.02em]" : "px-1 text-[13px] font-semibold"}>{humanize(k)}</legend>
        {body}
      </fieldset>
    );
  }
  return <Leaf {...props} />;
}

export default function Editor({ collection, label, hint, initial, edited, preview }: { collection: string; label: string; hint: string; initial: unknown; edited: boolean; preview: string }) {
  const router = useRouter();
  const [value, setValue] = useState<Json>(initial as Json);
  const [saved, setSaved] = useState<Json>(initial as Json);
  const [status, setStatus] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });
  const [q, setQ] = useState("");
  const [json, setJson] = useState<string | null>(null);
  const dirty = useMemo(() => JSON.stringify(value) !== JSON.stringify(saved), [value, saved]);
  // Live preview beside the form on wide screens (toggleable; remembered per browser).
  const [showPreview, setShowPreview] = useState(false);
  useEffect(() => {
    let pref: string | null = null;
    try { pref = localStorage.getItem("admin-preview"); } catch {}
    setShowPreview(pref ? pref === "on" : window.matchMedia("(min-width: 1180px)").matches);
  }, []);
  const togglePreview = () => setShowPreview((v) => { try { localStorage.setItem("admin-preview", v ? "off" : "on"); } catch {} return !v; });

  const onSet = useCallback((p: Path, v: Json) => setValue((root) => setIn(root, p, v)), []);

  const save = useCallback(async () => {
    setStatus({ kind: "busy" });
    try {
      const res = await fetch(`/api/admin/content/${collection}`, { method: "PUT", headers: { "content-type": "application/json" }, body: JSON.stringify({ value }) });
      const data = await res.json().catch(() => ({}));
      if (res.status === 401) { router.replace("/admin/login"); return; }
      if (!res.ok) throw new Error(data.error || "Save failed.");
      setSaved(value);
      setStatus({ kind: "ok", msg: "Saved. Live on the site." });
      router.refresh();
    } catch (e) {
      setStatus({ kind: "err", msg: e instanceof Error ? e.message : "Save failed." });
    }
  }, [collection, value, router]);

  const reset = async () => {
    if (!confirm(`Reset “${label}” to the original text? Your edits to this section will be deleted.`)) return;
    setStatus({ kind: "busy" });
    const res = await fetch(`/api/admin/content/${collection}`, { method: "DELETE" });
    if (!res.ok) { setStatus({ kind: "err", msg: "Reset failed." }); return; }
    const fresh = await fetch(`/api/admin/content/${collection}`).then((r) => r.json());
    setValue(fresh.value); setSaved(fresh.value);
    setStatus({ kind: "ok", msg: "Reset to original." });
    router.refresh();
  };

  // Cmd/Ctrl+S saves; warn before leaving with unsaved changes.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if ((e.metaKey || e.ctrlKey) && e.key === "s") { e.preventDefault(); if (dirty) save(); } };
    const onLeave = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("keydown", onKey);
    window.addEventListener("beforeunload", onLeave);
    return () => { window.removeEventListener("keydown", onKey); window.removeEventListener("beforeunload", onLeave); };
  }, [dirty, save]);

  const applyJson = () => {
    try { setValue(JSON.parse(json ?? "")); setJson(null); setStatus({ kind: "idle" }); }
    catch { setStatus({ kind: "err", msg: "That JSON doesn't parse. Nothing changed." }); }
  };

  const ql = q.trim().toLowerCase();
  const root = value;

  return (
    <main className={`mx-auto w-full px-4 pb-32 pt-8 md:px-8 ${showPreview ? "max-w-[1760px]" : "max-w-[1100px]"}`}>
     <div className={showPreview ? "grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)]" : ""}>
     <div className="min-w-0">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-[30px] font-semibold tracking-[-0.035em]">{label}</h1>
          <p className="mt-1 text-[14.5px] text-muted">{hint}</p>
        </div>
        <div className="flex items-center gap-3 text-[13.5px]">
          <button type="button" onClick={togglePreview} aria-pressed={showPreview} className="tlink">{showPreview ? "Hide live preview" : "Show live preview"}</button>
          <a href={preview} target="_blank" className="text-muted hover:text-ink">Open page <Icon name="arrow-up-right" /></a>
          <button type="button" className="text-muted hover:text-ink" onClick={() => setJson(json === null ? JSON.stringify(value, null, 2) : null)}>{json === null ? "Edit as JSON" : "Back to form"}</button>
        </div>
      </div>

      {json === null ? (
        <>
          <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search fields and text… (e.g. “Get in touch”)" className={`${input} mt-6`} aria-label="Search fields" />
          <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-5">
            {Array.isArray(root) ? (
              <div className="card p-5 md:p-6"><ListField k={label} v={root} path={[]} onSet={onSet} q={ql} depth={0} /></div>
            ) : isObj(root) ? (
              Object.entries(root).filter(([k, v]) => matches(v, k, ql)).map(([k, v]) => (
                isObj(v) || Array.isArray(v)
                  ? <Field key={k} k={k} v={v} path={[k]} onSet={onSet} q={ql} depth={0} />
                  : <div key={k} className="card p-5"><Field k={k} v={v} path={[k]} onSet={onSet} q={ql} depth={1} /></div>
              ))
            ) : null}
          </div>
        </>
      ) : (
        <div className="mt-6 grid grid-cols-[minmax(0,1fr)] gap-3">
          <textarea value={json} onChange={(e) => setJson(e.target.value)} spellCheck={false} rows={28} className={`${input} font-mono text-[12.5px] leading-relaxed`} />
          <div><button type="button" className="btn btn-ghost" onClick={applyJson}>Apply JSON to form</button></div>
        </div>
      )}
     </div>
      {showPreview && (
        <aside className="hidden lg:block">
          <div className="sticky top-[72px] h-[calc(100vh-72px-88px)]">
            <LivePreview collection={collection} value={value} dirty={dirty} defaultPath={preview} />
          </div>
        </aside>
      )}
     </div>

      {/* Sticky save bar */}
      <div className="fixed inset-x-0 bottom-0 z-40 border-t border-rule bg-[color-mix(in_srgb,var(--paper)_92%,transparent)] backdrop-blur">
        <div className={`mx-auto flex w-full flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-8 ${showPreview ? "max-w-[1760px]" : "max-w-[1100px]"}`}>
          <span className="text-[13.5px]" role="status" style={{ color: status.kind === "err" ? "#d14343" : undefined }}>
            {status.kind === "busy" ? "Working…" : status.msg ?? (dirty ? "Unsaved changes" : edited ? "Edited version is live" : "Showing original text")}
          </span>
          <div className="flex items-center gap-3">
            <button type="button" className="btn btn-ghost" onClick={reset} disabled={status.kind === "busy"}>Reset to original</button>
            <ShinyButton size="sm" onClick={save} disabled={!dirty || status.kind === "busy"}>Save changes</ShinyButton>
          </div>
        </div>
      </div>
    </main>
  );
}
