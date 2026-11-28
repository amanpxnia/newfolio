import Link from "next/link";
import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { CountUp, Reveal } from "@/components/Motion";
import { ScrollProgress, SectionDots, Spotlight } from "@/components/Polish";
import type { Score } from "@/content/site";
import { getContent } from "@/lib/content";
import { ShinyButton } from "@/components/ui/shiny-button";
import EvidenceTag from "@/components/EvidenceTag";
import { Icon } from "@/components/ui/icons";

const SECTIONS = [
  { id: "results", label: "Results" },
  { id: "work", label: "Work" },
  { id: "lesson", label: "The lesson" },
  { id: "operate", label: "How I operate" },
  { id: "markets", label: "Markets" },
  { id: "framework", label: "Framework" },
  { id: "services", label: "Work together" },
  { id: "experience", label: "Experience" },
  { id: "writing", label: "Writing" },
];

function SecHead({ eyebrow, title, sub }: { eyebrow: string; title: React.ReactNode; sub?: string }) {
  return (
    <div className="sec-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2">{title}</h2>
      {sub && <p className="lede mt-5">{sub}</p>}
    </div>
  );
}

// Work tile backgrounds: paper-tinted tag colours plus one inked tile. All theme-aware.
const TILE_TONES = [
  { bg: "color-mix(in srgb, var(--t4) 28%, var(--paper))", fg: "var(--ink)" },
  { bg: "var(--ink)", fg: "var(--paper)" },
  { bg: "color-mix(in srgb, var(--t1) 40%, var(--paper))", fg: "var(--ink)" },
  { bg: "color-mix(in srgb, var(--t2) 38%, var(--paper))", fg: "var(--ink)" },
  { bg: "color-mix(in srgb, var(--t3) 40%, var(--paper))", fg: "var(--ink)" },
  { bg: "var(--accent)", fg: "var(--accent-ink)" },
];

function Metric({ s }: { s: Score }) {
  return (
    <div>
      <span className="num text-[17px]">{s.value}</span>{" "}
      <span className="text-[13.5px] leading-snug text-muted">{s.label}</span>
      <EvidenceTag e={s.evidence} />
    </div>
  );
}

export default async function Home() {
  const content = await getContent();
  const t = content.copy.home;
  const { results, categories, featured: cases, pillars, framework, services, testimonials } = content.home;
  const { industries, operatingAcross } = content.markets;
  const posts = content.blog;
  const roles = content.timeline.flatMap((e) => e.roles).filter((r) => r.dates).slice(0, 7);
  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <SectionDots sections={SECTIONS} />
      <Nav />
      <main>
        <Hero />

        {/* Results: progress recorded in three categories */}
        <section id="results" className="wrap scroll-mt-24" aria-label="Results">
          <div className="grid gap-4 border-t border-rule pt-12 md:grid-cols-2">
            {categories.map((cat, ci) => (
              <Reveal key={cat.id} delay={ci * 80} className={cat.id === "capital" ? "md:col-span-2" : ""}>
                <div id={cat.id} className={`card h-full scroll-mt-28 ${cat.id === "capital" ? "p-7 md:p-10" : "p-7 md:p-8"}`}>
                  {/* Card header: category title is the largest element on the card */}
                  <div className="flex items-start justify-between gap-4 border-b border-rule pb-6">
                    <div>
                      <h2 className="serif text-[clamp(28px,3.2vw,38px)] leading-[1.02] tracking-[-0.035em]">{cat.label}</h2>
                      <p className="mt-2 text-[13.5px] text-muted">{cat.metrics}</p>
                    </div>
                    <span className="tag pointer-events-none !h-[22px] !text-[12px]" style={{ ["--tag-bg" as string]: `var(--t${ci + 1})` }}>0{ci + 1}</span>
                  </div>
                  <ul
                    className={
                      cat.id === "capital"
                        ? "mt-7 grid gap-y-7 sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-[var(--rule)]"
                        : "mt-2 divide-y divide-[var(--rule)]"
                    }
                  >
                    {results[cat.id].map((r) => (
                      <li key={r.label} className={cat.id === "capital" ? "lg:px-6 lg:first:pl-0 lg:last:pr-0" : "py-5 last:pb-0"}>
                        <Link href={r.href} className="group block">
                          <div className="num whitespace-nowrap text-[24px] md:text-[26px]"><CountUp value={r.value} /></div>
                          <div className="mt-2 text-[13.5px] leading-snug text-muted transition-colors group-hover:text-ink">{r.label}</div>
                          <EvidenceTag e={r.evidence} />
                          {r.note && <p className="mt-1.5 text-[12.5px] leading-snug text-faint">{r.note}</p>}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </section>


        {/* Selected work */}
        <section id="work" className="section scroll-mt-10">
          <div className="wrap">
            <SecHead eyebrow={t.workEyebrow} title={t.workTitle} />
            <div className="grid gap-x-5 gap-y-12 md:grid-cols-2">
              {cases.map((c, i) => {
                const metrics = [...c.scorecard.users, ...c.scorecard.mindshare, ...c.scorecard.capital].slice(0, 2);
                const tone = TILE_TONES[i % TILE_TONES.length];
                return (
                  <Reveal key={c.id} delay={(i % 2) * 90}>
                    <Link href={`/work/${c.slug}`} className="group block">
                      <div className="spot relative grid aspect-[4/3] place-items-center overflow-hidden rounded-[3px]" style={{ background: tone.bg, color: tone.fg }}>
                        <span className="serif px-6 text-center text-[clamp(30px,4.4vw,60px)] leading-[0.95] tracking-[-0.045em] transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05]">
                          {c.company}
                        </span>
                        <span className="absolute bottom-4 right-4 grid h-9 w-9 translate-y-1 place-items-center rounded-[2px] bg-[var(--paper)] text-ink opacity-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:opacity-100" aria-hidden><Icon name="arrow-up-right" /></span>
                      </div>
                      <div className="mt-4 flex items-baseline justify-between gap-4">
                        <h3 className="serif text-[21px] font-medium leading-[1.15] tracking-[-0.02em]">{c.title}</h3>
                        {c.tags[0] && <span className="eyebrow shrink-0 text-faint">{c.tags[0]}</span>}
                      </div>
                      {metrics.length > 0 && (
                        <div className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
                          {metrics.map((s) => <Metric key={s.label} s={s} />)}
                        </div>
                      )}
                    </Link>
                  </Reveal>
                );
              })}
            </div>
            <Link href="/work" className="tlink mt-10 inline-block text-[15px]">{t.allCaseStudies} <Icon name="arrow-right" /></Link>
          </div>
        </section>

        {/* Signature story */}
        <section id="lesson" className="wrap scroll-mt-24 pb-24 md:pb-36" aria-label="Signature story">
          <div className="card p-8 md:p-16" style={{ background: "var(--accent-soft)", borderColor: "transparent" }}>
            <span className="eyebrow">{t.lessonEyebrow}</span>
            <p className="serif mt-6 text-[clamp(44px,7.4vw,92px)] leading-[0.98] tracking-[-0.045em]">
              {t.lessonLine1}<br /><span className="accent italic">{t.lessonLine2}</span>
            </p>
            <p className="mt-8 max-w-[54ch] text-[17px] text-muted">
              {t.lessonBody}
            </p>
            {posts[0] && <div className="mt-8"><ShinyButton href={`/blog/${posts[0].slug}`} size="md">{t.lessonCta} <Icon name="arrow-right" /></ShinyButton></div>}
          </div>
        </section>

        {/* How I operate */}
        <section id="operate" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap">
            <SecHead eyebrow={t.operateEyebrow} title={t.operateTitle} />
            <div className="grid gap-12 md:grid-cols-3 md:gap-10">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="num mb-5 text-[13px] text-faint">0{i + 1}</div>
                  <h3 className="h3">{p.title}</h3>
                  <p className="mt-3 text-[15px] text-muted">{p.body}</p>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Five markets */}
        <section id="markets" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap">
            <SecHead eyebrow={t.marketsEyebrow} title={t.marketsTitle} sub={t.marketsSub} />
            <div className="mb-8 flex flex-wrap items-center gap-2">
              <span className="eyebrow mr-1">{t.operatingAcross}</span>
              {operatingAcross.map((o) => <span key={o} className="pill" style={{ color: "var(--ink)" }}>{o}</span>)}
            </div>
            <div>
              {industries.map((m) => (
                <div key={m.slug} className="row md:grid-cols-[48px_minmax(0,1fr)_auto] md:items-center md:gap-6" style={{ padding: "26px 0" }}>
                  <span className="num text-[13px] text-faint">{m.n}</span>
                  <span>
                    <span className="block text-[18px] font-semibold leading-snug tracking-[-0.02em]">{m.name}</span>
                    <span className="mt-1 block text-[14.5px] text-muted">{m.line}</span>
                  </span>
                  <span className="hidden text-[13px] text-faint md:block">{m.depth}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Framework */}
        <section id="framework" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap">
            <SecHead eyebrow={t.frameworkEyebrow} title={t.frameworkTitle} />
            <ol className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {framework.map((f) => (
                <li key={f.n}>
                  <div className="num text-[13px] text-faint">{f.n}</div>
                  <h3 className="h3 mt-3">{f.name}</h3>
                  <p className="mt-2 text-[15px] text-muted">{f.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Ways to work */}
        <section id="services" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap">
            <SecHead eyebrow={t.servicesEyebrow} title={t.servicesTitle} />
            <div className="grid gap-4 sm:grid-cols-2">
              {services.map((s) => (
                <Link key={s.id} href={s.href} className="card spot flex flex-col p-7">
                  <div className="flex items-center justify-between">
                    <h3 className="h3">{s.name}</h3>
                  </div>
                  <p className="mt-3 flex-1 text-[15px] text-muted">{s.who}</p>
                  <span className="mt-6 text-[14.5px] font-medium accent">{s.cta} <Icon name="arrow-right" /></span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials — hidden until real quotes exist */}
        {testimonials.length > 0 && (
          <section className="section border-t border-rule">
            <div className="wrap grid gap-12 md:grid-cols-2">
              {testimonials.map((t) => (
                <figure key={t.name}>
                  <blockquote className="text-[24px] font-medium leading-[1.35] tracking-[-0.02em]">“{t.quote}”</blockquote>
                  <figcaption className="eyebrow mt-5">{t.name} · {t.role}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* Experience: compact list, latest first */}
        <section id="experience" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap grid gap-10 md:grid-cols-[minmax(0,1fr)_minmax(0,1.6fr)] md:gap-16">
            <div>
              <SecHead eyebrow={t.experienceEyebrow} title={t.experienceTitle} />
              <Link href="/experience" className="tlink -mt-6 inline-block text-[15px]">{t.fullTimeline} <Icon name="arrow-right" /></Link>
            </div>
            <ul>
              {roles.map((r) => (
                <li key={r.company + r.role} className="row grid-cols-[minmax(0,1fr)_auto] items-baseline gap-x-6" style={{ padding: "18px 0" }}>
                  <span>
                    <span className="row-title text-[17px] font-medium tracking-[-0.015em]">{r.company}</span>
                    <span className="mt-0.5 block text-[14px] text-muted">{r.role}</span>
                  </span>
                  <span className="eyebrow text-faint">{r.dates ?? r.type}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Writing */}
        <section id="writing" className="section scroll-mt-10 border-t border-rule">
          <div className="wrap">
            <SecHead eyebrow={t.writingEyebrow} title={t.writingTitle} />
            <div>
              {posts.map((p) => (
                <Link key={p.slug} href={`/blog/${p.slug}`} className="row md:grid-cols-[200px_1fr_auto] md:items-center md:gap-8">
                  <span className="text-[13px] text-faint">{p.category}</span>
                  <span className="row-title text-[17px] font-medium tracking-[-0.015em] transition-colors">{p.title}</span>
                  <span className="text-[13px] text-faint">{p.mins} {t.minRead}</span>
                </Link>
              ))}
            </div>
          </div>
        </section>


      </main>
      <Footer />
    </>
  );
}
