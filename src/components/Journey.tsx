"use client";
import { useMemo } from "react";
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
  const icon = (
    <span className="grid h-[22px] w-[22px] shrink-0 place-items-center rounded-[2px] bg-[var(--accent-soft)] font-[family-name:var(--font-space-mono)] text-[9px] font-bold text-accent" aria-hidden>
      {mark(it.name)}
    </span>
  );
  const name = <span className="text-[16px] font-medium tracking-[-0.015em]">{it.name}</span>;
  if (!it.url) return <span className="inline-flex items-center gap-2.5">{icon}{name}</span>;
  return (
    <a href={it.url} target="_blank" rel="noopener" className="journey-link group inline-flex items-center gap-2.5">
      {icon}
      {name}
      <span className="journey-arrow text-faint transition-colors group-hover:text-accent" aria-hidden><Icon name="arrow-right" size={10} /></span>
      <span className="font-[family-name:var(--font-space-mono)] text-[12px] text-muted underline decoration-[var(--rule)] underline-offset-4 transition-colors group-hover:text-accent group-hover:decoration-[var(--accent)]">
        {host(it.url)}
      </span>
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
    <div className="wrap mt-16 md:mt-20">
      <div className="flex items-center gap-4">
        <p className="eyebrow shrink-0 text-faint">{title}</p>
        <span className="h-px flex-1 bg-[var(--rule)]" aria-hidden />
      </div>
      <ol className="mt-4">
        {years.map(([year, list], i) => (
          <li key={year}>
            <Reveal delay={Math.min(i, 6) * 50}>
              <div className="grid gap-3 border-b border-rule py-5 md:grid-cols-[120px_minmax(0,1fr)] md:items-baseline md:gap-8">
                <span className="serif text-[26px] leading-none tracking-[-0.03em] text-ink">{year}</span>
                <ul className="flex flex-wrap items-center gap-x-8 gap-y-3">
                  {list.map((it) => <li key={it.name}><Entry it={it} /></li>)}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </div>
  );
}
