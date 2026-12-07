import type { NextConfig } from "next";

// Channel doors (PRD §12b): short links put in each social bio.
const doors: [string, string][] = [
  ["/in", "linkedin"],
  ["/x", "x"],
];

const nextConfig: NextConfig = {
  async redirects() {
    // Industries and Framework pages were removed (24 Nov 2026). Their home sections went too (29 Nov 2026),
    // so markets go to About (which lists them) and the framework goes home.
    const merged = [
      { source: "/industries", destination: "/about", permanent: true },
      { source: "/industries/:slug*", destination: "/about", permanent: true },
      { source: "/framework", destination: "/", permanent: true },
      // /work (3 Dec 2026) and /cv (8 Dec 2026) are pages again. Old CV files (/cv/*.pdf) stay.
      // Career timeline removed (28 Nov 2026).
      { source: "/experience", destination: "/about", permanent: false },
    ];
    // Old Web3 / FinTech CV links point at the merged Web3, DeFi & FinTech CVs.
    const cvs = ["web3-defi", "fintech"].map((m) => ({ source: `/cv/${m}-:rest`, destination: "/cv/web3-fintech-:rest", permanent: true }));
    return [...merged, ...cvs, ...doors.map(([source, ch]) => ({
      source,
      destination: `/?utm_source=${ch}&utm_medium=social&utm_campaign=bio`,
      permanent: false,
    }))];
  },
};

export default nextConfig;
