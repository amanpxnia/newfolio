"use client";
import { useEffect, useState } from "react";

/**
 * Counts this read (once per browser session per post) and shows the total.
 * `initial` is the server-rendered total; `base` is the post's starting count.
 */
export default function ReadCount({ slug, initial, base }: { slug: string; initial: number; base: number }) {
  const [total, setTotal] = useState(initial);
  useEffect(() => {
    const k = `read:${slug}`;
    let seen = false;
    try { seen = !!sessionStorage.getItem(k); if (!seen) sessionStorage.setItem(k, "1"); } catch {}
    if (seen) return;
    fetch(`/api/views/${slug}`, { method: "POST" })
      .then((r) => r.json())
      .then((d: { count: number | null }) => { if (typeof d.count === "number") setTotal(base + d.count); })
      .catch(() => {});
  }, [slug, base]);
  return <>{total.toLocaleString("en-GB")} {total === 1 ? "read" : "reads"}</>;
}
