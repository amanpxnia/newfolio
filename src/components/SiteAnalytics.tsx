"use client";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";

const isAdmin = (url: string) => {
  const path = new URL(url).pathname;
  return path === "/admin" || path.startsWith("/admin/");
};

/**
 * Vercel Web Analytics (page views) and Speed Insights (Core Web Vitals). Cookie-free; they only
 * send data on Vercel deployments once enabled for the project. Admin pages are left out of both.
 */
export default function SiteAnalytics() {
  return (
    <>
      <Analytics beforeSend={(event) => (isAdmin(event.url) ? null : event)} />
      <SpeedInsights beforeSend={(event) => (isAdmin(event.url) ? null : event)} />
    </>
  );
}
