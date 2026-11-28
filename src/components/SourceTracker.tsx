"use client";
import { useEffect } from "react";

const SOURCES = ["linkedin", "x", "discord", "youtube", "instagram"];

/** Remembers the first traffic source of the session (from ?utm_source) on any page. */
export default function SourceTracker() {
  useEffect(() => {
    try {
      const p = new URLSearchParams(window.location.search);
      const src = p.get("utm_source");
      if (src && SOURCES.includes(src) && !sessionStorage.getItem("src")) {
        sessionStorage.setItem("src", src);
        sessionStorage.setItem("src_campaign", p.get("utm_campaign") ?? "");
        sessionStorage.setItem("src_landing", window.location.pathname);
      }
    } catch {}
  }, []);
  return null;
}
