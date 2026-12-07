"use client";
import { Icon, type IconName } from "@/components/ui/icons";
import ClientLogo, { findClient } from "@/components/ClientLogo";
import { useContent } from "@/components/ContentProvider";
import { AgencyBentoGrid, type GridTile } from "@/components/ui/agency-bento-grid";

// Real data only: companies from site.ts, engagement count from cases.ts, Aman's own philosophy line.
export type ContactBentoProps = {
  names: string[];
  engagements: number;
  quote: string;
  ctaHref: string;
};

const POSITIONS: [number, number][] = [[1, 2], [2, 1], [2, 3], [3, 2], [1, 0], [1, 4], [3, 0], [3, 4]];

const mark = (n: string) => {
  const clean = n.replace(/[^A-Za-z0-9 ]/g, " ").trim();
  const words = clean.split(/\s+/);
  return (words.length > 1 ? words.map((w) => w[0]).join("") : clean.slice(0, 3)).slice(0, 3).toUpperCase();
};

const CHANNELS = [
  { name: "X", icon: "x" },
  { name: "LinkedIn", icon: "linkedin" },
  { name: "Telegram", icon: "telegram" },
  { name: "Discord", icon: "discord" },
  { name: "YouTube", icon: "youtube" },
  { name: "Dev.to", icon: "devto" },
  { name: "HackerRank", icon: "hackerrank" },
  { name: "Product Hunt", icon: "producthunt" },
  { name: "Paragraph", icon: "paragraph" },
] satisfies { name: string; icon: IconName }[];

export default function ContactBento({ names, engagements, quote, ctaHref }: ContactBentoProps) {
  const journey = useContent().hero.journey;
  const hasLogo = (n: string) => !!findClient(journey, n)?.logo;
  const tiles: GridTile[] = POSITIONS.slice(0, Math.min(POSITIONS.length, names.length)).map(([row, col], i) => ({
    id: i, row, col, name: names[i], mark: mark(names[i]),
    logo: hasLogo(names[i]) ? <ClientLogo name={names[i]} size={30} /> : undefined,
  }));
  const chip = (n: string) =>
    hasLogo(n) ? (
      <span className="grid h-5 w-5 place-items-center"><ClientLogo name={n} size={18} /></span>
    ) : (
      <span className="grid h-5 min-w-5 place-items-center rounded-[2px] bg-[var(--accent-soft)] px-1 font-mono text-[9px] font-semibold text-accent">{mark(n).slice(0, 2)}</span>
    );
  const partners = [...names, ...names].map((n) => ({ name: n, icon: chip(n) }));
  const tech = [...CHANNELS, ...CHANNELS].map(({ name, icon }) => ({ name, icon: <Icon name={icon} size={15} /> }));
  return (
    <AgencyBentoGrid
      teamTitle="Teams I've worked with"
      ctaText="Send a note"
      ctaHref={ctaHref}
      tiles={tiles}
      statValue={engagements}
      statLabel="Engagements documented"
      statDescription="Across consumer tech, startups, AI, gaming and Web3 & FinTech. Each has a case study or profile on this site."
      partners={partners}
      quoteBrand="How I work"
      quote={quote}
      quoteAuthor="Aman Punia"
      quoteRole="Growth & GTM"
      techTitle="Channels I build distribution on"
      techStack={tech}
    />
  );
}
