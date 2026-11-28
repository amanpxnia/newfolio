// Career timeline. Source: context/07-jobs-by-category.md. Unknown dates are left empty (never guessed).

export type Role = { company: string; role: string; dates?: string; type: "Full-time" | "Founder" | "Fractional" | "Advisory" | "Community"; story?: string };
export type Era = { name: string; blurb: string; roles: Role[] };

export const eras: Era[] = [
  {
    name: "Current",
    blurb: "Revenue-focused growth across crypto, fintech and consumer tech.",
    roles: [
      { company: "Triplespeed.ai", role: "Social, community & growth", dates: "Apr 2026 – now", type: "Full-time", story: "triplespeed" },
      { company: "DIAMANTE", role: "Growth manager", dates: "Sep 2025 – Sep 2026", type: "Full-time", story: "diamante" },
      { company: "UniMarkets", role: "Growth & marketing head", type: "Full-time", story: "unimarkets" },
      { company: "CardOutpost", role: "Growth & marketing, crypto", type: "Full-time", story: "cardoutpost" },
      { company: "MoneyPilot", role: "Growth & content", type: "Fractional", story: "moneypilot" },
      { company: "CheaterScanner", role: "Growth", type: "Fractional", story: "cheaterscanner" },
    ],
  },
  {
    name: "Founder & fractional",
    blurb: "Founder of Round Table Ventures and fractional work across Web3.",
    roles: [
      { company: "Round Table Ventures", role: "Founder", dates: "May 2022 – Jan 2026", type: "Founder" },
      { company: "Tectum", role: "Growth · PayFi infrastructure", dates: "13 months", type: "Fractional", story: "tectum" },
      { company: "Famous Fox Federation", role: "Growth & community · Solana NFTs", dates: "13 months", type: "Fractional", story: "famous-fox-federation" },
      { company: "Solsniper", role: "Growth · NFT trading", dates: "8 months", type: "Fractional", story: "solsniper" },
      { company: "Seedify", role: "Launchpad partner", dates: "Jan 2022 – Sep 2025", type: "Advisory" },
      { company: "Synthetix", role: "DevRel, developer acquisition & ecosystem growth", dates: "12 months", type: "Fractional", story: "synthetix" },
      { company: "Rally", role: "Fractional CMO", dates: "2024", type: "Fractional" },
      { company: "Fere AI", role: "Marketing consultant", type: "Fractional" },
      { company: "Bedrock", role: "DeFi marketing", dates: "2023", type: "Fractional" },
      { company: "Algebra.Finance", role: "Marketing comms", dates: "2023", type: "Fractional" },
      { company: "Etherland", role: "Marketing comms", dates: "2023", type: "Fractional" },
      { company: "An Algorand-ecosystem project", role: "Marketing comms", dates: "2023", type: "Fractional" },
      { company: "Karamendos NFT", role: "Fractional CMO", dates: "Jan – May 2023", type: "Fractional" },
      { company: "Vega Protocol", role: "Marketing consultant", dates: "2022", type: "Fractional" },
      { company: "Rain.fi", role: "Growth marketing", dates: "2022", type: "Fractional" },
    ],
  },
  {
    name: "Growth & BD foundations",
    blurb: "Growth experiments and business development.",
    roles: [
      { company: "IBC Group", role: "BD intern → BD manager", dates: "Dec 2021 – Dec 2022", type: "Full-time" },
      { company: "AeroLeads", role: "Growth hacker", dates: "2021", type: "Full-time" },
    ],
  },
  {
    name: "Community foundations",
    blurb: "Large-scale gaming communities.",
    roles: [
      { company: "CS:GO communities", role: "Community builder & mod (volunteer)", dates: "2018 – 2020", type: "Community", story: "csgo-communities" },
    ],
  },
];
