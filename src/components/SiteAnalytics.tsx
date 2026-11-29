"use client";
import { Analytics } from "@vercel/analytics/next";

/**
 * Vercel Web Analytics (page views). Cookie-free; only sends data on Vercel deployments
 * once Analytics is enabled for the project. Admin pages are left out of the stats.
 */
export default function SiteAnalytics() {
  return (
    <Analytics
      beforeSend={(event) => {
        const path = new URL(event.url).pathname;
        return path === "/admin" || path.startsWith("/admin/") ? null : event;
      }}
    />
  );
}
