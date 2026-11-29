import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import { Reveal } from "@/components/Motion";
import { Spotlight } from "@/components/Polish";
import { getContent } from "@/lib/content";
import NumberCube from "@/components/NumberCube";

// Landing page: hero, how I operate, then the footer.
// Removed 29 Nov 2026: results, selected work, the lesson, markets, framework,
// ways to work and writing. Their content is still in src/content and /admin.

export default async function Home() {
  const content = await getContent();
  const t = content.copy.home;
  const { pillars, testimonials } = content.home;
  return (
    <>
      <Spotlight />
      <Nav />
      <main>
        <Hero />

        {/* How I operate — compact, with 3D number cubes */}
        <section id="operate" className="scroll-mt-10 pt-[var(--s-section)]">
          <div className="wrap">
            <p className="eyebrow">{t.operateEyebrow}</p>
            <h2 className="serif mt-[var(--s-label)] text-[clamp(24px,2.8vw,32px)] leading-[1.08] tracking-[-0.03em]">{t.operateTitle}</h2>
            <div className="mt-[var(--s-inner)] grid gap-[var(--s-inner)] sm:grid-cols-3">
              {pillars.map((p, i) => (
                <Reveal key={p.title} delay={i * 80}>
                  <div className="group">
                    <NumberCube n={i + 1} />
                    <h3 className="mt-4 text-[15px] font-semibold leading-snug tracking-[-0.015em]">{p.title}</h3>
                    <p className="mt-1.5 max-w-[42ch] text-[13.5px] leading-relaxed text-muted">{p.body}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials — hidden until real quotes exist */}
        {testimonials.length > 0 && (
          <section className="section">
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
