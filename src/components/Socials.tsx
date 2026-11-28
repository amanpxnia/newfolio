"use client";
import { useState } from "react";
import type { Social } from "@/content/site";
import { useContent } from "@/components/ContentProvider";
import { Icon, SOCIAL_ICON } from "@/components/ui/icons";

export function SocialIcon({ id, size = 18 }: { id: Social["id"]; size?: number }) {
  const name = SOCIAL_ICON[id];
  return name ? <Icon name={name} size={size} /> : null;
}

/** Copy-to-clipboard for platforms without a profile URL (Discord). */
function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  const copy = async (text: string) => {
    try { await navigator.clipboard.writeText(text); setCopied(text); setTimeout(() => setCopied(null), 1600); } catch {}
  };
  return { copied, copy };
}

/** Compact row of round icon buttons (footer, contact, links page). */
export function SocialRow({ size = 40 }: { size?: number }) {
  const { socials } = useContent().profile;
  const { copied, copy } = useCopy();
  return (
    <div className="flex flex-wrap gap-2">
      {socials.map((s) => {
        const cls = "grid place-items-center rounded-[3px] border border-rule bg-card text-muted transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]";
        const style = { width: size, height: size };
        return s.url ? (
          <a key={s.id} href={s.url} target="_blank" rel="noopener" aria-label={`${s.label} ${s.handle}`} title={`${s.label} · ${s.handle}`} className={cls} style={style}>
            <SocialIcon id={s.id} size={Math.round(size * 0.42)} />
          </a>
        ) : (
          <button key={s.id} type="button" onClick={() => copy(s.handle)} aria-label={`Copy ${s.label} handle ${s.handle}`} title={copied === s.handle ? "Copied!" : `${s.label} · ${s.handle} (click to copy)`} className={cls} style={style}>
            <SocialIcon id={s.id} size={Math.round(size * 0.42)} />
          </button>
        );
      })}
    </div>
  );
}

/** Big friendly cards: icon, platform, handle, one-liner. */
export function SocialGrid() {
  const { socials } = useContent().profile;
  const { copied, copy } = useCopy();
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
      {socials.map((s) => {
        const body = (
          <>
            <span className="grid h-11 w-11 place-items-center rounded-[3px] text-white" style={{ background: "var(--accent)" }}>
              <SocialIcon id={s.id} size={19} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex items-baseline justify-between gap-3">
                <span className="text-[17px] font-semibold tracking-[-0.02em]">{s.label}</span>
                <span className="accent text-[14px] opacity-0 transition-opacity group-hover:opacity-100">{s.url ? <Icon name="arrow-up-right" /> : copied === s.handle ? "Copied!" : "Copy"}</span>
              </span>
              <span className="block truncate text-[14px] text-muted">{s.handle} · {s.blurb}</span>
            </span>
          </>
        );
        const cls = "card spot group flex items-center gap-4 p-5 text-left";
        return s.url ? (
          <a key={s.id} href={s.url} target="_blank" rel="noopener" className={cls}>{body}</a>
        ) : (
          <button key={s.id} type="button" onClick={() => copy(s.handle)} className={cls} style={{ cursor: "pointer" }}>{body}</button>
        );
      })}
    </div>
  );
}
