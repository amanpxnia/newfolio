"use client";
import { useMemo, useState } from "react";
import { useContent } from "@/components/ContentProvider";
import { Icon } from "@/components/ui/icons";
import { Reveal } from "@/components/Motion";
import type { JourneyItem } from "@/content/journey";

const mark = (n: string) => {
  const words = n.replace(/[^A-Za-z0-9 ]/g, " ").trim().split(/\s+/);
  return (words.length > 1 ? words.map((w) => w[0]).join("") : words[0].slice(0, 2)).slice(0, 2).toUpperCase();
};
const host = (u: string) => {
  try { return new URL(u).hostname.replace(/^www\./, ""); } catch { return ""; }
};

function Entry({ it }: { it: JourneyItem }) {
  const [clicks, setClicks] = useState(0);
  const img = "h-[15px] w-[15px] shrink-0 rounded-[2px] object-contain";
  const icon = it.logo ? (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={it.logo} alt="" width={15} height={15} loading="lazy" decoding="async" className={`${img} ${it.logoDark ? "logo-light" : ""}`} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {it.logoDark && <img src={it.logoDark} alt="" width={15} height={15} loading="lazy" decoding="async" className={`${img} logo-dark`} />}
    </>
  ) : (
    <span className="grid h-[15px] w-[15px] shrink-0 place-items-center rounded-[2px] bg-[var(--accent-soft)] font-[family-name:var(--font-space-mono)] text-[6.5px] font-bold leading-none text-accent" aria-hidden>
      {mark(it.name)}
    </span>
  );
  const name = <span className="text-[13px] font-medium tracking-[-0.01em]">{it.name}</span>;
  if (!it.url) return <span className="inline-flex items-center gap-1.5">{icon}{name}</span>;
  return (
    <a href={it.url} target="_blank" rel="noopener" title={host(it.url)} aria-label={`${it.name}, opens ${host(it.url)}`} onClick={() => setClicks((n) => n + 1)} className="journey-link group inline-flex items-center gap-1.5">
      {icon}
      {name}
      <span key={clicks} className="journey-arrow text-faint transition-colors group-hover:text-accent" data-launch={clicks > 0} aria-hidden><Icon name="arrow-up-right" size={8} /></span>
    </a>
  );
}

/** Companies grouped by year, newest first. Edited in /admin → Hero → Journey. */
export default function Journey({ title }: { title: string }) {
  const items = useContent().hero.journey;
  const years = useMemo(() => {
    const by = new Map<number, JourneyItem[]>();
    for (const it of items) if (it.year > 0 && it.name) by.set(it.year, [...(by.get(it.year) ?? []), it]);
    return [...by.entries()].sort((a, b) => b[0] - a[0]);
  }, [items]);
  if (!years.length) return null;
  return (
    <div className="wrap mt-[var(--s-section)]">
      <p className="eyebrow text-faint">{title}</p>
      <ol className="mt-[var(--s-label)] grid gap-4">
        {years.map(([year, list], i) => (
          <li key={year}>
            <Reveal delay={Math.min(i, 6) * 50}>
              <div className="grid grid-cols-[44px_minmax(0,1fr)] items-baseline gap-3 md:grid-cols-[56px_minmax(0,1fr)] md:gap-4">
                <span className="serif text-[15px] leading-none tracking-[-0.02em] text-ink">{year}</span>
                <ul className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
                  {list.map((it) => <li key={it.name} className="leading-none"><Entry it={it} /></li>)}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
