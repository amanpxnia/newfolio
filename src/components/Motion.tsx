"use client";
import { useEffect, useRef, useState } from "react";

/** Fades children in once when scrolled into view. */
export function Reveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { rootMargin: "0px 0px -8% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return (
    <div ref={ref} className={`reveal ${inView ? "in" : ""} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  );
}

/** Counts the numeric part of a value like "45K+" or "1.2M+" up once in view. */
export function CountUp({ value }: { value: string }) {
  const m = value.match(/^([^\d]*)([\d.]+)(.*)$/);
  const ref = useRef<HTMLSpanElement>(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (!m || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const [, pre, numStr, post] = m;
    const target = parseFloat(numStr);
    const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0;
    const el = ref.current;
    if (!el) return;
    setShown(`${pre}${(0).toFixed(decimals)}${post}`);
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      // Time-based setTimeout loop: always reaches the final value, even when the tab is throttled.
      const t0 = Date.now();
      const tick = () => {
        const p = Math.min(1, (Date.now() - t0) / 1100);
        const eased = 1 - Math.pow(1 - p, 3);
        setShown(p >= 1 ? value : `${pre}${(target * eased).toFixed(decimals)}${post}`);
        if (p < 1) setTimeout(tick, 16);
      };
      tick();
    });
    io.observe(el);
    return () => io.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}
