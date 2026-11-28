import type { NextConfig } from "next";

// Channel doors (PRD §12b): short links put in each social bio.
const doors: [string, string][] = [
  ["/in", "linkedin"],
  ["/x", "x"],
  ["/d", "discord"],
  ["/yt", "youtube"],
  ["/ig", "instagram"],
];

const nextConfig: NextConfig = {
  async redirects() {
    // Industries and Framework pages were removed (24 Nov 2026): send old links to the matching home sections.
    const merged = [
      { source: "/industries", destination: "/#markets", permanent: true },
      { source: "/industries/:slug*", destination: "/#markets", permanent: true },
      { source: "/framework", destination: "/#framework", permanent: true },
    ];
    // Old Web3 / FinTech CV links point at the merged Web3, DeFi & FinTech CVs.
    const cvs = ["web3-defi", "fintech"].map((m) => ({ source: `/cv/${m}-:rest`, destination: "/cv/web3-fintech-:rest", permanent: true }));
    return [...merged, ...cvs, ...doors.map(([source, ch]) => ({
      source,
      // Instagram bio goes to the link-in-bio page; the rest land on the home page.
      destination: `${ch === "instagram" ? "/links" : "/"}?utm_source=${ch}&utm_medium=social&utm_campaign=bio`,
      permanent: false,
    }))];
  },
};

export default nextConfig;
