import type { Metadata } from "next";
import { Fragment } from "react";
import { Shell } from "@/components/Shell";
import PrintButton from "@/components/PrintButton";
import ClientLogo from "@/components/ClientLogo";
import { getContent } from "@/lib/content";
import type { CvEntry } from "@/content/cv";

export const metadata: Metadata = { title: "CV", description: "Aman Punia: growth and GTM experience, highlights, skills and education." };

/** Renders **bold** segments from the CV text. */
function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? <strong key={i} className="font-semibold text-ink">{part.slice(2, -2)}</strong> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  );
}

function Section({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <section className="mt-[var(--s-section)] break-inside-avoid-page">
      <h2 className="eyebrow">{label}</h2>
      <div className="mt-[var(--s-label)]">{children}</div>
    </section>
  );
}

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 grid gap-2">
      {items.map((b, i) => (
        <li key={i} className="flex gap-3 text-[15.5px] leading-relaxed text-muted">
          <span className="mt-[0.7em] h-[5px] w-[5px] shrink-0 bg-[var(--faint)]" aria-hidden />
          <span><Rich text={b} /></span>
        </li>
      ))}
    </ul>
  );
}

function Entry({ e }: { e: CvEntry }) {
  return (
    <article className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <h3 className="inline-flex flex-wrap items-baseline gap-x-2 text-[17px] font-semibold tracking-[-0.015em]">
          <span className="inline-flex items-center gap-2"><ClientLogo name={e.org} size={15} />{e.org}</span>
          <span className="serif text-[16px] font-normal italic text-muted">{e.role}</span>
        </h3>
        {e.dates && <span className="eyebrow text-faint">{e.dates}</span>}
      </div>
      <Bullets items={e.bullets} />
    </article>
  );
}

// /cv: the full CV as a page. Content lives in src/content/cv.ts (editable in /admin → CV).
export default async function CvPage() {
  const { cv } = await getContent();
  return (
    <Shell>
      <div className="wrap pb-[var(--s-section)] pt-[var(--s-section)]">
        <div className="mx-auto max-w-[760px]">
          <header className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="serif text-[clamp(36px,5vw,56px)] leading-[1.02] tracking-[-0.035em]">{cv.name}</h1>
              <p className="serif mt-1 text-[clamp(18px,2vw,22px)] italic text-muted">{cv.title}</p>
              <p className="eyebrow mt-4 flex flex-wrap gap-x-4 gap-y-1 normal-case tracking-normal">
                {cv.email && <a href={`mailto:${cv.email}`} className="tlink">{cv.email}</a>}
                {cv.phone && <a href={`tel:${cv.phone.replace(/[^+\d]/g, "")}`} className="tlink">{cv.phone}</a>}
              </p>
            </div>
            <PrintButton label="Save as PDF" />
          </header>

          <Section label="Summary">
            <p className="text-[17px] leading-[1.7] text-muted"><Rich text={cv.summary} /></p>
          </Section>

          <Section label="Experience">
            <div className="grid gap-10">{cv.experience.map((e) => <Entry key={e.org + e.role} e={e} />)}</div>
          </Section>

          <Section label="Highlights">
            <div className="grid gap-10">{cv.highlights.map((e) => <Entry key={e.org + e.role} e={e} />)}</div>
          </Section>

          <Section label="Skills">
            <dl className="grid gap-3">
              {cv.skills.map((s) => (
                <div key={s.label} className="grid gap-1 sm:grid-cols-[150px_minmax(0,1fr)] sm:gap-6">
                  <dt className="text-[15px] font-semibold">{s.label}</dt>
                  <dd className="text-[15.5px] leading-relaxed text-muted">{s.items}</dd>
                </div>
              ))}
            </dl>
          </Section>

          <Section label="Education">
            {cv.education.map((ed) => (
              <article key={ed.school} className="break-inside-avoid">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="text-[17px] font-semibold tracking-[-0.015em]">{ed.school}</h3>
                  <span className="eyebrow text-faint">{ed.place}</span>
                </div>
                <div className="mt-1 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <p className="serif text-[16px] italic text-muted">{ed.degree}</p>
                  <span className="eyebrow text-faint">{ed.dates}</span>
                </div>
                <Bullets items={ed.bullets} />
              </article>
            ))}
          </Section>

          <Section label="Courses & certifications">
            <ul className="grid gap-x-10 gap-y-4 sm:grid-cols-2">
              {cv.courses.map((c) => (
                <li key={c.name}>
                  <div className="text-[15.5px] font-semibold">{c.name}</div>
                  <div className="text-[14px] text-muted">{c.by}</div>
                </li>
              ))}
            </ul>
          </Section>
        </div>
      </div>
    </Shell>
  );
}
