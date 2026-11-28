// Content for the site. Source of truth: aman-portfolio/context/*.
// Rules: only documented numbers. evidence "company" renders a "Company context" tag.
// Never put [XX.XX] or [ADD] here — fill real values or leave the field empty (empty = hidden).

// mine = documented own result · company = company-level (Company context) · reported = account/project figure reported for the engagement period
export type Evidence = "mine" | "company" | "reported";

export const profile = {
  name: "Aman Punia",
  role: "Growth & GTM Operator",
  tagline: "From Narrative to Distribution to Growth.",
  current: "Growth & GTM · currently at Triplespeed.ai",
  shortBio:
    "Aman Punia is a growth and GTM operator across Web3, AI, FinTech, gaming and consumer tech. He builds the communities, creator programmes, content and acquisition funnels that turn products into market demand.",
  email: "", // [fill] e.g. hello@amanpunia.com
  bookingUrl: "", // [fill] Cal.com link
};

// PLACEHOLDER handles (@davedotsol) until Aman sends the real ones.
// While socialsConfirmed is false, the site will NOT emit rel="me" / sameAs identity claims
// and /verify will not list these as official accounts.
export const socialsConfirmed = false;

export type Social = { id: "linkedin" | "x" | "discord" | "youtube" | "instagram" | "telegram"; label: string; handle: string; url: string; short: string; blurb: string };
export const socials: Social[] = [
  { id: "x", label: "X", handle: "@davedotsol", url: "https://x.com/davedotsol", short: "/x", blurb: "Growth threads and market takes." },
  { id: "linkedin", label: "LinkedIn", handle: "@davedotsol", url: "https://www.linkedin.com/in/davedotsol", short: "/in", blurb: "Career updates and case studies." },
  { id: "discord", label: "Discord", handle: "davedotsol", url: "", short: "/d", blurb: "Community conversations." },
  { id: "youtube", label: "YouTube", handle: "@davedotsol", url: "https://www.youtube.com/@davedotsol", short: "/yt", blurb: "Long-form breakdowns." },
  { id: "instagram", label: "Instagram", handle: "@davedotsol", url: "https://www.instagram.com/davedotsol", short: "/ig", blurb: "Behind the work." },
  { id: "telegram", label: "Telegram", handle: "@davedotsol", url: "https://t.me/davedotsol", short: "", blurb: "Fastest direct line." },
];
// Channel doors (PRD §12b): hero sub-line and CTA order per traffic source.
export type Channel = "default" | "linkedin" | "x" | "discord" | "youtube" | "instagram";
export const channelCopy: Record<Channel, { sub: string; primary: "hire" | "book" | "cv" | "work"; greet?: string }> = {
  default: { greet: "Aman Punia", sub: "I'm a growth & GTM operator for founders in Web3, AI, fintech and consumer tech. I build the distribution that turns attention into users, capital and category leadership, from a 45,000-person waitlist before launch to an L1 exchange listing.", primary: "work" },
  linkedin: { greet: "Aman Punia", sub: "Growth & GTM lead. Role-specific CVs for five markets and three seniority levels are one click away.", primary: "cv" },
  x: { greet: "Aman Punia", sub: "Distribution for crypto, AI and fintech: organic engines, KOL programmes, exchange launches and deposit funnels.", primary: "work" },
  discord: { greet: "Aman Punia", sub: "Community-led growth, from 1.2M+ member communities to Discords that drive conversion.", primary: "work" },
  youtube: { greet: "Aman Punia", sub: "The case studies and frameworks behind each launch are below.", primary: "work" },
  instagram: { greet: "Aman Punia", sub: "Growth & GTM operator across Web3, AI, FinTech and gaming.", primary: "work" },
};
export const proof: { value: string; label: string; href: string; evidence: Evidence }[] = [
  { value: "45K+", label: "waitlist signups", href: "/work/unimarkets", evidence: "mine" },
  { value: "5M+", label: "organic impressions in 2 months", href: "/work/unimarkets", evidence: "mine" },
  { value: "112", label: "posts across 4 founder accounts", href: "/work/diamante", evidence: "mine" },
  { value: "1.2M+", label: "community members moderated", href: "/work/csgo-communities", evidence: "mine" },
];
export const workedWith: { market: string; names: string[] }[] = [
  { market: "Web3 & DeFi", names: ["Tectum", "Famous Fox Federation", "Solsniper", "DIAMANTE", "Seedify", "Synthetix", "Bedrock", "Algebra.Finance", "Vega Protocol", "Rain.fi", "Etherland"] },
  { market: "FinTech", names: ["UniMarkets"] },
  { market: "Gaming & Creators", names: ["CardOutpost", "CS:GO ecosystem"] },
  { market: "AI & Consumer", names: ["Triplespeed.ai", "MoneyPilot", "CheaterScanner", "Fere AI", "AeroLeads"] },
];

export const pillars = [
  { title: "I build distribution.", body: "Communities, creators and content systems that keep compounding after launch." },
  { title: "I measure outcomes.", body: "TVL, deposits, CAC and retention. Not vanity metrics." },
  { title: "I work close to founders.", body: "From positioning to launch to iteration, end to end." },
];
export type Score = { label: string; value: string; evidence: Evidence };
export const cases: {
  id: string; slug: string; company: string; title: string; problem: string; tags: string[];
  scorecard: { capital: Score[]; users: Score[]; mindshare: Score[] };
}[] = [
  {
    id: "CS-01", slug: "unimarkets", company: "UniMarkets",
    title: "Demand before product",
    problem: "Prediction-market attention was fragmented. Built credible demand before launch.",
    tags: ["FinTech", "Prediction markets", "Organic growth"],
    scorecard: {
      capital: [],
      users: [{ label: "Waitlist", value: "45K+", evidence: "mine" }],
      mindshare: [{ label: "Organic impressions · 2 mo", value: "5M+", evidence: "mine" }],
    },
  },
  {
    id: "CS-02", slug: "cardoutpost", company: "CardOutpost",
    title: "From Web2 to crypto deposits",
    problem: "Moving a collectibles platform to crypto, measured on deposits.",
    tags: ["Web3", "Gaming", "Creators"],
    scorecard: {
      capital: [{ label: "Packs opened", value: "300K", evidence: "company" }],
      users: [{ label: "X impressions · 2 wks", value: "261K+", evidence: "mine" }, { label: "Weekly Discord convos", value: "1K+", evidence: "mine" }],
      mindshare: [{ label: "Trust score", value: "0 → 35", evidence: "mine" }],
    },
  },
  {
    id: "CS-03", slug: "diamante", company: "DIAMANTE",
    title: "Positioning post-quantum security",
    problem: "A quantum-resilient Layer 1 in a market that competes on speed.",
    tags: ["Web3", "L1 infrastructure", "Exchange GTM"],
    scorecard: {
      capital: [{ label: "Funding raised", value: "$1.5M", evidence: "company" }],
      users: [{ label: "KuCoin giveaway winners", value: "50", evidence: "mine" }],
      mindshare: [{ label: "Posts · 4 founder accounts", value: "112", evidence: "mine" }],
    },
  },
  {
    id: "CS-04", slug: "tectum", company: "Tectum",
    title: "Building awareness for PayFi infrastructure",
    problem: "Making blockchain payment infrastructure understandable to a broader crypto audience.",
    tags: ["Web3", "FinTech", "PayFi"],
    scorecard: {
      capital: [{ label: "Market cap over 13 months", value: "$8M → $125M", evidence: "company" }],
      users: [{ label: "Followers, from 543", value: "157.5K", evidence: "reported" }],
      mindshare: [{ label: "Impressions in 30 days", value: "15M", evidence: "reported" }],
    },
  },
];

export const framework = [
  { n: "01", name: "Market intelligence", body: "Market, competition, ICP, customer pain and timing." },
  { n: "02", name: "Positioning", body: "Category, differentiation, value proposition and narrative." },
  { n: "03", name: "Distribution architecture", body: "Channels, communities, partnerships, creators and loops." },
  { n: "04", name: "Launch execution", body: "Campaigns, calendars, founder comms and GTM ops." },
  { n: "05", name: "Commercialisation", body: "Leads, signups, activation, transactions and revenue." },
  { n: "06", name: "Growth optimisation", body: "Measure, find bottlenecks, reallocate, improve unit economics." },
];
export const services = [
  { id: "full-time", name: "Full-time Growth Lead", who: "Seed to Series B teams hiring a head of growth.", cta: "Get in touch", href: "/contact?need=full-time" },
  { id: "fractional", name: "Fractional CMO", who: "Senior growth leadership before a full-time hire.", cta: "Get in touch", href: "/contact?need=fractional" },
  { id: "sprint", name: "Launch Sprint", who: "Token, product or exchange launches over 4–8 weeks.", cta: "Get in touch", href: "/contact?need=sprint" },
  { id: "advisory", name: "Advisory", who: "Founders, incubators and launchpads.", cta: "Get in touch", href: "/contact?need=advisory" },
];
export const testimonials: { quote: string; name: string; role: string }[] = []; // hidden until real quotes exist

export const posts = [
  { slug: "buying-attention-vs-acquiring-customers", category: "Growth economics", title: "$45K Spent, $4K Deposited", mins: 3 },
  { slug: "45k-waitlist-organic-engine", category: "FinTech", title: "How We Built a 45K Waitlist With an Organic Engine", mins: 3 },
  { slug: "selling-survivability", category: "Web3", title: "Selling Survivability: Marketing a Post-Quantum Blockchain", mins: 3 },
];
export type Category = "capital" | "users" | "mindshare";
export const categories: { id: Category; label: string; metrics: string }[] = [
  { id: "capital", label: "Capital", metrics: "TVL · Volume · Capital" },
  { id: "users", label: "Users & efficiency", metrics: "DAU/MAU · Acquisition · ROAS · CAC" },
  { id: "mindshare", label: "Mindshare", metrics: "Authority · Brand leadership · Positioning" },
];

// Hero headline swaps: "I help {who} {outcome}" — each tagged to one of the 3 result categories.
// Keep short (3 lines on desktop). These describe the work, not new claims; proof lives in `results`.
// Hero headline: "I help {who} {outcome}". Both lists are shuffled independently (10 × 6 = 60 combinations).
// Keep entries short: the longest combination must fit three lines on desktop.
export const heroWho: string[] = [
  "crypto companies",
  "AI companies",
  "consumer apps",
  "new products",
  "early brands",
  "venture founders",
  "product founders",
  "SaaS founders",
  "crypto founders",
  "startups",
];
export const heroOutcome: string[] = [
  "to acquire users profitably.",
  "to raise capital and scale deposits.",
  "to build trust and authority.",
  "to own their category.",
  "to scale marketing budget profitably.",
  "to create a narrative that wins.",
];
// Progress recorded in 3 categories. Documented results only (see context/09 for the full tracker).
// `note` explains company-level figures so they are never read as marketing results alone.
export const results: Record<Category, { value: string; label: string; href: string; evidence: Evidence; note?: string }[]> = {
  capital: [
    { value: "KuCoin", label: "Exchange listing GTM · DIAMANTE", href: "/work/diamante", evidence: "mine" },
    { value: "$8M → $125M", label: "Market cap over 13 months · Tectum", href: "/work/tectum", evidence: "company", note: "Over the 13-month engagement. Reflects the wider market, team and product, not marketing alone." },
    { value: "$1.5M", label: "Raise narrative · DIAMANTE", href: "/work/diamante", evidence: "company", note: "Reported backing from Jefferson Capital and Minexx. I shaped the funding narrative; the raise is the company’s." },
    { value: "$1M → $125M", label: "Market cap over 13 months · Famous Fox Federation", href: "/work/famous-fox-federation", evidence: "company", note: "Over the 13-month engagement, during a Solana NFT resurgence. Reflects the market, team and product, not marketing alone." },
  ],
  users: [
    { value: "45K+", label: "Waitlist signups pre-launch · UniMarkets", href: "/work/unimarkets", evidence: "mine" },
    { value: "~0.09x", label: "Creator ROAS exposed, spend moved to deposits · CardOutpost", href: "/work/cardoutpost", evidence: "mine" },
    { value: "261K+", label: "Followers across Famous Fox, Solsniper and Tectum", href: "/work/tectum", evidence: "reported" },
    { value: "55K", label: "New wallets · Solsniper", href: "/work/solsniper", evidence: "reported" },
  ],
  mindshare: [
    { value: "5M+", label: "Organic impressions in 2 months · UniMarkets", href: "/work/unimarkets", evidence: "mine" },
    { value: "112", label: "Posts across 4 founder accounts · DIAMANTE", href: "/work/diamante", evidence: "mine" },
    { value: "27M", label: "Impressions in 30 days across three Web3 projects", href: "/work/tectum", evidence: "reported" },
    { value: "1.2M+", label: "Community members moderated · CS:GO", href: "/work/csgo-communities", evidence: "mine" },
  ],
};