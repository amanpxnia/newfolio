import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Motion";
import { ScrollProgress, Spotlight } from "@/components/Polish";
import { getContent } from "@/lib/content";

// Landing page: hero, how I operate, then the footer.
// Removed 29 Nov 2026: results, selected work, the lesson, markets, framework,
// ways to work and writing. Their content is still in src/content and /admin.

function SecHead({ eyebrow, title }: { eyebrow: string; title: React.ReactNode }) {
  return (
    <div className="sec-head">
      <span className="eyebrow">{eyebrow}</span>
      <h2 className="h2">{title}</h2>
    </div>
  );
}

export default async function Home() {
  const content = await getContent();
  const t = content.copy.home;
  const { pillars, testimonials } = content.home;
  return (
    <>
      <ScrollProgress />
      <Spotlight />
      <Nav />
      <main>
        <Hero />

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

        {/* Testimonials — hidden until real quotes exist */}
        {testimonials.length > 0 && (
          <section className="section border-t border-rule">
            <div className="wrap grid gap-12 md:grid-cols-2">
              {testimonials.map((q) => (
                <figure key={q.name}>
                  <blockquote className="serif text-[clamp(24px,2.6vw,30px)] leading-[1.25] tracking-[-0.02em]">“{q.quote}”</blockquote>
                  <figcaption className="eyebrow mt-5">{q.name} · {q.role}</figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}
      </main>
      <Footer />
    </>
  );
}
