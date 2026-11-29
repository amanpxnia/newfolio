"use client";
import { useEffect, useRef, useState } from "react";
import { Icon } from "@/components/ui/icons";
import { scrollToTop } from "@/components/SmoothScroll";

/** 2px cobalt bar that fills as the page scrolls. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const on = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (ref.current) ref.current.style.transform = `scaleX(${p})`;
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    window.addEventListener("resize", on);
    return () => { window.removeEventListener("scroll", on); window.removeEventListener("resize", on); };
  }, []);
  return <div ref={ref} className="progress" style={{ transform: "scaleX(0)" }} aria-hidden />;
}

/** Feeds cursor position into any `.spot` card as --mx / --my for the hover spotlight. */
export function Spotlight() {
  useEffect(() => {
    const on = (e: PointerEvent) => {
      const el = (e.target as HTMLElement)?.closest?.(".spot") as HTMLElement | null;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${e.clientX - r.left}px`);
      el.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", on, { passive: true });
    return () => document.removeEventListener("pointermove", on);
  }, []);
  return null;
}

/** Right-edge section dots (desktop) + back-to-top button. */
export function SectionDots({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);
  const [showTop, setShowTop] = useState(false);
  useEffect(() => {
    // Active = last section whose top has passed 45% of the viewport (robust to fast jumps).
    const onScroll = () => {
      setShowTop(window.scrollY > window.innerHeight && window.innerHeight + window.scrollY < document.documentElement.scrollHeight - 140);
      const line = window.innerHeight * 0.45;
      let current: string | null = null;
      for (const s of sections) {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top <= line) current = s.id;
      }
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4;
      setActive(atBottom ? sections[sections.length - 1].id : current);
    };
    // Also settle once scrolling stops (fast wheel/trackpad scrolls can end between events).
    let t: ReturnType<typeof setTimeout> | undefined;
    const onAny = () => { onScroll(); clearTimeout(t); t = setTimeout(onScroll, 140); };
    onScroll();
    window.addEventListener("scroll", onAny, { passive: true });
    window.addEventListener("scrollend", onScroll);
    window.addEventListener("resize", onScroll);
    return () => {
      clearTimeout(t);
      window.removeEventListener("scroll", onAny);
      window.removeEventListener("scrollend", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [sections]);

  return (
    <>
      <nav className="dots hidden xl:grid" aria-label="Sections">
        {sections.map((s) => (
          <a key={s.id} href={`#${s.id}`} aria-current={active === s.id ? "true" : undefined}>
            <span className="lbl">{s.label}</span>
            <span className="pip" aria-hidden />
          </a>
        ))}
      </nav>
      <button
        className="to-top hidden sm:grid"
        aria-label="Back to top"
        onClick={scrollToTop}
        style={{ opacity: showTop ? 1 : 0, pointerEvents: showTop ? "auto" : "none", transform: showTop ? "none" : "translateY(8px)" }}
      >
        <Icon name="arrow-up" size={11} />
      </button>
    </>
  );
}
