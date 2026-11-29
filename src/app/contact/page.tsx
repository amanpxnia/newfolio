import type { Metadata } from "next";
import { Shell } from "@/components/Shell";
import ContactBento from "@/components/ContactBento";
import { getContent } from "@/lib/content";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Aman Punia." };

// Contact page is just the bento grid. Its button opens email when one is set,
// otherwise Telegram (the fastest direct line), otherwise the socials page.
export default async function ContactPage() {
  const { profile: p, copy, hero, caseStudies } = await getContent();
  const telegram = p.socials.find((s) => s.id === "telegram")?.url;
  const cta = p.profile.email ? `mailto:${p.profile.email}` : telegram || "/socials";
  return (
    <Shell>
      <h1 className="sr-only">{copy.contact.title} {copy.contact.titleAccent}</h1>
      <section className="wrap pb-28 pt-10 md:pt-16">
        <ContactBento
          names={hero.workedWith.flatMap((g) => g.names).filter((n) => n !== "CS:GO ecosystem")}
          engagements={caseStudies.length}
          quote={`${copy.about.philosophy} ${copy.about.philosophyAccent}`}
          ctaHref={cta}
        />
      </section>
    </Shell>
  );
}
