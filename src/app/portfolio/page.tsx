import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead, Arrows } from "@/components/Shell";
import PrintButton from "@/components/PrintButton";
import { getContent } from "@/lib/content";
import EvidenceTag from "@/components/EvidenceTag";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "Portfolio", description: "One-page portfolio: problems, actions and results." };

// Portfolio rule: no dates or timelines anywhere on this page.
const noDates = (s: string) => s.replace(/,?\s*(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)[a-z]*\s+\d{4}/g, "").replace(/\b(19|20)\d{2}\b/g, "").trim();

export default async function PortfolioPage() {
  const { caseStudies, home, copy } = await getContent();
  const { proof } = home;
  const t = copy.portfolio;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} lede={t.lede} />
      <section className="wrap pt-10">
        <PrintButton label={t.print} />
      </section>

      <section className="wrap pt-14">
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 border-t border-rule pt-10 md:grid-cols-4">
          {proof.map((p) => (
            <div key={p.label}>
              <div className="num text-[40px]">{p.value}</div>
              <p className="mt-2 text-[14px] text-muted">{p.label}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="wrap pb-24 pt-16">
        <div className="grid gap-6">
          {caseStudies.filter((c) => c.status !== "profile").map((c, i) => (
            <article key={c.slug} className="card p-7 md:p-10" style={{ breakInside: "avoid" }}>
              <div className="eyebrow">{String(i + 1).padStart(2, "0")} · {c.company}</div>
              <h2 className="mt-2 text-[clamp(24px,3vw,34px)] font-semibold leading-[1.1] tracking-[-0.035em]">{c.title}</h2>
              {c.tricky && <p className="mt-3 text-[16px] text-muted">{c.tricky}</p>}
              <div className="mt-6 grid gap-8 md:grid-cols-[1.4fr_1fr]">
                <Arrows items={c.did.slice(0, 4)} />
                <div className="grid content-start gap-5">
                  {c.results.slice(0, 3).map((r) => (
                    <div key={r.label}>
                      <div className="num text-[24px]">{r.value}</div>
                      <div className="text-[13px] text-muted">{noDates(r.label)}</div>
                      <EvidenceTag e={r.evidence} />
                    </div>
                  ))}
                </div>
              </div>
              {c.learned && <p className="mt-6 border-t border-rule pt-5 text-[16px] font-medium">&ldquo;{c.learned}&rdquo;</p>}
              <Link href={`/work/${c.slug}`} className="tlink mt-4 inline-block text-[14px]">{t.fullCase} <Icon name="arrow-right" /></Link>
            </article>
          ))}
        </div>
        <p className="mt-10 text-center text-[14px] text-faint">{t.datesNote} <Link href="/experience" className="tlink">{t.datesLink}</Link>.</p>
      </section>
    </Shell>
  );
}
