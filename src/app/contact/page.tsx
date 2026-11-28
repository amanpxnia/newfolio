import type { Metadata } from "next";
import { Shell, PageHead } from "@/components/Shell";
import ContactForm from "@/components/ContactForm";

import { SocialRow } from "@/components/Socials";
import ContactBento from "@/components/ContactBento";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Contact", description: "Get in touch with Aman Punia." };

export default async function ContactPage() {
  const { profile: p, copy, hero, caseStudies } = await getContent();
  const { profile } = p;
  const t = copy.contact;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap grid gap-14 pb-20 pt-10 md:grid-cols-[1.4fr_1fr] md:gap-20">
        <div id="contact-form" className="scroll-mt-24">
          <ContactForm />
        </div>
        <aside className="grid content-start gap-8">
          {profile.bookingUrl && (
            <div className="card p-6">
              <div className="h3">{t.callTitle}</div>
              <p className="mt-2 text-[15px] text-muted">{t.callBody}</p>
              <a href={profile.bookingUrl} target="_blank" rel="noopener" className="btn btn-ghost mt-5">{t.callCta} <span className="arrow"><Icon name="arrow-up-right" /></span></a>
            </div>
          )}
          <div>
            <div className="eyebrow mb-3">{t.elsewhere}</div>
            <SocialRow size={44} />
            {profile.email && <a className="tlink mt-4 inline-block text-[15px]" href={`mailto:${profile.email}`}>{profile.email}</a>}
            <p className="mt-3 text-[14px] text-faint">{t.fastest}</p>
          </div>
        </aside>
      </section>
      <section className="wrap pb-28">
        <ContactBento
          names={hero.workedWith.flatMap((g) => g.names).filter((n) => n !== "CS:GO ecosystem")}
          engagements={caseStudies.length}
          quote={`${copy.about.philosophy} ${copy.about.philosophyAccent}`}
        />
      </section>
    </Shell>
  );
}
