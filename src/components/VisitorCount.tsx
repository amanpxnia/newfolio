"use client";
import { useEffect, useState } from "react";
import { useContent } from "@/components/ContentProvider";

/** Counts each browser session once, then shows the running total. */
export default function VisitorCount() {
  const { copy } = useContent();
  const [n, setN] = useState<number | null>(null);
  useEffect(() => {
    let first = false;
    try {
      first = !sessionStorage.getItem("visited");
      if (first) sessionStorage.setItem("visited", "1");
    } catch {}
    fetch("/api/visits", { method: first ? "POST" : "GET", cache: "no-store" })
      .then((r) => r.json())
      .then((d: { count: number | null }) => { if (typeof d.count === "number" && d.count > 0) setN(d.count); })
      .catch(() => {});
  }, []);

  const digits = n === null ? "——————" : String(n).padStart(6, "0").replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return (
    <span className="inline-flex items-center gap-2" aria-live="polite">
      <span className="dot" aria-hidden />
      <span>{copy.footer.visitor}</span>
      <span className="num text-ink" style={{ letterSpacing: "0.02em" }} aria-label={n === null ? "Visitor count loading" : `Visitor number ${n}`}>
        №&nbsp;{digits}
      </span>
    </span>
  );
}
