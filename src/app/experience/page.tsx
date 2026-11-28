import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead, SayHi } from "@/components/Shell";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Experience", description: "Aman Punia career timeline." };

export default async function ExperiencePage() {
  const { timeline: eras, copy } = await getContent();
  const t = copy.experience;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pb-6 pt-12">
        {eras.map((era) => (
          <div key={era.name} className="grid gap-4 border-t border-rule py-10 md:grid-cols-[220px_1fr] md:gap-10 md:py-14">
            <div>
              <h2 className="h3">{era.name}</h2>
              <p className="mt-1 text-[14px] text-muted">{era.blurb}</p>
            </div>
            <ul>
              {era.roles.map((r) => {
                const inner = (
                  <>
                    <span>
                      <span className="row-title block text-[17px] font-semibold tracking-[-0.015em] transition-colors">
                        {r.company}{r.story && <span className="accent"> <Icon name="arrow-right" size={11} /></span>}
                      </span>
                      <span className="block text-[14.5px] text-muted">{r.role}</span>
                    </span>
                    <span className="flex items-center gap-3 md:justify-end">
                      <span className="pill">{r.type}</span>
                      {r.dates && <span className="num whitespace-nowrap text-[13px] text-faint" style={{ letterSpacing: "-0.02em" }}>{r.dates}</span>}
                    </span>
                  </>
                );
                return (
                  <li key={r.company}>
                    {r.story ? (
                      <Link href={`/work/${r.story}`} className="row md:grid-cols-[1fr_auto] md:items-center md:gap-6">{inner}</Link>
                    ) : (
                      <div className="row md:grid-cols-[1fr_auto] md:items-center md:gap-6">{inner}</div>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
        <p className="pt-4 text-[14px] text-faint">{t.alsoAvailable} <Link href="/portfolio" className="tlink">{t.portfolioLink}</Link> {t.and} <Link href="/cv" className="tlink">{t.cvLink}</Link>.</p>
      </section>
      <SayHi />
    </Shell>
  );
}
