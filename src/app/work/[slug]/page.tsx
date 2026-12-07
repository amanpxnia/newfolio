import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import HomeLink from "@/components/HomeLink";
import { CountUp, Reveal } from "@/components/Motion";
import { ScrollProgress, Spotlight } from "@/components/Polish";
import { caseStudies as defaultCases } from "@/content/cases";
import { getContent } from "@/lib/content";
import EvidenceTag from "@/components/EvidenceTag";
import LeadBlock from "@/components/LeadBlock";
import { Icon } from "@/components/ui/icons";
import ClientLogo from "@/components/ClientLogo";

export const dynamicParams = true;
export function generateStaticParams() {
  return defaultCases.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const c = (await getContent()).caseStudies.find((x) => x.slug === slug);
  if (!c) return {};
  return { title: `${c.title} · ${c.company}`, description: c.hook, openGraph: { title: `${c.title} · ${c.company}`, description: c.hook } };
}

function Block({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-3 border-t border-rule py-10 md:grid-cols-[200px_1fr] md:gap-10 md:py-14">
        <h2 className="eyebrow pt-1">{label}</h2>
        <div className="min-w-0 max-w-[68ch]">{children}</div>
      </section>
    </Reveal>
  );
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const { caseStudies, caseDepth, copy, home } = await getContent();
  const { categories } = home;
  const t = copy.caseStudy;
  const c = caseStudies.find((x) => x.slug === slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === slug);
  const next = caseStudies[(i + 1) % caseStudies.length];
  const d = caseDepth[slug];
  const arrows = (items: string[]) => (
    <ul className="grid gap-3">
      {items.map((t) => (
        <li key={t} className="flex gap-3 text-[17px] leading-relaxed"><span className="accent mt-[0.45em] select-none" aria-hidden><Icon name="arrow-right" size={11} /></span><span>{t}</span></li>
      ))}
    </ul>
  );

  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <HomeLink />
      <main>
        <article className="wrap pb-10 pt-14 md:pt-20">
          <Link href="/portfolio" className="eyebrow transition-colors hover:text-ink"><Icon name="arrow-left" className="mr-2" />{t.back}</Link>

          <header className="mt-10 md:mt-14">
            <div className="eyebrow flex flex-wrap items-center gap-x-2 gap-y-1"><ClientLogo name={c.company} size={16} /><span>{c.company} · {c.role}{c.when ? ` · ${c.when}` : ""}</span></div>
            <h1 className="h2 mt-4 max-w-[18ch]" style={{ fontSize: "clamp(36px, 6vw, 72px)", lineHeight: 1.02 }}>{c.title}</h1>
            <p className="lede mt-6">{c.hook}</p>
            <div className="mt-6 flex flex-wrap gap-2">{c.status === "profile" && <span className="pill" style={{ color: "var(--accent)", borderColor: "var(--accent)", background: "transparent" }}>{copy.common.inProgress}</span>}{c.tags.map((t) => <span key={t} className="pill">{t}</span>)}</div>
          </header>

          {/* Results */}
          {c.results.length > 0 && <section aria-label="Results" className="mt-14 grid grid-cols-2 gap-x-8 gap-y-10 border-t border-rule pt-10 md:mt-20 md:grid-cols-4">
            {c.results.map((r) => (
              <div key={r.label}>
                <div className="num text-[34px] md:text-[44px]"><CountUp value={r.value} /></div>
                <p className="mt-2 max-w-[22ch] text-[14px] leading-snug text-muted">{r.label}</p>
                <EvidenceTag e={r.evidence} />
              </div>
            ))}
          </section>}

          <div className="mt-16 md:mt-24">
            {d && <Block label={t.model}><p className="text-[18px] leading-relaxed">{d.model}</p></Block>}
            <Block label={t.context}><p className="text-[18px] leading-relaxed">{c.setup}</p></Block>
            {c.tricky && <Block label={t.challenge}><p className="text-[18px] leading-relaxed">{c.tricky}</p></Block>}
            {d && <Block label={t.mandate}>{arrows(d.mandate)}</Block>}
            <Block label={t.systems}>{arrows(c.did)}</Block>
            {d && d.milestones.length > 0 && (
              <Block label={t.milestones}>
                <ul>
                  {d.milestones.map((m) => (
                    <li key={m.text} className="row flex items-center justify-between gap-4" style={{ padding: "14px 0" }}>
                      <span className="text-[16px]">{m.text}</span>
                      <EvidenceTag e={m.evidence} className="shrink-0" style={{ marginTop: 0 }} />
                    </li>
                  ))}
                </ul>
              </Block>
            )}
            {d && (
              <Block label={t.results}>
                <div className="grid gap-3 sm:grid-cols-3">
                  {categories.map((cat) => {
                    const items = d.byCategory[cat.id] ?? [];
                    return (
                      <div key={cat.id} className="card p-5">
                        <div className="text-[14.5px] font-semibold">{cat.label}</div>
                        <div className="text-[12px] text-faint">{cat.metrics}</div>
                        <div className="mt-4 grid gap-4">
                          {items.length ? items.map((r) => (
                            <div key={r.label}>
                              <div className="num text-[22px]">{r.value}</div>
                              <div className="text-[13px] leading-snug text-muted">{r.label}</div>
                              <EvidenceTag e={r.evidence} />
                            </div>
                          )) : <div className="text-[13px] text-faint">{t.beingDocumented}</div>}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </Block>
            )}
            {d && (
              <Block label={t.contribution}>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div className="card p-5">
                    <div className="text-[14.5px] font-semibold">{t.myContribution}</div>
                    <ul className="mt-3 grid gap-2 text-[15px] text-muted">{d.mine.map((t) => <li key={t}>· {t}</li>)}</ul>
                  </div>
                  <div className="card p-5">
                    <div className="text-[14.5px] font-semibold">{t.companyOutcomes}</div>
                    {d.company.length ? (
                      <ul className="mt-3 grid gap-2 text-[15px] text-muted">{d.company.map((t) => <li key={t}>· {t}</li>)}</ul>
                    ) : (
                      <p className="mt-3 text-[15px] text-muted">{t.noCompany}</p>
                    )}
                  </div>
                </div>
              </Block>
            )}
            {c.oops && (
              <Block label={t.oops}>
                <div className="card p-7 md:p-9" style={{ background: "var(--accent-soft)", borderColor: "transparent" }}>
                  <p className="text-[clamp(28px,4vw,40px)] font-semibold leading-[1.05] tracking-[-0.04em]">{c.oops.headline}</p>
                  <p className="mt-4 text-[16px] text-muted">{c.oops.body}</p>
                </div>
              </Block>
            )}
            {c.learned && (
              <Block label={t.lesson}>
                <p className="text-[clamp(22px,2.6vw,30px)] font-semibold leading-[1.2] tracking-[-0.03em]">&ldquo;{c.learned}&rdquo;</p>
              </Block>
            )}
            {c.note && <p className="border-t border-rule pt-6 text-[13px] text-faint">{c.note}</p>}
          </div>
        </article>

        {/* Next + hello */}
        <section className="wrap pb-24 pt-10 md:pb-32">
          <Link href={`/work/${next.slug}`} className="card spot group block p-7 md:p-10">
            <div className="eyebrow inline-flex items-center gap-2">{t.next} · <ClientLogo name={next.company} size={13} />{next.company}</div>
            <div className="mt-3 text-[clamp(24px,3vw,36px)] font-semibold leading-[1.1] tracking-[-0.035em]">
              {next.title}{" "}<span className="accent inline-block transition-transform group-hover:translate-x-1" aria-hidden><Icon name="arrow-right" /></span>
            </div>
            <p className="mt-3 text-[15px] text-muted">{next.hook}</p>
          </Link>
        </section>
        <LeadBlock />
      </main>
    </>
  );
}
