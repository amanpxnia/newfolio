"use client";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import VisitorCount from "@/components/VisitorCount";
import { useContent } from "@/components/ContentProvider";
import { Icon, SOCIAL_ICON } from "@/components/ui/icons";

const ORDER = ["x", "linkedin", "telegram"] as const;

/**
 * Tall, quiet footer: a serif closing line, dark social tags, and the name
 * set huge along the bottom edge. Letters rise in once when it scrolls into view.
 */
export default function Footer() {
  const { profile, copy } = useContent();
  const t = copy.footer;
  const name = profile.profile.name;
  const email = profile.profile.email;
  const links = ORDER.map((id) => profile.socials.find((s) => s.id === id)).filter((s): s is NonNullable<typeof s> => !!s?.url);

  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { threshold: 0, rootMargin: "0px 0px -10% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <footer className="relative isolate mt-10 overflow-hidden border-t border-rule" aria-labelledby="footer-title">
      <div className="wrap grid gap-8 pt-20 md:grid-cols-[1fr_auto] md:items-start md:pt-28">
        <h2 id="footer-title" className="serif max-w-[18ch] text-[clamp(30px,3.8vw,46px)] leading-[1.06] tracking-[-0.035em]">
          {t.title} <span className="italic text-accent">{t.titleAccent}</span>
        </h2>
        <ul className="tags flex flex-wrap items-center gap-[9px] md:justify-end md:pt-2" aria-label="Social links">
          {links.map((s) => {
            const icon = SOCIAL_ICON[s.id];
            return (
              <li key={s.id}>
                <a href={s.url} target="_blank" rel="noreferrer" className="tag tag-dark">
                  {icon && <Icon name={icon} size={11} />}
                  {s.label}
                </a>
              </li>
            );
          })}
          {email && (
            <li>
              <a href={`mailto:${email}`} className="tag tag-dark"><Icon name="mail" size={11} />{t.email}</a>
            </li>
          )}
          <li>
            <Link href="/contact" className="tag" style={{ ["--tag-bg" as string]: "var(--t5)" }}>{copy.nav.contact} <Icon name="arrow-right" size={11} /></Link>
          </li>
        </ul>
      </div>

      <div className="wrap mt-16 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 font-[family-name:var(--font-space-mono)] text-[12px] uppercase tracking-[0.01em] text-muted md:mt-24">
        <span>© {new Date().getFullYear()} {name}</span>
        <VisitorCount />
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="uppercase transition-colors hover:text-ink">
          {t.backToTop} <Icon name="arrow-up" size={10} className="ml-1" />
        </button>
      </div>

      {/* Giant wordmark, cropped by the bottom edge */}
      <div ref={ref} aria-hidden className="pointer-events-none mt-6 select-none overflow-hidden md:mt-8">
        <div className="serif flex justify-center whitespace-nowrap text-[clamp(64px,17.5vw,300px)] leading-[0.78] tracking-[-0.06em] text-[color-mix(in_srgb,var(--ink)_13%,var(--paper))]" style={{ marginBottom: "-0.08em" }}>
          {name.split("").map((ch, i) => (
            <span
              key={i}
              className="inline-block transition-[transform,opacity] duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] motion-reduce:transition-none"
              style={{
                transform: inView ? "none" : "translateY(60%)",
                opacity: inView ? 1 : 0,
                transitionDelay: `${i * 45}ms`,
                fontStyle: i >= name.indexOf(" ") ? "italic" : "normal",
              }}
            >
              {ch === " " ? " " : ch}
            </span>
          ))}
        </div>
      </div>
    </footer>
  );
}
