"use client";
import { useEffect, useRef } from "react";

const INTERACTIVE = "a, button, [role='button'], [role='menuitem'], summary, label, select, .tag";
const TEXT = "input, textarea, [contenteditable='true']";

/**
 * Custom arrow cursor (fine pointers only).
 * - Follows the pointer 1:1 (no lag, so it never feels slow).
 * - Over links and buttons it tilts and fills with the accent colour.
 * - On click it bursts five short rays.
 * - Over text fields it hides so the native I-beam shows.
 * Reduced motion: same cursor, no rays and no transitions.
 */
export default function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  const rays = useRef<SVGGElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(pointer: fine)");
    if (!fine.matches) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const el = ref.current;
    if (!el) return;
    const root = document.documentElement;
    root.dataset.cursor = "on";

    let x = -100, y = -100, raf = 0;
    const paint = () => { raf = 0; el.style.transform = `translate3d(${x}px, ${y}px, 0)`; };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX; y = e.clientY;
      const t = e.target as Element | null;
      el.dataset.hover = t?.closest?.(INTERACTIVE) ? "true" : "false";
      el.dataset.hidden = t?.closest?.(TEXT) ? "true" : "false";
      el.style.opacity = "1";
      if (!raf) raf = requestAnimationFrame(paint);
    };
    const leave = () => { el.style.opacity = "0"; };
    const down = () => {
      el.dataset.down = "true";
      if (still || !rays.current) return;
      const g = rays.current;
      g.classList.remove("burst");
      void g.getBoundingClientRect(); // restart the animation
      g.classList.add("burst");
    };
    const up = () => { el.dataset.down = "false"; };

    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", down);
    window.addEventListener("pointerup", up);
    document.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    return () => {
      delete root.dataset.cursor;
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", down);
      window.removeEventListener("pointerup", up);
      document.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
    };
  }, []);

  return (
    <div ref={ref} className="cursor" aria-hidden data-hover="false" style={{ opacity: 0 }}>
      <svg width="34" height="34" viewBox="0 0 34 34" fill="none" overflow="visible">
        <g ref={rays} className="cursor-rays" stroke="var(--accent)" strokeWidth="2.2" strokeLinecap="round">
          <path d="M6 -1 V-7" pathLength={1} />
          <path d="M-1 4 L-6 0" pathLength={1} />
          <path d="M-1 11 H-7" pathLength={1} />
          <path d="M13 0 L16 -5" pathLength={1} />
          <path d="M1 17 L-3 21" pathLength={1} />
        </g>
        <g className="cursor-arrow">
          <path
            d="M3.6 2.9c-.9-.4-1.8.5-1.4 1.4l9.3 23.2c.4 1 1.8 1 2.2 0l3.4-8.1c.3-.7.9-1.3 1.6-1.6l8.1-3.4c1-.4 1-1.8 0-2.2L3.6 2.9Z"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}
