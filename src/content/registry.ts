// Everything editable in /admin. Each collection's default comes from the content files;
// an admin save stores an override that replaces it (objects deep-merge so new fields still show).
import { copy } from "@/content/copy";
import { profile, socials, heroWho, heroOutcome, workedWith, results, categories, cases, pillars, framework, services, proof, testimonials } from "@/content/site";
import { caseStudies, caseDepth } from "@/content/cases";
import { allPosts } from "@/content/posts";
import { industries, operatingAcross, capabilities, recurringProblems } from "@/content/industries";
import { eras } from "@/content/roles";
import { music, books, gear } from "@/content/more";

export const defaults = {
  copy,
  profile: { profile, socials },
  hero: { who: heroWho, outcome: heroOutcome, workedWith },
  home: { results, categories, featured: cases, pillars, framework, services, proof, testimonials },
  blog: allPosts,
  caseStudies,
  caseDepth,
  markets: { industries, operatingAcross, capabilities, recurringProblems },
  timeline: eras,
  more: { music, books, gear },
};

export type Content = typeof defaults;
export type CollectionKey = keyof Content;

export const collections: { key: CollectionKey; label: string; hint: string; pages: string }[] = [
  { key: "copy", label: "Site text", hint: "Every button, heading, label and empty state.", pages: "All pages" },
  { key: "hero", label: "Hero", hint: "Rotating headline halves and the companies marquee.", pages: "Home" },
  { key: "home", label: "Home sections", hint: "Results, featured case studies, principles, framework, services.", pages: "Home" },
  { key: "blog", label: "Blog posts", hint: "Titles, summaries and full post bodies.", pages: "Writing" },
  { key: "caseStudies", label: "Case studies", hint: "All case study pages and the Work grid.", pages: "Work" },
  { key: "caseDepth", label: "Case study depth", hint: "Model, mandate, milestones and results by category, per case study.", pages: "Work" },
  { key: "markets", label: "Markets & capabilities", hint: "Five markets, operating-across tags, capabilities, recurring problems.", pages: "Home, About" },
  { key: "timeline", label: "Experience timeline", hint: "Eras and roles.", pages: "Experience" },
  { key: "profile", label: "Profile & socials", hint: "Bio, email, booking link and social handles.", pages: "All pages" },
  { key: "more", label: "Music, books & gear", hint: "The lists under More.", pages: "More" },
];

export const isCollection = (k: string): k is CollectionKey => k in defaults;

/** Objects merge key by key; arrays and primitives from the override win. */
export function deepMerge<T>(base: T, over: unknown): T {
  if (over === null || over === undefined) return base;
  if (Array.isArray(base) || Array.isArray(over)) return over as T;
  if (typeof base === "object" && base !== null && typeof over === "object") {
    const out: Record<string, unknown> = { ...(base as Record<string, unknown>) };
    for (const [k, v] of Object.entries(over as Record<string, unknown>)) out[k] = deepMerge(out[k], v);
    return out as T;
  }
  return over as T;
}
