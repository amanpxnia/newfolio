"use client";
import Link from "next/link";
import { useState } from "react";
import { filterLabels, matchesFilter, type CaseStudy, type Filter } from "@/content/cases";
import { Reveal } from "@/components/Motion";
import EvidenceTag from "@/components/EvidenceTag";
import { Icon } from "@/components/ui/icons";

export default function WorkGrid({ caseStudies, allLabel, inProgress }: { caseStudies: CaseStudy[]; allLabel: string; inProgress: string }) {
  const [f, setF] = useState<Filter | "all">("all");
  const used = (Object.keys(filterLabels) as Filter[]).filter((k) => caseStudies.some((c) => matchesFilter(c.filters, k)));
  const list = f === "all" ? caseStudies : caseStudies.filter((c) => matchesFilter(c.filters, f));

  return (
    <>
      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter case studies">
        {(["all", ...used] as const).map((k) => {
          const on = f === k;
          return (
            <button
              key={k}
              onClick={() => setF(k)}
              aria-pressed={on}
              className="pill transition-colors"
              style={on ? { background: "var(--ink)", color: "var(--paper)", borderColor: "var(--ink)" } : { cursor: "pointer" }}
            >
              {k === "all" ? allLabel : filterLabels[k]}
            </button>
          );
        })}
      </div>

      <div className="grid gap-4">
        {list.map((c, i) => (
          <Reveal key={c.slug} delay={i * 50}>
            <Link href={`/work/${c.slug}`} className="card spot group grid gap-8 p-7 md:grid-cols-[1.3fr_1fr] md:p-10">
              <div>
                <div className="eyebrow flex flex-wrap items-center gap-2">{c.company}{c.when ? ` · ${c.when}` : ""}{c.status === "profile" && <span className="pill" style={{ height: 22, fontSize: 11.5 }}>{inProgress}</span>}</div>
                <h2 className="mt-3 text-[clamp(24px,2.8vw,32px)] font-semibold leading-[1.1] tracking-[-0.035em]">
                  {c.title}{" "}<span className="accent inline-block transition-transform group-hover:translate-x-1" aria-hidden><Icon name="arrow-right" /></span>
                </h2>
                <p className="mt-3 max-w-[46ch] text-[15px] text-muted">{c.hook}</p>
              </div>
              <div className="grid grid-cols-2 content-end gap-6">
                {c.results.slice(0, 2).map((r) => (
                  <div key={r.label}>
                    <div className="num text-[26px]">{r.value}</div>
                    <div className="mt-1.5 text-[13px] leading-snug text-muted">{r.label}</div>
                    <EvidenceTag e={r.evidence} />
                  </div>
                ))}
              </div>
            </Link>
          </Reveal>
        ))}
      </div>
    </>
  );
}
