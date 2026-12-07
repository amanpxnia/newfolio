"use client";
import { useContent } from "@/components/ContentProvider";
import type { JourneyItem } from "@/content/journey";

// A client's favicon, looked up by name from the companies-by-year list (hero.journey),
// so each logo (and its dark-mode version) is set in one place: /admin → Hero → Journey.
// Renders nothing when the client has no logo.

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9]/g, "");

export function findClient(items: JourneyItem[], name: string): JourneyItem | undefined {
  const n = norm(name);
  if (!n) return undefined;
  return (
    items.find((it) => norm(it.name) === n) ??
    // "Triplespeed" ↔ "Triplespeed.ai", "CS:GO ecosystem" ↔ "CS:GO communities"
    items.find((it) => { const m = norm(it.name); return m.length >= 4 && n.length >= 4 && (m.startsWith(n) || n.startsWith(m) || m.slice(0, 4) === n.slice(0, 4) && (m.includes("csgo") || n.includes("csgo"))); })
  );
}

export default function ClientLogo({ name, size = 14, className = "" }: { name: string; size?: number; className?: string }) {
  const it = findClient(useContent().hero.journey, name);
  if (!it?.logo) return null;
  const cls = `inline-block shrink-0 rounded-[2px] object-contain align-[-0.15em] ${className}`;
  return (
    <>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={it.logo} alt="" width={size} height={size} loading="lazy" decoding="async" className={`${cls} ${it.logoDark ? "logo-light" : ""}`} style={{ width: size, height: size }} />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {it.logoDark && <img src={it.logoDark} alt="" width={size} height={size} loading="lazy" decoding="async" className={`${cls} logo-dark`} style={{ width: size, height: size }} />}
    </>
  );
}
