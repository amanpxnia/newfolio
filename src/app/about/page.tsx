import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead, Block, SayHi } from "@/components/Shell";
import { SocialGrid } from "@/components/Socials";
import { getContent } from "@/lib/content";
import { Icon } from "@/components/ui/icons";

export const metadata: Metadata = { title: "About", description: "Aman Punia: From Narrative to Distribution to Growth." };

export default async function AboutPage() {
  const content = await getContent();
  const t = content.copy.about;
  const { capabilities, industries, operatingAcross, recurringProblems } = content.markets;
  const six = t.revolves;
  const chapters = t.chapters;
  return (
    <Shell>
      <PageHead eyebrow={t.eyebrow} title={<>{t.title} <span className="accent">{t.titleAccent}</span></>} />
      <div className="wrap pb-4 pt-10">
        <div>
          <div className="grid max-w-[64ch] gap-4 text-[18px] leading-relaxed">
            <p>{t.intro1}</p>
            <p className="text-muted">{t.intro2}</p>
            {t.intro3 && <p className="text-muted">{t.intro3}</p>}
          </div>
        </div>
      </div>

      <div className="wrap pt-10">
        <Block label={t.revolvesLabel}>
          <ol className="grid gap-3 sm:grid-cols-2">
            {six.map((t, i) => (
              <li key={t} className="card p-5">
                <div className="num text-[12px] text-faint">{String(i + 1).padStart(2, "0")}</div>
                <p className="mt-1 text-[15.5px]">{t}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label={t.philosophyLabel}>
          <p className="text-[clamp(22px,2.6vw,30px)] font-semibold leading-[1.25] tracking-[-0.03em]">
            {t.philosophy} <span className="accent">{t.philosophyAccent}</span>
          </p>
          <ul className="mt-6 grid gap-2 text-[16px] text-muted">
            {t.principles.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Block>

        <Block label={t.industryLabel}>
          <ul className="grid gap-2">
            {industries.map((i) => (
              <li key={i.slug}>
                <div className="row" style={{ padding: "14px 0" }}>
                  <span><span className="num mr-3 text-[12px] text-faint">{i.n}</span><span className="text-[16.5px] font-semibold">{i.name}</span></span>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1">{t.operatingAcross}</span>
            {operatingAcross.map((o) => <span key={o} className="pill" style={{ color: "var(--ink)" }}>{o}</span>)}
          </div>
        </Block>

        <Block label={t.problemsLabel}>
          <div className="overflow-hidden rounded-[14px] border border-rule">
            <table className="w-full text-left text-[14.5px]">
              <thead className="bg-card text-[12px] uppercase tracking-[0.05em] text-faint">
                <tr><th className="px-4 py-3 font-medium">{t.problemCol}</th><th className="px-4 py-3 font-medium">{t.approachCol}</th><th className="hidden px-4 py-3 font-medium sm:table-cell">{t.proofCol}</th></tr>
              </thead>
              <tbody>
                {recurringProblems.map((r) => (
                  <tr key={r.problem} className="border-t border-rule align-top">
                    <td className="px-4 py-3 font-semibold">{r.problem}</td>
                    <td className="px-4 py-3 text-muted">{r.approach}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      {r.proof.map((pr, i) => <span key={pr.href}><Link href={pr.href} className="tlink">{pr.label}</Link>{i < r.proof.length - 1 ? ", " : ""}</span>)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block label={t.capabilitiesLabel}>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {capabilities.map((c) => (
              <div key={c.capability}>
                <div className="text-[15.5px] font-semibold">{c.capability}</div>
                <div className="text-[14px] text-muted">{c.bring}</div>
              </div>
            ))}
          </div>
        </Block>

        <Block label={t.careerLabel}>
          <ol className="grid gap-7">
            {chapters.map((c) => (
              <li key={c.n} className="grid grid-cols-[40px_1fr] gap-2">
                <span className="num pt-1 text-[13px] text-faint">{c.n}</span>
                <div>
                  <div className="h3">{c.name}</div>
                  <p className="mt-1 text-[16px] text-muted">{c.body}{c.href && <> <Link href={c.href} className="tlink">{t.caseStudyLink} <Icon name="arrow-right" /></Link></>}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-[15px]"><Link href="/experience" className="tlink">{t.timelineLink}</Link> · <Link href="/portfolio" className="tlink">{t.portfolioLink}</Link> · <Link href="/cv" className="tlink">{t.cvLink}</Link></p>
        </Block>

        <Block label={t.elsewhereLabel}>
          <SocialGrid />
        </Block>
      </div>
      <SayHi />
    </Shell>
  );
}
