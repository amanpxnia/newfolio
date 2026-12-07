// Companies by year, shown on the home page (newest first, starting from 2018).
// Source: context/07-jobs-by-category.md and 02-experience-database.md. Never guess:
// - year: the year the work started. year 0 = hidden until the year is confirmed.
// - until: last year, for multi-year work (optional).
// - url: official site. Empty = shown without a link. Only add links you've checked.
// - logo: favicon in /public/logos (64px PNG). Empty = initials square.
// - logoDark: optional version for dark mode (for logos that are black or vanish on dark).

export type JourneyItem = { name: string; year: number; until?: number; url: string; logo?: string; logoDark?: string };

export const journey: JourneyItem[] = [
  { name: "Triplespeed.ai", year: 2026, url: "https://www.triplespeed.com", logo: "/logos/triplespeed.png", logoDark: "/logos/triplespeed-dark.png" },
  { name: "DIAMANTE", year: 2025, until: 2026, url: "https://diamante.io", logo: "/logos/diamante.png", logoDark: "/logos/diamante-dark.png" },
  { name: "Synthetix", year: 2024, url: "https://synthetix.io", logo: "/logos/synthetix.png" },
  { name: "Jambo", year: 2024, url: "https://www.jambo.technology", logo: "/logos/jambo.png" },
  { name: "Basebet", year: 2024, url: "https://basebet.io", logo: "/logos/basebet.png" },
  { name: "Rally", year: 2024, url: "https://rally.xyz", logo: "/logos/rally.png" },
  { name: "Bedrock", year: 2023, url: "https://www.bedrock.technology", logo: "/logos/bedrock.png" },
  { name: "Algebra.Finance", year: 2021, url: "https://algebra.finance", logo: "/logos/algebra.png" },
  { name: "Etherland", year: 2023, url: "https://etherland.tech", logo: "/logos/etherland.png" },
  { name: "Karamendos NFT", year: 2023, url: "" },
  { name: "Round Table Ventures", year: 2022, until: 2026, url: "" },
  { name: "Seedify", year: 2022, until: 2025, url: "" }, // seedify.fund redirected to an unrelated site (29 Nov 2026)
  { name: "Vega Protocol", year: 2022, url: "" }, // vega.xyz not responding
  { name: "Rain.fi", year: 2022, url: "" }, // shut down
  { name: "IBC Group", year: 2021, until: 2022, url: "https://www.ibcgroup.io", logo: "/logos/ibc-group.png" },
  { name: "AeroLeads", year: 2021, url: "https://aeroleads.com", logo: "/logos/aeroleads.png" },
  { name: "CS:GO communities", year: 2018, until: 2020, url: "", logo: "/logos/csgo.png" },

  // PLACEHOLDER years (picked at random on 29 Nov 2026 at Aman's request). Correct them in /admin → Hero → Journey.
  { name: "UniMarkets", year: 2025, url: "https://unimarkets.io", logo: "/logos/unimarkets.png" },
  { name: "CardOutpost", year: 2026, url: "https://www.cardoutpost.com", logo: "/logos/cardoutpost.png" },
  { name: "MoneyPilot", year: 2026, url: "https://www.moneypilot.com", logo: "/logos/moneypilot.png" },
  { name: "CheaterScanner", year: 2026, url: "https://www.cheaterscanner.com", logo: "/logos/cheaterscanner.png" },
  { name: "Fere AI", year: 2024, url: "https://www.fereai.xyz", logo: "/logos/fere-ai.png" },
  { name: "Tectum", year: 2023, url: "https://tectum.io", logo: "/logos/tectum.png" },
  { name: "Famous Fox Federation", year: 2019, url: "https://famousfoxes.com", logo: "/logos/famous-fox-federation.png" },
  { name: "Solsniper", year: 2020, url: "" },
];
