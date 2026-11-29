// Companies by year, shown on the home page (newest first, starting from 2018).
// Source: context/07-jobs-by-category.md and 02-experience-database.md. Never guess:
// - year: the year the work started. year 0 = hidden until the year is confirmed.
// - until: last year, for multi-year work (optional).
// - url: official site. Empty = shown without a link. Only add links you've checked.

export type JourneyItem = { name: string; year: number; until?: number; url: string };

export const journey: JourneyItem[] = [
  { name: "Triplespeed.ai", year: 2026, url: "https://www.triplespeed.com" },
  { name: "DIAMANTE", year: 2025, until: 2026, url: "https://diamante.io" },
  { name: "Synthetix", year: 2024, url: "https://synthetix.io" },
  { name: "Rally", year: 2024, url: "" },
  { name: "Bedrock", year: 2023, url: "" },
  { name: "Algebra.Finance", year: 2023, url: "https://algebra.finance" },
  { name: "Etherland", year: 2023, url: "" },
  { name: "Karamendos NFT", year: 2023, url: "" },
  { name: "Round Table Ventures", year: 2022, until: 2026, url: "" },
  { name: "Seedify", year: 2022, until: 2025, url: "" }, // seedify.fund redirected to an unrelated site (29 Nov 2026)
  { name: "Vega Protocol", year: 2022, url: "" }, // vega.xyz not responding
  { name: "Rain.fi", year: 2022, url: "" }, // shut down
  { name: "IBC Group", year: 2021, until: 2022, url: "https://www.ibcgroup.io" },
  { name: "AeroLeads", year: 2021, url: "https://aeroleads.com" },
  { name: "CS:GO communities", year: 2018, until: 2020, url: "" },

  // PLACEHOLDER years (picked at random on 29 Nov 2026 at Aman's request). Correct them in /admin → Hero → Journey.
  { name: "UniMarkets", year: 2025, url: "https://unimarkets.io" },
  { name: "CardOutpost", year: 2025, url: "https://www.cardoutpost.com" },
  { name: "MoneyPilot", year: 2024, url: "" },
  { name: "CheaterScanner", year: 2026, url: "https://www.cheaterscanner.com" },
  { name: "Fere AI", year: 2024, url: "https://www.fereai.xyz" },
  { name: "Tectum", year: 2023, url: "https://tectum.io" },
  { name: "Famous Fox Federation", year: 2019, url: "https://famousfoxes.com" },
  { name: "Solsniper", year: 2020, url: "" },
];
