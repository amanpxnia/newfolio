// The /cv page. Source: "Aman Punia CV.pdf" (Dec 2026), copied as written.
// Editable in /admin → CV. Wrap a phrase in **double asterisks** to make it bold.

export type CvEntry = { org: string; role: string; dates?: string; bullets: string[] };
export type Cv = {
  name: string;
  title: string;
  email: string;
  phone: string;
  summary: string;
  experience: CvEntry[];
  highlights: CvEntry[];
  skills: { label: string; items: string }[];
  education: { school: string; place: string; degree: string; dates: string; bullets: string[] }[];
  courses: { name: string; by: string }[];
};

export const cv: Cv = {
  name: "Aman Punia",
  title: "Growth Marketing Specialist",
  email: "aman.punia.us@gmail.com",
  phone: "+91-9911842123",
  summary:
    "Growth and GTM leader with 4+ years scaling fintech, iGaming, Web3, AI and consumer brands. Currently managing **$800K/month** in paid media across Meta, X and Snapchat, and run UGC and creator programs driving **200M+ views a month**. Hired teams of **20+**, advised **50+ startups**, closed **$5M+** in client deals and led the dealflow for **$25M+** in fundraise.",
  experience: [
    {
      org: "TripleSpeed",
      role: "Socials & Community Manager",
      dates: "Apr 2026 – Present",
      bullets: [
        "Kickstarted and Scaled in-house ad spend from $0 to **$30K/day per brand** and managing **$800K/month** across Meta, X and Snapchat, while keeping every ad account profitable and running smoothly day to day.",
        "Running UGC clipping and influencer creator programs driving **200M+ views a month** profitably for a US fintech app, an iGaming product and a social app across the US, UK and Hong Kong.",
        "Kickstarted organic social channels on X, Instagram, YouTube and Discord, positioning each brand for authority and trust.",
        "Lead hiring and built a team **12+ cracked marketers**.",
        "Hosted company events for Bangalore’s top talent, drawing **500+ guests** across the last two.",
        "Owning the **creative strategy** for paid ads and organic marketing across every brand.",
      ],
    },
    {
      org: "Diamante",
      role: "Growth Manager",
      dates: "Sept 2024 – Apr 2026",
      bullets: [
        "Led brand positioning and built the **global go-to-market strategy** for Diamante’s quantum-proof, compliance-first cybersecurity product, backed by members of Abu Dhabi’s royal family.",
        "Scaled media buying across **8 channels** to **$4M+ in annual spend** while keeping it profitable.",
        "Led deal flow on **2 deals** that together raised **$2.5M+** within a single year.",
        "Advised **50+ early-stage startups** in the DIAM ecosystem on GTM, positioning and growth, taking them from incubation to product-market fit and helping each one reach **$100K–$1M in ARR**.",
        "Hosted founder dinners and a **New York penthouse investor lunch** for ecosystem founders and VCs.",
        "Launched branded **gaming livestreams** to reach new audiences for the brand.",
      ],
    },
    {
      org: "Round Table Ventures",
      role: "Growth Marketing Lead",
      dates: "May 2022 – Sep 2024",
      bullets: [
        "Drove **8M+ organic views** on X at a **12% average engagement rate**, leveraging CT-native storytelling formats, viral growth hacks and hyped content drops for Web3 brands and partners.",
        "Integrated KOL-driven campaigns into broader narrative arcs for **DeGods, Synthetix and Algorand**, aligning all influencer content with tokenomics, token unlocks and broader GTM objectives.",
        "Built, led and retained a high-performing **team of 25**, owning hiring end to end.",
        "Onboarded **50+ Web3 founders** and thought leaders as event speakers across India, the US and Dubai.",
        "Aligned KOL narratives with founders and devs around **GTM milestones and token unlocks**.",
        "Wrote **KOL editorial briefs** with copywriters, keeping voice and storytelling consistent.",
      ],
    },
    {
      org: "IBC Group",
      role: "Business Development Associate",
      dates: "Jan 2021 – May 2022",
      bullets: [
        "Helped close **$5M+ in client contracts** for IBC Group’s blockchain consulting arm, selling bundled PR, KOL and advisory packages to early-stage Web3 projects and their founding teams.",
        "Closed and managed **20+ client relationships** across DeFi, GameFi and NFT verticals.",
        "Reported directly to founder **Mario Nawfal**, supporting early-stage Web3 projects with X Spaces, content, KOL advisory, GTM planning and influencer pipeline building for every client.",
        "Promoted from Business Development Intern to **Manager within 6 months**.",
        "Consistently outperformed **monthly outreach KPIs** by closing high-value clients.",
      ],
    },
  ],
  highlights: [
    {
      org: "Fere AI",
      role: "Zero-Budget Viral Launch",
      bullets: [
        "Orchestrated a GTM with **zero paid media spend**, resulting in **20K+ users** onboarded and **$25M+ raised**.",
        "Built X threads and meme loops with AI/CT KOLs, driving **4M+ organic impressions** in under a month.",
      ],
    },
    {
      org: "Bedrock Protocol",
      role: "DeFi Storytelling",
      bullets: [
        "Deployed tech KOLs to explain Bedrock in threads, lifting qualified followers **800% in 2 weeks**.",
        "Combined storytelling with **Dune dashboards** to create sticky engagement with DeFi natives.",
      ],
    },
    {
      org: "Synthetix",
      role: "Technical Writer (Contract)",
      dates: "Sep 2024 – Dec 2024",
      bullets: [
        "Helped **triple institutional monthly volume** via new developers, B2B partners and integrations.",
        "Wrote and restructured **developer documentation** to speed up integrations for new builders.",
      ],
    },
    {
      org: "DeGods",
      role: "KOL Program & Twitter Spaces",
      bullets: [
        "Onboarded **NFT-native KOLs** from CT, YouTube and Discord to drive early traction for DeGods.",
        "Designed onboarding flows and talking points matching DeGods’ culture, lore and **bullposting guide**.",
      ],
    },
    {
      org: "CS:GO Communities",
      role: "Independent Community Builder & Moderator",
      dates: "May 2018 – Dec 2020",
      bullets: [
        "Moderated 3 of the largest CS:GO subreddits on Reddit, with **1.4M+ members** combined: r/globaloffensive (1.2M members), r/globaloffensivetrade (138K) and r/globaloffensivemarketforum (60K).",
        "Partnered with and brokered streaming affiliate deals for **6+ brands**, including CS.Money, CSGOEmpire, Skinbaron, Duelbits, Loot.Farm and Rapidskins, driving over **$4M in total affiliate volume**.",
        "Founded Indian CSGO Community (**20K members**) and CS:GO Trade India (2.2K members).",
      ],
    },
  ],
  skills: [
    { label: "Growth & GTM", items: "GTM strategy, brand positioning, ICP & messaging, growth experiments, fundraising" },
    { label: "Marketing", items: "Paid media (Meta, X, Snapchat), UGC & creator programs, KOLs, community, events" },
    { label: "Leadership", items: "Hiring, team building, B2B partnerships, founder and investor relations" },
    { label: "Tools", items: "ChatGPT, Claude, SEMrush, Ahrefs, Heatmaps, Slack, Figma, Notion, Discord, Dune" },
    { label: "Domains", items: "Fintech, iGaming, consumer social, cybersecurity, Web3 & DeFi, SaaS, AI, gaming" },
  ],
  education: [
    {
      school: "Netaji Subhas University of Technology (erstwhile NSIT)",
      place: "Delhi, India",
      degree: "Bachelor of Technology, Instrumentation and Control Engineering",
      dates: "2018 – 2022",
      bullets: [
        "Led the **Travel and Hiking Club** as Community Lead, scaling it to **INR 15L revenue** with a 20+ team.",
        "Acquired and managed sponsors for **Moksha**, India’s 2nd largest college cultural fest (2022).",
        "Founded the college gym community and won **silver at the inter-college weightlifting** competition.",
        "Won the **Best B.Tech Project Award** and captained the college **basketball team**.",
      ],
    },
  ],
  courses: [
    { name: "Certified Blockchain Marketing Professional", by: "Blockchain Academy, 2021" },
    { name: "Startup Sales Playbook", by: "Y Combinator Startup School" },
    { name: "Web3 GTM Frameworks", by: "a16z Crypto" },
    { name: "How to Pitch Like a Pro", by: "a16z" },
    { name: "Influencer Marketing Strategy", by: "LinkedIn Learning" },
    { name: "Cold Outreach for Closers", by: "Sales Impact Academy" },
    { name: "KOL & Creator Economy Masterclass", by: "Nas Academy" },
  ],
};
