// Five market specialisations, at full depth (Web3 + FinTech merged, 24 Nov 2026).
// Source: context/industries/01-06, context/05 (capability matrix), context/06 (narrative), context/07 (roles).
// Evidence rule: results only where documented; "company" = Company context. No invented metrics.
import type { Category, Evidence } from "./site";

export type Industry = {
  slug: string;
  n: string;
  name: string; // full specialisation name
  short: string; // short label for chips/nav
  kicker: string;
  line: string; // one-line summary for cards
  positioning: string[];
  subcategories: { vertical: string; focus: string }[];
  companies: string[];
  problems: { title: string; body: string }[];
  mandate: string[];
  playbook: { title: string; body?: string }[];
  milestones: { text: string; evidence: Evidence; href?: string }[];
  scorecard: Partial<Record<Category, { value: string; label: string; evidence: Evidence }[]>>;
  learned: string[];
  quote: string;
  stories: string[]; // case study slugs
  depth: "Strong" | "Medium" | "Being documented";
  note?: string;
};

export const industries: Industry[] = [
  {
    slug: "consumer-tech",
    n: "01",
    name: "Consumer Technology, Marketplaces & Digital Platforms",
    short: "Consumer tech",
    kicker: "Consumer internet · Digital products · Multi-product growth",
    line: "Finding repeatable distribution in crowded consumer markets, then turning first visits into habits.",
    positioning: [
      "Growth strategy and distribution for digital platforms competing for consumer attention, acquisition, engagement and transactions.",
      "It shows the methodology isn't limited to crypto or technology enthusiasts.",
    ],
    subcategories: [
      { vertical: "Consumer applications", focus: "Acquisition and retention" },
      { vertical: "Digital marketplaces", focus: "Buyer and seller growth" },
      { vertical: "SaaS platforms", focus: "Activation and customer acquisition" },
      { vertical: "Subscription businesses", focus: "Retention and lifetime value" },
      { vertical: "E-commerce platforms", focus: "Conversion and repeat purchases" },
      { vertical: "Multi-product ecosystems", focus: "Shared distribution and cross-promotion" },
    ],
    companies: ["Triplespeed.ai", "MoneyPilot", "CheaterScanner", "UniMarkets", "Fere AI", "CardOutpost", "AeroLeads"],
    problems: [
      { title: "High CAC", body: "Acquisition costs that erode unit economics." },
      { title: "Weak differentiation", body: "Products that blend into saturated categories." },
      { title: "Disconnected teams", body: "Marketing and product working in silos." },
      { title: "Attention without usage", body: "Low conversion from social attention to product usage." },
      { title: "Poor retention", body: "Weak repeat engagement after first use." },
      { title: "No distribution infrastructure", body: "Every launch starting from zero." },
    ],
    mandate: [
      "Run distribution as an operating function across 12+ incubated companies (Triplespeed.ai).",
      "Fact-checked content engine and X launch for a settlement-claims platform (MoneyPilot).",
      "Pre-launch demand for a consumer prediction-market product (UniMarkets).",
      "Growth experiments, lead generation and funnel work (AeroLeads).",
      "Awareness → deposit → opening → withdrawal → repeat funnel (CardOutpost).",
    ],
    playbook: [
      { title: "Customer segmentation and ICP development" },
      { title: "Market research and competitor positioning" },
      { title: "Acquisition funnel design" },
      { title: "Social and organic growth" },
      { title: "Conversion rate optimisation" },
      { title: "Referral and incentive programmes" },
      { title: "Creator and affiliate partnerships" },
      { title: "Retention and reactivation campaigns" },
      { title: "Product feedback loops" },
      { title: "Multi-channel attribution" },
    ],
    milestones: [
      { text: "Distribution across an incubator of 12+ live companies, 3M+ users, 47+ countries", evidence: "company", href: "/work/triplespeed" },
      { text: "Full-funnel design for a collectibles marketplace", evidence: "mine", href: "/work/cardoutpost" },
    ],
    scorecard: {
      users: [{ value: "3M+", label: "Users across the Triplespeed ecosystem", evidence: "company" }],
      mindshare: [{ value: "5M", label: "Daily impressions across the ecosystem", evidence: "company" }],
    },
    learned: ["At portfolio scale, the asset isn't a campaign. It's the system that launches the next one."],
    quote: "I've worked on consumer-facing products where the challenge is finding repeatable distribution. I focus on identifying the right audience, sharpening the value proposition, building acquisition channels, and connecting marketing with activation and retention.",
    stories: ["triplespeed", "moneypilot", "cheaterscanner", "unimarkets", "fere-ai", "cardoutpost", "aeroleads"],
    depth: "Medium",
  },
  {
    slug: "venture-gtm",
    n: "02",
    name: "Venture Building, Incubation & Startup GTM",
    short: "Startups & GTM",
    kicker: "Cross-industry operating capability",
    line: "Working with founders from day one: what to build, who it's for and how it reaches them.",
    positioning: [
      "Working close to founders and early-stage teams to establish positioning, develop go-to-market strategy, build distribution infrastructure, and turn early ideas into market-facing products.",
      "This is the umbrella capability that explains how I operate across every other market.",
    ],
    subcategories: [
      { vertical: "Venture incubation", focus: "Idea validation and market entry" },
      { vertical: "Startup GTM", focus: "Launch planning and early traction" },
      { vertical: "Founder positioning", focus: "Personal brand and executive distribution" },
      { vertical: "Business development", focus: "Partnerships and commercial opportunities" },
      { vertical: "Venture marketing", focus: "Portfolio-level growth systems" },
      { vertical: "Market validation", focus: "ICP, customer discovery, demand testing" },
    ],
    companies: ["Round Table Ventures (founder)", "Triplespeed.ai", "Seedify", "IBC Group"],
    problems: [
      { title: "No market narrative", body: "Founders have a product but no clear story for the market." },
      { title: "No first channel", body: "Startups struggle to find their first distribution channels." },
      { title: "No repeatable process", body: "Marketing runs as one-off campaigns." },
      { title: "No ecosystem access", body: "Teams need partnerships and introductions." },
      { title: "Silos", body: "Product development and marketing operate separately." },
      { title: "No outcome visibility", body: "Little insight into which activities drive business results." },
    ],
    mandate: [
      "Founded and ran Round Table Ventures, working with early-stage startups on growth, GTM and business development.",
      "Onboarded and advised Web3 projects on launch readiness (Seedify).",
      "Built repeatable GTM across incubated companies (Triplespeed.ai).",
      "Business development, intern to manager (IBC Group).",
    ],
    playbook: [
      { title: "Market intelligence", body: "Market, competition, ICP, customer pain and timing." },
      { title: "Positioning", body: "Category, differentiation, value proposition and narrative." },
      { title: "Distribution architecture", body: "Channels, communities, partnerships, creators and acquisition loops." },
      { title: "Launch execution", body: "Campaigns, announcement calendars, founder comms and GTM operations." },
      { title: "Commercialisation", body: "Awareness to qualified leads, signups, activation, transactions and revenue." },
      { title: "Growth optimisation", body: "Measure, find bottlenecks, reallocate resources, improve unit economics." },
    ],
    milestones: [
      { text: "Founded Round Table Ventures", evidence: "mine" },
      { text: "Promoted from BD intern to BD manager (IBC Group)", evidence: "mine" },
      { text: "Seedify launchpad partnership and project onboarding", evidence: "mine" },
      { text: "Multi-company distribution model at Triplespeed.ai", evidence: "company", href: "/work/triplespeed" },
    ],
    scorecard: {},
    learned: ["Most early-stage teams don't have a marketing problem. They have a positioning problem that shows up as one."],
    quote: "I enjoy working at the messy intersection of product, marketing and business development. I work with founders to figure out what they're building, who needs it, how to position it, where to distribute it, and how to turn early traction into a repeatable GTM system.",
    stories: ["round-table-ventures", "seedify", "ibc-group", "triplespeed", "unimarkets"],
    depth: "Medium",
    note: "Client outcomes from Round Table Ventures and Seedify will be added once documented.",
  },
  {
    slug: "ai",
    n: "03",
    name: "AI, Intelligent Systems & Applied Automation",
    short: "AI",
    kicker: "Emerging technology · AI-native products",
    line: "Turning technically impressive AI into products people understand, try and pay for.",
    positioning: [
      "My work with emerging AI businesses focuses on commercialising technically complex products through positioning, distribution and market education.",
      "The goal is making AI useful and commercially understandable, not publishing AI-themed content.",
    ],
    subcategories: [
      { vertical: "Applied AI", focus: "Turning AI capabilities into customer-facing products" },
      { vertical: "AI SaaS", focus: "Product positioning, acquisition and subscriptions" },
      { vertical: "Intelligent automation", focus: "Communicating efficiency and workflow improvements" },
      { vertical: "AI infrastructure", focus: "Explaining technical differentiation and capabilities" },
      { vertical: "AI-native consumer applications", focus: "Adoption, onboarding, engagement, retention" },
    ],
    companies: ["Fere AI", "Triplespeed.ai"],
    problems: [
      { title: "Unclear differentiation", body: "Impressive technology without a clear reason to choose it." },
      { title: "Explaining the edge", body: "Founders struggle to explain why their product beats existing alternatives." },
      { title: "Features without value", body: "Features are marketed without showing the customer outcome." },
      { title: "Saturated messaging", body: "AI markets are crowded with similar positioning and generic claims." },
      { title: "Distribution before brand", body: "Early products need distribution before they have brand recognition." },
    ],
    mandate: [
      "AI product positioning, marketing narratives and GTM (Fere AI).",
      "Distribution for AI-powered consumer products inside an incubator (Triplespeed.ai).",
    ],
    playbook: [
      { title: "Category positioning", body: "What the product is, who needs it, and why it matters." },
      { title: "Use-case marketing", body: "Technical features translated into workflows and customer outcomes." },
      { title: "Founder distribution", body: "Founder expertise turned into repeatable content and authority." },
      { title: "Product-led acquisition", body: "Educational funnels from discovery to activation." },
      { title: "Competitive intelligence", body: "Competitors, differentiation, pricing and narratives mapped." },
      { title: "Launch strategy", body: "Announcements, waitlists, demos and early-adopter acquisition." },
    ],
    milestones: [
      { text: "AI product positioning and marketing narratives (Fere AI)", evidence: "mine" },
    ],
    scorecard: {},
    learned: ["Lead with the workflow and the outcome; the model is the means, not the message."],
    quote: "I understand the gap between building AI technology and commercialising it. My interest is in positioning, use-case marketing, founder-led distribution, and building acquisition systems that turn technical capabilities into customer demand.",
    stories: ["fere-ai", "triplespeed"],
    depth: "Being documented",
    note: "Adoption and revenue metrics for this market will be added once verified.",
  },
  {
    slug: "gaming",
    n: "04",
    name: "Gaming, Digital Ownership & Creator Economies",
    short: "Gaming & creators",
    kicker: "Consumer gaming · Digital collectibles · Creator distribution",
    line: "Communities, collectibles and creators, turned from attention into repeat transactions.",
    positioning: [
      "Experience across gaming communities, digital collectibles, creator-led distribution, gaming marketplaces and consumer engagement ecosystems.",
      "This category connects my earliest community building to my recent commercial growth work.",
    ],
    subcategories: [
      { vertical: "Gaming ecosystems", focus: "Community, engagement, retention" },
      { vertical: "Digital collectibles", focus: "Ownership, trading, marketplace adoption" },
      { vertical: "Creator economies", focus: "Influencer acquisition and monetisation" },
      { vertical: "Gaming marketplaces", focus: "Liquidity, buyer and seller acquisition" },
      { vertical: "Livestream commerce", focus: "Entertainment-led product conversion" },
      { vertical: "Collectibles platforms", focus: "High-value users and repeat transactions" },
    ],
    companies: ["CS:GO communities (volunteer)", "Famous Fox Federation", "CardOutpost", "Karamendos NFT", "Rally"],
    problems: [
      { title: "Communities that fade", body: "Keeping communities active beyond individual campaigns." },
      { title: "Audiences into ecosystems", body: "Turning gaming audiences into commercially valuable ecosystems." },
      { title: "Creator monetisation", body: "Connecting creators with brands and monetisation." },
      { title: "Trust in digital assets", body: "Establishing trust around trading and ownership." },
      { title: "Entertainment to conversion", body: "Building acquisition loops through entertainment and livestreams." },
      { title: "Repeat engagement", body: "Creating repeat engagement instead of one-time participation." },
    ],
    mandate: [
      "Moderate and grow large CS:GO communities across Reddit, Facebook and Steam.",
      "Build creator, livestream and crypto-deposit growth for a Pokémon TCG platform (CardOutpost).",
      "Fractional marketing leadership (Rally).",
    ],
    playbook: [
      { title: "Large-scale community development and moderation" },
      { title: "Creator onboarding and partnerships" },
      { title: "Gaming marketplace distribution" },
      { title: "Livestream and creator-led acquisition" },
      { title: "UGC and social proof" },
      { title: "Community-driven product discovery" },
      { title: "Collectibles and marketplace positioning" },
      { title: "Customer journeys from entertainment to purchase" },
    ],
    milestones: [
      { text: "Moderated r/globaloffensive (1.2M members)", evidence: "mine", href: "/work/csgo-communities" },
      { text: "Founded Indian CSGO Community (20K) and CS:GO Trade India (2.2K)", evidence: "mine", href: "/work/csgo-communities" },
      { text: "Partnerships with CS.MONEY, Duelbits, LootFarm, CSGOEmpire, SkinBaron, RapidSkins", evidence: "mine", href: "/work/csgo-communities" },
      { text: "Creator and streamer collaborations", evidence: "mine", href: "/work/csgo-communities" },
      { text: "CardOutpost crypto deposits and graded-card positioning", evidence: "mine", href: "/work/cardoutpost" },
      { text: "Premium $2,500 Titan pack campaigns", evidence: "mine", href: "/work/cardoutpost" },
      { text: "Physical vault and P2P marketplace narratives", evidence: "mine", href: "/work/cardoutpost" },
      { text: "Pokémon 30th Anniversary campaign", evidence: "mine", href: "/work/cardoutpost" },
    ],
    scorecard: {
      capital: [{ value: "300K", label: "Packs opened (CardOutpost)", evidence: "company" }],
      users: [{ value: "1K+", label: "Quality Discord conversations a week", evidence: "mine" }],
      mindshare: [
        { value: "1.2M+", label: "Community members moderated", evidence: "mine" },
        { value: "261K+", label: "X impressions in 2 weeks", evidence: "mine" },
      ],
    },
    learned: ["Community is infrastructure. Trust first, growth second.", "Creators should be measured on customers, not views."],
    quote: "I've been building gaming and digital-asset communities since before I entered Web3. I understand how communities, creators, digital ownership and marketplaces interact, and how to turn entertainment-driven engagement into commercial activity.",
    stories: ["csgo-communities", "cardoutpost", "famous-fox-federation", "karamendos-nft", "rally"],
    depth: "Strong",
  },
  {
    slug: "web3-fintech",
    n: "05",
    name: "Web3, DeFi & FinTech",
    short: "Web3 & FinTech",
    kicker: "Core expertise · 2022–2026 · Multiple engagements",
    line: "From L1s and DeFi to prediction markets and PayFi: trust, liquidity and users for financial products.",
    positioning: [
      "I've worked across blockchain infrastructure, DeFi protocols, Solana NFT ecosystems, token ecosystems, prediction markets and payment infrastructure: both the infrastructure selling technical capability and the products competing for users, liquidity and attention.",
      "In financial products, growth is economics, not just marketing: trust, information access, liquidity and transaction activity decide whether attention turns into users and volume.",
    ],
    subcategories: [
      { vertical: "Layer-1 infrastructure", focus: "Network adoption, developer ecosystems, institutional narratives" },
      { vertical: "DeFi protocols", focus: "Liquidity, TVL, user acquisition, product adoption" },
      { vertical: "Derivatives & trading", focus: "Trader acquisition, product education, market positioning" },
      { vertical: "Developer ecosystems", focus: "DevRel, B2B developer acquisition, integrations" },
      { vertical: "Token ecosystems", focus: "Community growth, token launches, exchange distribution" },
      { vertical: "NFT ecosystems & trading tools", focus: "Community revival, trader acquisition, wallet growth" },
      { vertical: "Prediction markets & aggregators", focus: "Market discovery, participation, liquidity" },
      { vertical: "PayFi & payment infrastructure", focus: "Speed, liquidity and financial access" },
      { vertical: "Consumer fintech", focus: "Trust, education and activation" },
      { vertical: "Launchpads & ventures", focus: "Project onboarding, fundraising narratives, GTM" },
    ],
    companies: ["Tectum", "Famous Fox Federation", "Solsniper", "Synthetix", "DIAMANTE", "UniMarkets", "MoneyPilot", "CardOutpost", "Seedify", "Bedrock", "Algebra.Finance", "Vega Protocol", "Rain.fi", "Etherland", "An Algorand-ecosystem project", "Karamendos NFT", "IBC Group"],
    problems: [
      { title: "Technical complexity vs market understanding", body: "Turning cryptographic infrastructure, DeFi mechanics and protocol utility into narratives investors and users understand." },
      { title: "Trust before capital", body: "Financial products need credibility on security, transparency and utility before anyone deposits." },
      { title: "Distribution fragmentation", body: "Building connected acquisition channels across X, Discord, Telegram, creators, KOLs and ecosystem partners." },
      { title: "Fragmented market discovery", body: "Users struggle to find relevant markets and products across many platforms." },
      { title: "Liquidity and adoption", body: "Moving beyond awareness to wallet activity, deposits, trading and protocol usage." },
      { title: "Market education", body: "Users must understand probabilities, outcomes and how participation works." },
      { title: "Token-driven attention", body: "Campaigns around listings, incentives and launches without making speculation the whole value proposition." },
    ],
    mandate: [
      "PayFi positioning and social distribution for blockchain payment infrastructure (Tectum, 13 months).",
      "Community revival and ecosystem positioning for a Solana NFT ecosystem (Famous Fox Federation, 13 months).",
      "Growth positioning for a Solana NFT trading engine (Solsniper, 8 months).",
      "Developer relations, B2B developer acquisition, integrations and ecosystem growth (Synthetix, 12 months).",
      "Category narrative and growth for a quantum-resilient Layer 1 (DIAMANTE).",
      "Pre-launch demand for a prediction-market terminal (UniMarkets).",
      "Project onboarding and launch advisory for a Web3 launchpad (Seedify).",
    ],
    playbook: [
      { title: "Developer relations and integrations growth" },
      { title: "Founder and executive thought leadership" },
      { title: "Technical education and category creation" },
      { title: "X-led organic distribution and Spaces" },
      { title: "Discord and Telegram community infrastructure" },
      { title: "KOL and financial-creator partnerships" },
      { title: "Referral and waitlist campaigns" },
      { title: "Exchange and ecosystem launch campaigns" },
      { title: "Wallet, deposit and transaction conversion funnels" },
      { title: "Community sentiment and trust monitoring" },
    ],
    milestones: [
      { text: "Tectum: 543 → 157.5K followers, 15M impressions in 30 days", evidence: "reported", href: "/work/tectum" },
      { text: "Famous Fox Federation: 1.7K → 55.1K followers, 4M impressions in 30 days", evidence: "reported", href: "/work/famous-fox-federation" },
      { text: "Solsniper: 1.5K → 48.5K followers, 55K new wallets", evidence: "reported", href: "/work/solsniper" },
      { text: "UniMarkets: 45K+ waitlist and 5M+ organic impressions in two months", evidence: "mine", href: "/work/unimarkets" },
      { text: "DIAMANTE KuCoin listing and exchange campaigns (392,124 DIAM giveaway, 50 winners)", evidence: "mine", href: "/work/diamante" },
      { text: "Quantum-security category positioning and KuCoin × DIAMANTE Space", evidence: "mine", href: "/work/diamante" },
      { text: "DIAMANTE $1.5M funding narrative", evidence: "company", href: "/work/diamante" },
      { text: "CardOutpost crypto deposits launch and public pack history", evidence: "mine", href: "/work/cardoutpost" },
    ],
    scorecard: {
      capital: [
        { value: "$8M → $125M", label: "Tectum market cap over 13 months", evidence: "company" },
        { value: "KuCoin", label: "Exchange listing GTM", evidence: "mine" },
        { value: "$1.5M", label: "Raise narrative (DIAMANTE)", evidence: "company" },
      ],
      users: [
        { value: "55K", label: "New wallets (Solsniper)", evidence: "reported" },
        { value: "45K+", label: "Waitlist signups pre-launch (UniMarkets)", evidence: "mine" },
        { value: "261K+", label: "Followers across Famous Fox, Solsniper and Tectum", evidence: "reported" },
      ],
      mindshare: [
        { value: "27M", label: "Impressions in 30 days across three projects", evidence: "reported" },
        { value: "5M+", label: "Organic impressions in 2 months (UniMarkets)", evidence: "mine" },
        { value: "112", label: "Posts across 4 founder accounts", evidence: "mine" },
      ],
    },
    learned: [
      "In finance, attention is cheap and trust is expensive. Explain the mechanics, not just the upside.",
      "Complex technology sells through consequences, not specifications.",
      "Token attention fades; utility and trust keep users.",
    ],
    quote: "I've worked across the Web3 and fintech stack, from infrastructure and protocol positioning to prediction markets and payment rails. The work is translating technical financial products into narratives people trust, building distribution ecosystems, and connecting community to liquidity, users and commercial outcomes.",
    stories: ["tectum", "unimarkets", "famous-fox-federation", "solsniper", "synthetix", "diamante", "seedify"],
    depth: "Strong",
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

// Consolidated capability matrix (context/05).
export const capabilities: { capability: string; bring: string }[] = [
  { capability: "Market positioning", bring: "ICP, competitive intelligence, differentiation" },
  { capability: "Narrative development", bring: "Founder storytelling, category creation, technical education" },
  { capability: "Organic distribution", bring: "X, LinkedIn, Reddit, Discord, Telegram" },
  { capability: "Community growth", bring: "Community architecture, engagement, moderation" },
  { capability: "Creator partnerships", bring: "KOLs, affiliates, UGC, livestreams" },
  { capability: "GTM strategy", bring: "Launch planning, market entry, acquisition" },
  { capability: "Commercial growth", bring: "Signups, deposits, transactions, revenue" },
  { capability: "Product marketing", bring: "Features, use cases, onboarding, adoption" },
  { capability: "Growth analytics", bring: "Campaign attribution, conversion, ROI" },
  { capability: "Venture operations", bring: "Founder support, cross-functional coordination" },
];

export const operatingAcross = ["Strategy", "Positioning", "Attention", "Distribution", "GTM", "Acquisition", "Partnerships", "Sales", "Growth", "RevenueMaxx"];

// Problems I repeatedly solve (context/03): connects the roles into one career.
export const recurringProblems: { problem: string; approach: string; proof: { label: string; href: string }[] }[] = [
  { problem: "Products struggle to get attention", approach: "Organic distribution: X, SEO, community", proof: [{ label: "UniMarkets", href: "/work/unimarkets" }, { label: "Tectum", href: "/work/tectum" }] },
  { problem: "Founders struggle to communicate technology", approach: "Technical storytelling and positioning", proof: [{ label: "DIAMANTE", href: "/work/diamante" }, { label: "Synthetix", href: "/work/synthetix" }] },
  { problem: "Early-stage startups lack GTM systems", approach: "Launch planning and marketing infrastructure", proof: [{ label: "Triplespeed", href: "/work/triplespeed" }] },
  { problem: "Communities don't translate into revenue", approach: "Conversion funnels and creator campaigns", proof: [{ label: "CardOutpost", href: "/work/cardoutpost" }] },
  { problem: "Crypto users don't trust new products", approach: "Transparency, proof, credibility and education", proof: [{ label: "CardOutpost", href: "/work/cardoutpost" }] },
  { problem: "KOL campaigns produce vanity metrics", approach: "Attribution, deposit tracking and ROI", proof: [{ label: "CardOutpost", href: "/work/cardoutpost" }] },
  { problem: "Technical products are hard to understand", approach: "Educational content and narrative development", proof: [{ label: "DIAMANTE", href: "/work/diamante" }, { label: "Synthetix", href: "/work/synthetix" }] },
  { problem: "Products need market validation", approach: "Waitlists, feedback, experiments and onboarding", proof: [{ label: "UniMarkets", href: "/work/unimarkets" }] },
  { problem: "Companies lack consistent brand narratives", approach: "Founder-led content and multi-account strategies", proof: [{ label: "DIAMANTE", href: "/work/diamante" }] },
  { problem: "Established communities lose relevance", approach: "Community revival, Spaces and ecosystem narratives", proof: [{ label: "Famous Fox Federation", href: "/work/famous-fox-federation" }] },
];
