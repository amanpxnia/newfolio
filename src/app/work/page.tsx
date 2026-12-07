import type { Metadata } from "next";
import Link from "next/link";
import { Shell, PageHead, Block } from "@/components/Shell";
import { getContent } from "@/lib/content";
import ClientLogo from "@/components/ClientLogo";

export const metadata: Metadata = { title: "Work", description: "How Aman Punia works: philosophy, industries, problems solved and capabilities." };

// Work page: the "how I work" sections that used to live on About.
// Text: copy.about (intro, revolves, philosophy, labels) and the markets collection. All editable in /admin.
export default async function WorkPage() {
  const content = await getContent();
  const a = content.copy.about;
  const w = content.copy.work;
  const { capabilities, industries, operatingAcross, recurringProblems } = content.markets;
  return (
    <Shell>
      <PageHead eyebrow={w.eyebrow} title={<>{w.title} <span className="accent">{w.titleAccent}</span></>} />

      <div className="wrap pt-10">
        <div className="grid max-w-[64ch] gap-4 text-[18px] leading-relaxed">
          <p>{a.intro1}</p>
          <p className="text-muted">{a.intro2}</p>
          {a.intro3 && <p className="text-muted">{a.intro3}</p>}
        </div>
      </div>

      <div className="wrap pt-10">
        <Block label={a.revolvesLabel}>
          <ol className="grid gap-3 sm:grid-cols-2">
            {a.revolves.map((r, i) => (
              <li key={r} className="card p-5">
                <div className="num text-[12px] text-faint">{String(i + 1).padStart(2, "0")}</div>
                <p className="mt-1 text-[15.5px]">{r}</p>
              </li>
            ))}
          </ol>
        </Block>

        <Block label={a.philosophyLabel}>
          <p className="serif text-[clamp(24px,2.8vw,32px)] leading-[1.2] tracking-[-0.025em]">
            {a.philosophy} <span className="accent">{a.philosophyAccent}</span>
          </p>
          <ul className="mt-6 grid gap-2 text-[16px] text-muted">
            {a.principles.map((p) => <li key={p}>{p}</li>)}
          </ul>
        </Block>

        <Block label={a.industryLabel}>
          <ul className="grid">
            {industries.map((i) => (
              <li key={i.slug} className="row" style={{ padding: "14px 0" }}>
                <span><span className="num mr-3 text-[12px] text-faint">{i.n}</span><span className="text-[16.5px] font-semibold">{i.name}</span></span>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <span className="eyebrow mr-1">{a.operatingAcross}</span>
            {operatingAcross.map((o) => <span key={o} className="pill" style={{ color: "var(--ink)" }}>{o}</span>)}
          </div>
        </Block>

        <Block label={a.problemsLabel}>
          <div className="overflow-hidden rounded-[4px] border border-rule">
            <table className="w-full text-left text-[14.5px]">
              <thead className="bg-card font-[family-name:var(--font-space-mono)] text-[11.5px] uppercase tracking-[0.02em] text-faint">
                <tr><th className="px-4 py-3 font-normal">{a.problemCol}</th><th className="px-4 py-3 font-normal">{a.approachCol}</th><th className="hidden px-4 py-3 font-normal sm:table-cell">{a.proofCol}</th></tr>
              </thead>
              <tbody>
                {recurringProblems.map((r) => (
                  <tr key={r.problem} className="border-t border-rule align-top">
                    <td className="px-4 py-3 font-semibold">{r.problem}</td>
                    <td className="px-4 py-3 text-muted">{r.approach}</td>
                    <td className="hidden px-4 py-3 sm:table-cell">
                      {r.proof.map((pr, i) => <span key={pr.href}><Link href={pr.href} className="tlink inline-flex items-center gap-1.5"><ClientLogo name={pr.label} size={13} />{pr.label}</Link>{i < r.proof.length - 1 ? ", " : ""}</span>)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Block>

        <Block label={a.capabilitiesLabel}>
          <div className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
            {capabilities.map((c) => (
              <div key={c.capability}>
                <div className="text-[15.5px] font-semibold">{c.capability}</div>
                <div className="text-[14px] text-muted">{c.bring}</div>
              </div>
            ))}
          </div>
        </Block>

        <Block label={a.moreLabel}>
          <p className="text-[15px]"><Link href="/portfolio" className="tlink">{a.portfolioLink}</Link></p>
        </Block>
      </div>
      <div className="pb-[var(--s-section)]" />
    </Shell>
  );
}
