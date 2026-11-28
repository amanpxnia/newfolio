import type { Metadata } from "next";
import Link from "next/link";
import { getContent } from "@/lib/content";
import { ShinyButton } from "@/components/ui/shiny-button";
import { SocialRow } from "@/components/Socials";
import Rainbow from "@/components/Rainbow";
import { published } from "@/content/posts";

export const metadata: Metadata = { title: "Links", description: "Aman Punia, all links." };

// Link-in-bio page for social bios. Deliberately no nav/footer.
export default async function LinksPage() {
  const { blog: all, copy, profile } = await getContent();
  const blog = published(all);
  const t = copy.links;
  const latest = blog[0];
  const links = [
    { href: "/work", label: t.caseStudies },
    ...(latest ? [{ href: `/blog/${latest.slug}`, label: `${t.latest} ${latest.title}` }] : []),
    { href: "/portfolio", label: t.portfolio },
    { href: "/cv", label: t.cvs },
    { href: "/", label: t.website },
  ];
  return (
    <main className="relative isolate mx-auto flex min-h-screen max-w-[480px] flex-col items-center overflow-x-clip px-4 pb-16 pt-16 text-center">
      <div className="hero-glow" aria-hidden style={{ left: "-40%", top: "-160px" }} />
      <h1 className="text-[30px] font-semibold tracking-[-0.03em]"><Rainbow>{profile.profile.name}</Rainbow></h1>
      <p className="mt-1 text-[15px] text-muted">{t.tagline}</p>
      <nav className="mt-10 grid w-full gap-3" aria-label="Links">
        <ShinyButton href="/contact" size="md" className="w-full" cornerRadius={14}>{t.getInTouch}</ShinyButton>
        {links.map((l) => (
          <Link key={l.href} href={l.href} className="btn btn-ghost w-full" style={{ height: 54, fontSize: 16, borderRadius: 14, background: "var(--card)" }}>
            {l.label}
          </Link>
        ))}
      </nav>
      <div className="mt-10 flex justify-center"><SocialRow size={46} /></div>
      <p className="mt-12 text-[12px] text-faint"><Rainbow>{t.footer}</Rainbow></p>
    </main>
  );
}
