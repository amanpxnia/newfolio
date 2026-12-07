// Everything editable in /admin. Each collection's default comes from the content files;
// an admin save stores an override that replaces it (objects deep-merge so new fields still show).
import { copy } from "@/content/copy";
import { journey } from "@/content/journey";
import { cv } from "@/content/cv";
import { profile, socials, heroWho, heroOutcome, workedWith, results, categories, cases, pillars, framework, services, proof, testimonials } from "@/content/site";
import { caseStudies, caseDepth } from "@/content/cases";
import { allPosts } from "@/content/posts";
import { industries, operatingAcross, capabilities, recurringProblems } from "@/content/industries";
import { music, books, gear } from "@/content/more";

export const defaults = {
  copy,
  profile: { profile, socials },
  hero: { who: heroWho, outcome: heroOutcome, workedWith, journey },
  home: { results, categories, featured: cases, pillars, framework, services, proof, testimonials },
  blog: allPosts,
  caseStudies,
  caseDepth,
  markets: { industries, operatingAcross, capabilities, recurringProblems },
  more: { music, books, gear },
  cv,
};

export type Content = typeof defaults;
export type CollectionKey = keyof Content;

export const collections: { key: CollectionKey; label: string; hint: string; pages: string }[] = [
  { key: "copy", label: "Site text", hint: "Every button, heading, label and empty state.", pages: "All pages" },
  { key: "hero", label: "Hero", hint: "Rotating headline halves and the companies-by-year list (name, year, link)", pages: "Home" },
  { key: "home", label: "Home sections", hint: "How I operate principles (and testimonials, hidden until real quotes exist).", pages: "Home" },
  { key: "blog", label: "Blog posts", hint: "Write, edit, publish and delete posts, with image uploads to the CDN.", pages: "Writing" },
  { key: "caseStudies", label: "Case studies", hint: "All case-study pages (/work/…) and the portfolio list.", pages: "Case studies, Portfolio" },
  { key: "caseDepth", label: "Case study depth", hint: "Model, mandate, milestones and results by category, per case study.", pages: "Case studies" },
  { key: "markets", label: "Markets & capabilities", hint: "Industries, operating-across tags, capabilities and recurring problems.", pages: "Work" },
  { key: "profile", label: "Profile & socials", hint: "Bio, email, booking link and social handles.", pages: "All pages" },
  { key: "cv", label: "CV", hint: "Summary, experience, highlights, skills, education and courses. **bold** marks bold text.", pages: "CV" },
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
