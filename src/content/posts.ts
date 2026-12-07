// Blog posts. Facts only from context/ (documented). Short, fun voice.
// NOTE for Aman: these are first drafts written from your notes. Read them before you deploy.

/** An image hosted on the CDN (Vercel Blob) or, in local dev, under /uploads. w/h prevent layout shift. */
export type PostImage = { url: string; alt: string; w?: number; h?: number };
export type PostBlock =
  | { p: string }
  | { h: string }
  | { list: string[] }
  | { quote: string }
  | { img: string; alt: string; width?: number; height?: number; caption?: string };
export type Post = {
  slug: string;
  title: string;
  category: string;
  mins: number;
  summary: string;
  related?: string; // case study slug
  cover?: PostImage;
  draft?: boolean; // drafts are hidden from the public site
  date?: string; // publish date, YYYY-MM-DD
  baseViews?: number; // starting read count; real reads are added on top
  body: PostBlock[];
};

/** Posts visitors may see. */
export const published = (posts: Post[]) =>
  posts.filter((p) => !p.draft).sort((a, b) => (b.date ?? "").localeCompare(a.date ?? ""));

/** "1 Dec 2026" from "2026-12-01" (no timezone shifts). */
export function formatDate(iso?: string): string {
  const m = iso?.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return "";
  const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  return `${Number(m[3])} ${months[Number(m[2]) - 1]} ${m[1]}`;
}

export const allPosts: Post[] = [
  {
    slug: "buying-attention-vs-acquiring-customers",
    date: "2026-12-01",
    baseViews: 1284,
    title: "$45K Spent, $4K Deposited",
    category: "Growth economics",
    mins: 3,
    summary: "Why creator spend should be measured on deposits, not views.",
    related: "cardoutpost",
    body: [
      { p: "Here's a number I think about a lot: about $45K spent on creators and KOLs, about $4K in deposits back." },
      { p: "That was at CardOutpost, a Pokémon pack-opening platform going crypto. The campaign did exactly what it was paid to do. It got attention, a lot of it. It did not get customers." },
      { h: "What went wrong" },
      { p: "We were buying the wrong thing. Creators were picked on reach. But the business ran on deposits. Those are two very different numbers, and only one of them pays the bills." },
      { h: "What we changed" },
      { list: [
        "Pick creators on who actually drives deposits, not follower counts.",
        "Track ROI per campaign, not per month.",
        "Treat budget like an investor: back what returns, cut what doesn't.",
      ] },
      { h: "The bigger lesson" },
      { p: "Attention is easy to buy. Customers aren't. If a number can go up while the business stays flat, it's the wrong number to pay for." },
      { quote: "Pay creators for customers, not views." },
    ],
  },
  {
    slug: "45k-waitlist-organic-engine",
    date: "2026-11-17",
    baseViews: 932,
    title: "How We Built a 45K Waitlist With an Organic Engine",
    category: "FinTech",
    mins: 3,
    summary: "Building qualified demand before launch.",
    related: "unimarkets",
    body: [
      { p: "UniMarkets wanted to be one terminal for all the world's prediction markets. Before launch it needed something harder than a product: people who cared." },
      { h: "The problem" },
      { p: "Prediction-market attention was scattered across a bunch of platforms. Attention had to be earned." },
      { h: "The engine" },
      { list: [
        "One clear story: every prediction market, one terminal.",
        "X for reach. Telegram and Discord for community.",
        "KOLs to borrow trust. Referrals to compound it.",
        "Events to meet people where they already were.",
        "Constant check-ins with design, testing and dev, so the hype matched the product.",
      ] },
      { h: "What came of it" },
      { p: "A waitlist of 45,000+ people and 5M+ organic impressions in two months." },
      { h: "What I'd tell you" },
      { p: "In finance, attention is cheap and trust is expensive. Explain how the thing works, not just why it's exciting. The people who get it are the ones who stick around." },
      { quote: "Explain the mechanics, not just the upside." },
    ],
  },
  {
    slug: "selling-survivability",
    date: "2026-11-03",
    baseViews: 1107,
    title: "Selling Survivability: Marketing a Post-Quantum Blockchain",
    category: "Web3",
    mins: 3,
    summary: "Positioning long-term security in a market focused on speed.",
    related: "diamante",
    body: [
      { p: "Most blockchains sell speed. DIAMANTE sells survival: a Layer 1 built to hold up once quantum computers can break today's cryptography." },
      { h: "The hard part" },
      { p: "Quantum risk sounds like science fiction to most people. Institutions need it to sound credible. And everyone else is shouting about TPS and fees." },
      { h: "What we did" },
      { list: [
        "Explained Q-Day and \"harvest now, decrypt later\" in plain English.",
        "Planned 112 posts over four weeks across the brand, CEO, CTO and CMO accounts.",
        "Built six content pillars, from quantum basics to token adoption.",
        "Carried the story through the KuCoin listing, a 392,124 DIAM giveaway and a KuCoin × DIAMANTE Space.",
      ] },
      { h: "The trick" },
      { p: "Don't sell the spec. Sell the consequence. Explain what breaks if you don't have it, and the spec sells itself." },
      { quote: "Sell the consequence, not the spec." },
    ],
  },
];

export const getPost = (slug: string) => allPosts.find((p) => p.slug === slug);
