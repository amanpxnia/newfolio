"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import Lenis from "lenis";
import "lenis/dist/lenis.css";

/**
 * Site-wide smooth scrolling (Lenis). Native scroll stays underneath, so anchors,
 * the sticky header, keyboard and screen readers keep working.
 * Off for: reduced-motion users, touch devices (native momentum is better) and /admin.
 */
declare global {
  interface Window { siteLenis?: Lenis }
}

/** Smooth-scroll to the top through Lenis when it's running, natively otherwise. */
export function scrollToTop() {
  if (window.siteLenis) window.siteLenis.scrollTo(0);
  else window.scrollTo({ top: 0, behavior: "smooth" });
}

export default function SmoothScroll() {
  const pathname = usePathname();
  const admin = pathname === "/admin" || pathname.startsWith("/admin/");

  useEffect(() => {
    if (admin) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ duration: 1.1, easing: (t) => 1 - Math.pow(1 - t, 4), anchors: true });
    window.siteLenis = lenis;
    let raf = requestAnimationFrame(function loop(time) {
      lenis.raf(time);
      raf = requestAnimationFrame(loop);
    });
    return () => {
      cancelAnimationFrame(raf);
      lenis.destroy();
      if (window.siteLenis === lenis) window.siteLenis = undefined;
    };
  }, [admin]);

  // New page: start at the top instantly (Lenis keeps its own position otherwise).
  useEffect(() => {
    if (!window.location.hash) window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}
