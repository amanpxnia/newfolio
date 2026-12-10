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
    // Originally posted on X: https://x.com/davedotsol/status/2130947724597985502
    slug: "distribution-is-the-only-moat-left",
    date: "2026-12-10",
    title: "distribution is the only MOAT left",
    category: "Distribution",
    mins: 6,
    summary: "a 14-year-old with AI can clone your product this weekend. they can't clone the people who'd stay with you.",
    cover: { url: "/images/blog/distribution-maxxing-101.jpg", alt: "distribution maxxing 101", w: 2048, h: 819 },
    body: [
      { p: "a 14-year-old with an AI model can build your product this weekend." },
      { p: "that should scare you. then, if you think about it long enough, it should free you. most people are still playing the old game: build something great, ship it first, make it so good people never leave. product was the MOAT because product was hard." },
      { p: "it isn't hard anymore. so let me ask you the question that matters now:" },
      { quote: "if your product got copied tonight, who would still choose you?" },
      { p: "if you can't answer that with real names, you don't have a business. you have a feature waiting to be cloned. let me explain." },
      { h: "the economics of infinite supply" },
      { p: "start from first principles." },
      { p: "a MOAT is just the cost a competitor pays to replicate what you have." },
      { quote: "MOAT = cost to copy you" },
      { p: "for twenty years, that cost was high. you needed engineers, capital, time and taste. AI is pushing that cost toward zero. anything whose copy cost falls with the price of compute is a depreciating asset, and compute only gets cheaper." },
      { p: "now look at the other side of the equation." },
      { quote: "global attention = 8 billion people × 24 hours" },
      { p: "that number doesn't grow. you can't print new eyeballs. so we have infinite production chasing a fixed supply of attention. that leads to a simple conclusion most people haven't sat with yet:" },
      { list: ["production → free", "attention → more expensive every year"] },
      { p: "making things is a commodity now. getting seen is the scarce resource. and the scarce resource is always where the leverage is." },
      { p: "this is what roman khaves calls the distribution supercycle. the people who understand it early will look like geniuses in five years. the rest will wonder why their \"better product\" died with 200 downloads." },
      { h: "the copycat problem" },
      { p: "here's a real example." },
      { p: "the apps i'm working on have been cloned more than 100 times in the last year. some clones had more features. some were built in a weekend." },
      { p: "by this numbers, the apps i am working on did 1M+ downloads and $70M+ in revenue. the copycats averaged around 200 downloads and died within 10 days." },
      { p: "same product. completely different outcome." },
      { p: "the difference wasn't the code. it was the thousands of creators posting about those apps every day, each video teaching the algorithm to show it to more people." },
      { p: "the product can be copied. the attention around it can't." },
      { quote: "same product + no distribution = dead in 90 days" },
      { h: "follow the money, not the opinions" },
      { p: "people will tell you anything. capital tells you the truth." },
      { p: "look at where the smartest money has gone:" },
      { p: "openAI bought TBPN, a daily tech podcast. two people talking into microphones. paramount bought the free press for $150M. stripe bought indie hackers. hubspot bought the hustle. fox bought red seat ventures." },
      { p: "VC firms like A16Z, lightspeed and sequoia built their own media arms, hired storytellers and started shows. kevin o'leary says he went from paying customer acquisition people $48K to $250K, because their output is measurable every single week." },
      { p: "these are the people with the most capital and access on earth. they could have bought any advantage they wanted." },
      { p: "they bought attention." },
      { p: "if the richest players in the game decided distribution was worth paying a premium for, what does that say about the solo founder who thinks a good product will \"speak for itself\"?" },
      { p: "it won't. products don't speak. people do." },
      { h: "the old playbook is dying" },
      { p: "most founders were taught to respect a set of channels that are quietly breaking. the numbers below are roman's." },
      { p: "paid ads. for every 1,000 people you pay to click, about 988 leave without buying. CAC is up 222%. you're renting attention at auction prices, bidding against every other founder who copied the same playbook from the same thread." },
      { p: "and it's getting worse. meta's pitch is basically \"give us your URL and our AI will do the rest.\" targeting skill disappears. the auction is all that's left, and the auction goes to whoever pays the most. that's rarely you." },
      { p: "billboards, TV, radio, print. most people buying these confuse visibility with distribution. being seen is not being chosen." },
      { p: "traditional influencers. $4,000 for a video that gets 3,000 views. a flat fee for an uncertain outcome." },
      { p: "notice the pattern:" },
      { quote: "old channels: you pay the same whether it works or not" },
      { p: "that's renting. and renters don't build equity." },
      { h: "the new channel: clips" },
      { p: "attention didn't disappear. it moved. it moved into short-form clips." },
      { p: "a podcast isn't really the product anymore. it's raw material. roman says a successful show cuts 30–50 clips per episode, and those clips reach 20–50x the audience of the full episode. most fans never watch the long version." },
      { p: "the 2024 presidential campaigns both ran dedicated clipping teams, with clips going out within minutes of a moment happening." },
      { p: "i've scaled 3 consumer apps this quarter, and growth came from this: a network of creators and clippers generating around 200 million views. a lot of it was paid on performance, so you pay when it works, not before." },
      { p: "this is the facebook ads of 2008. cheap, underpriced and misunderstood, until it isn't." },
      { h: "why trust is the new currency" },
      { p: "here's the part most people miss." },
      { p: "when content becomes infinite, the value of any single piece of content approaches zero. it works like money printing. when a currency inflates, people flee to hard assets." },
      { quote: "trust is the hard asset of the internet." },
      { p: "AI can produce a thousand posts a day. it can't produce the feeling someone gets when they see your name and think \"i should read this.\"" },
      { p: "as the feed floods with noise, people stop browsing. they retreat to a short whitelist of voices they already know." },
      { p: "your job isn't to produce more. it's to get on the whitelist." },
      { p: "so here's 3 frameworks to build distribution" },
      { h: "framework 1: the distribution stack" },
      { p: "every channel has a delivery probability: the chance that what you publish actually reaches the person." },
      { quote: "reach = people × probability they see you" },
      { p: "there are four layers:" },
      { list: ["rented (ads). reach lasts as long as your budget.", "leased (feeds like x, tiktok, linkedin). the algorithm decides who sees you.", "owned (email, community). you are the landlord.", "direct (DMs, calls, group chats). they hear everything."] },
      { p: "you can have millions of impressions and zero people you can actually reach tomorrow. clips and feeds are how you get discovered. but discovery isn't the goal. ownership is." },
      { p: "every piece of content should have one job: move someone one layer closer to you. audit your last 10 posts. how many gave someone a reason to follow, subscribe or reply? if the answer is zero, you're performing, not building." },
      { h: "framework 2: the trust ladder" },
      { p: "the stack shows where someone is. it doesn't show whether they believe you." },
      { quote: "stranger → reader → subscriber → customer → advocate" },
      { p: "the rule is simple:" },
      { quote: "an ask works when trust ≥ the size of the ask" },
      { p: "most founders pitch strangers. a stranger has no reason to believe you yet, so the pitch reads as noise." },
      { p: "trust works like an account:" },
      { quote: "trust next week = trust now + value given − asks made" },
      { p: "make deposits before withdrawals." },
      { p: "the fastest deposit is generosity. give away the real thing: your process, your templates, the exact files you use. people assume that devalues you. it does the opposite. it proves you know something worth paying for." },
      { p: "then look for the missing rung. most people have content for strangers and offers for buyers, and nothing in between. no reason to hear from you every week. that's where your audience leaks out." },
      { h: "framework 3: the weekly loop" },
      { p: "the stack and the ladder are the architecture. the loop is the habit." },
      { quote: "input → judgment → output" },
      { list: ["input: a steady stream of what your audience is struggling with. let AI gather it.", "judgment: deciding what's worth saying and whether it deserves your name. never outsource this.", "output: turn one strong idea into a post, a newsletter, a thread and a few clips. let AI handle the fan-out."] },
      { p: "here's why judgment stays human." },
      { p: "in any system, the slowest step sets the speed. automate everything else as much as you like and you'll still be limited by the part only you can do." },
      { p: "that's not a bug. judgment is what people are trusting. your taste, your perspective, the fact that you chose this idea out of a hundred others." },
      { p: "automate that and you haven't scaled yourself. you've removed yourself." },
      { quote: "automate the pipes. never automate the taste." },
      { h: "start today" },
      { p: "don't let \"building distribution\" become another thing you research instead of doing. you don't need a media team, a studio or a perfect system." },
      { list: ["publish one useful idea.", "talk to the people who respond.", "come back next week."] },
      { p: "do that for a year and you'll have something no AI, no competitor and no 14-year-old with a weekend can copy." },
      { quote: "MOAT = people who'd stay × how well you can reach them × how much they trust you" },
      { p: "the product can be copied. you can't." },
      { p: "follow @davedotsol for more breakdowns!" },
    ],
  },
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
