export type HubFAQ = { q: string; a: string };

/**
 * ROO-275: an optional, dated block of compare links under its own H2 on a hub.
 * Blocks add no FAQs and no schema. Links still pass the live-slug gate on render.
 */
export type HubLineupBlock = {
  id: string;
  heading: string;
  intro: string;
  updated: string;
  links: { slug: string; label: string; note: string }[];
  /** Optional links to repo blog articles (static, always-live routes). */
  articles?: { href: `/blog/${string}`; label: string; note: string }[];
  sources: { label: string; url: string }[];
};

export type HubEntry = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  comparisonSlugs: string[];
  faqs: HubFAQ[];
  categoryAnchor: string | null;
  lineupBlocks?: HubLineupBlock[];
};

export const HUB_CONFIG: Record<string, HubEntry> = {
  vpn: {
    slug: "vpn",
    title: "VPN Comparison Hub: NordVPN, ExpressVPN, Surfshark & More Compared (2026)",
    description:
      "Compare top VPNs side-by-side: speed, privacy, streaming unlocks, server count, and price. Updated for 2026 with verified test data on NordVPN, ExpressVPN, Surfshark, ProtonVPN, Mullvad and more.",
    h1: "VPN Comparison Hub (2026)",
    intro:
      "Choosing a VPN in 2026 means weighing five things at once: connection speed, no-logs verification, streaming unlocks (Netflix, BBC iPlayer, Disney+), server-country coverage, and dollars-per-month after the introductory year. The comparisons below put each major VPN side-by-side on those exact axes, with verified speed-test data and audit dates so you can pick the one that fits your specific use case — heavy streaming, privacy-first browsing, or a budget setup for occasional travel. Start with the top three head-to-heads if you're cross-shopping a household plan, or jump to the FAQ at the bottom for quick answers on legality, kill switches, and split tunneling.",
    comparisonSlugs: [
      "nordvpn-vs-surfshark",
      "protonvpn-vs-surfshark",
      "expressvpn-vs-surfshark",
      "expressvpn-vs-nordvpn",
      "protonvpn-vs-mullvad",
    ],
    faqs: [
      {
        q: "What's the most important factor when comparing VPNs in 2026?",
        a: "An independently audited no-logs policy is non-negotiable. After that, prioritize the use case: streaming households need confirmed Netflix/BBC unlocks; remote workers need wide server-country coverage; budget users need transparent renewal pricing (the discounted first-year price often triples on renewal). Connection speed is now table-stakes for top-tier providers and is rarely the deciding factor.",
      },
      {
        q: "Are NordVPN, ExpressVPN, and Surfshark really different?",
        a: "Yes — meaningfully. NordVPN leads on speed (NordLynx/WireGuard) and feature breadth. ExpressVPN has the cleanest UX and the strongest streaming track record, at a premium price. Surfshark is the best-value option with unlimited simultaneous connections, suiting larger households. The head-to-head pages compare them on identical test conditions.",
      },
      {
        q: "Is ProtonVPN better than Mullvad for privacy?",
        a: "Both are privacy-first, but they optimize for different things. Mullvad takes anonymous accounts (no email required, cash-payable) and runs lean on features. ProtonVPN integrates with the broader Proton ecosystem (Mail, Drive) and offers a free tier. For maximum legal-anonymity defense, Mullvad has the edge; for general daily use with strong privacy, ProtonVPN is more flexible.",
      },
      {
        q: "Do VPNs really hide my activity from my ISP?",
        a: "Yes — your ISP sees only encrypted traffic to the VPN server, not the destination websites. They can still see that you're using a VPN. For activities where even VPN-usage visibility matters (some workplaces, restrictive networks), look for VPNs offering obfuscated/stealth servers — covered in each comparison's privacy section.",
      },
      {
        q: "How often should I re-check my VPN comparison?",
        a: "Annually at minimum, and every time your household's needs change (new streaming service, new country added to your travel itinerary). VPN providers update their server networks monthly and run promotional pricing seasonally — the comparisons on this hub are refreshed quarterly with fresh test data and current renewal pricing.",
      },
    ],
    categoryAnchor: "software/vpn-security",
  },

  "course-platforms": {
    slug: "course-platforms",
    title: "Course Platform Comparison: Teachable vs Thinkific vs Kajabi (December 2026)",
    description:
      "Compare online course platforms side by side: Teachable, Thinkific and Kajabi plan prices, transaction fees, course limits and trials, from each company's December 2026 pricing.",
    h1: "Course Platform Comparison Hub (2026)",
    intro:
      "Choosing a course platform comes down to three numbers: the plan price, the fee taken from each sale, and the limit that will push you up a plan. Teachable prices by products and charges 7.5% per sale on its $29 Starter plan, but nothing on Builder at $69 a month billed annually. Thinkific gives unlimited courses on every plan from $82 a month billed annually. Kajabi starts at $143 a month billed annually and includes unlimited marketing email, landing pages and funnels, capped by contacts. Prices on this hub are US list prices read from each company in December 2026; check them again before you buy.",
    comparisonSlugs: [
      "teachable-vs-thinkific",
      "kajabi-vs-teachable",
      "kajabi-vs-thinkific",
    ],
    lineupBlocks: [
      {
        id: "course-platform-cost",
        heading: "What each platform costs at your sales level",
        intro:
          "Yearly cost of Teachable, Thinkific and Kajabi entry plans at $300 to $10,000 a month in course sales, with transaction fees and the limits that force an upgrade.",
        updated: "2026-12-20",
        links: [],
        articles: [
          {
            href: "/blog/teachable-vs-thinkific-vs-kajabi-cost",
            label: "Teachable vs Thinkific vs Kajabi: what each costs at your sales level",
            note: "Teachable Builder is the cheapest fee-free plan; Thinkific wins past 10 courses.",
          },
        ],
        sources: [
          { label: "Teachable: plans and pricing", url: "https://teachable.com/pricing/comparison/" },
          { label: "Thinkific: pricing", url: "https://www.thinkific.com/pricing/" },
          { label: "Kajabi: pricing", url: "https://kajabi.com/pricing" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the cheapest course platform with no transaction fee?",
        a: "Of Teachable, Thinkific and Kajabi, Teachable Builder is the cheapest plan with no fee on sales: $69 a month billed annually for 10 products and 1 admin, as of December 2026. Thinkific Start is $82 with unlimited courses, and Kajabi Basic is $143 with 5 products.",
      },
      {
        q: "Does Teachable charge transaction fees?",
        a: "Only on Starter ($29 a month billed annually), which takes 7.5% of each sale. Builder and Growth charge 0%. Card processing through Teachable Payments is 2.9% + 30 cents for a US card.",
      },
      {
        q: "Which course platform allows unlimited courses?",
        a: "Thinkific allows unlimited courses on Start, Grow and Expand. Kajabi allows unlimited products only on Pro ($399 a month billed annually); Teachable allows 5, 10 or 50 products by plan.",
      },
      {
        q: "Is Kajabi worth the extra cost over Teachable or Thinkific?",
        a: "Kajabi Basic costs $888 a year more than Teachable Builder and $732 more than Thinkific Start on annual billing. It includes unlimited marketing emails, landing pages, funnels and a website, so it can pay off if it replaces a separate email tool and website.",
      },
      {
        q: "Which course platform has the longest free trial?",
        a: "Thinkific, with 30 days. Kajabi offers 14 days and Teachable 7 days. None of the three lists a free plan.",
      },
    ],
    categoryAnchor: "software/course-platforms",
  },

  "newsletter-platforms": {
    slug: "newsletter-platforms",
    title: "Newsletter Platform Comparison: beehiiv, Substack, Ghost & Kit (December 2026)",
    description:
      "Compare newsletter platforms side by side: beehiiv vs Substack, Ghost vs Substack and Kit vs Mailchimp, with fees on paid subscriptions and free plan limits from December 2026.",
    h1: "Newsletter Platform Comparison Hub (2026)",
    intro:
      "Picking a newsletter platform comes down to two questions: will readers pay, and how big will the list get. Substack is free to publish and takes 10% of paid revenue. beehiiv and Ghost(Pro) take 0% of paid revenue and charge a monthly fee instead: beehiiv Lite is $49 a month billed yearly and Ghost(Pro) Publisher $29, both at 1,000 subscribers. Kit is free up to 10,000 subscribers, and Mailchimp's free plan stops at 250 contacts. Prices on this hub were read from each company in December 2026; check them again at your list size before you move.",
    comparisonSlugs: [
      "beehiiv-vs-substack",
      "ghost-vs-substack",
      "mailchimp-vs-convertkit",
    ],
    lineupBlocks: [
      {
        id: "newsletter-platform-costs",
        heading: "What a newsletter platform costs at your size",
        intro:
          "Yearly cost of Substack, beehiiv, Ghost(Pro) and Kit at 1,000 subscribers and $0 to $5,000 a month in paid revenue.",
        updated: "2026-12-21",
        links: [],
        articles: [
          {
            href: "/blog/newsletter-platform-costs-beehiiv-substack-ghost-kit",
            label: "Best newsletter platform: what beehiiv, Substack, Ghost and Kit cost",
            note: "Substack's 10% cut loses to Ghost past about $290 a month and to beehiiv past about $490.",
          },
        ],
        sources: [
          { label: "beehiiv: pricing", url: "https://www.beehiiv.com/pricing" },
          { label: "Ghost: Ghost(Pro) pricing", url: "https://ghost.org/pricing" },
          { label: "Kit: plans", url: "https://kit.com/plans" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which newsletter platform is cheapest?",
        a: "For a free newsletter, Substack (free at any size) and Kit (free up to 10,000 subscribers). For a paid newsletter, Substack's 10% cut costs more than Ghost(Pro) Publisher ($29 a month billed yearly) once paid revenue passes about $290 a month, and more than beehiiv Lite ($49) past about $490, at the 1,000-subscriber tier.",
      },
      {
        q: "How much does Substack take?",
        a: "Substack takes 10% of paid subscription revenue, and Stripe charges a card fee and a billing fee. Publishing a free newsletter on Substack costs nothing.",
      },
      {
        q: "Does beehiiv or Ghost take a percentage of paid subscriptions?",
        a: "No. beehiiv and Ghost(Pro) both take 0% of paid subscription revenue; card processing fees still apply. beehiiv needs Lite and Ghost needs Publisher for paid subscriptions.",
      },
      {
        q: "Is Kit or Mailchimp better for a newsletter?",
        a: "Kit for most newsletters: its free plan covers up to 10,000 subscribers with no sending limit and supports paid newsletters. Mailchimp's free plan stops at 250 contacts and 500 sends a month.",
      },
      {
        q: "Which newsletter platforms have a free plan?",
        a: "Substack is free to publish at any size, Kit is free up to 10,000 subscribers, beehiiv is free up to 2,500 subscribers and Mailchimp up to 250 contacts. Ghost(Pro) starts at $18 a month billed yearly.",
      },
    ],
    categoryAnchor: "software/course-platforms",
  },

  "llc-formation": {
    slug: "llc-formation",
    title: "LLC Formation Services Compared: ZenBusiness, LegalZoom, Northwest & Bizee (December 2026)",
    description:
      "Compare LLC formation services side by side: package prices, registered agent costs and three-year totals for ZenBusiness, LegalZoom, Northwest Registered Agent and Bizee, December 2026.",
    h1: "LLC Formation Service Comparison Hub (2026)",
    intro:
      "Forming an LLC costs your state's filing fee plus whatever a service adds. ZenBusiness, LegalZoom and Bizee all list a $0 basic filing and Northwest charges $39, but the real difference is the registered agent: $125 a year at Northwest after a free first year, $149 at Bizee after a free first year, $199 at ZenBusiness after a $99 first year, and $249 a year at LegalZoom. Prices on this hub are list prices read from each company in December 2026, before state fees.",
    comparisonSlugs: [
      "legalzoom-vs-zenbusiness",
      "northwest-registered-agent-vs-zenbusiness",
      "bizee-vs-zenbusiness",
    ],
    lineupBlocks: [
      {
        id: "llc-formation-cost",
        heading: "What it really costs to form an LLC",
        intro:
          "State fees in California, Florida and Texas, what each service adds, and three-year totals with a registered agent.",
        updated: "2026-12-22",
        links: [],
        articles: [
          {
            href: "/blog/how-much-does-it-cost-to-form-an-llc",
            label: "How much does it cost to form an LLC?",
            note: "State fee from $70 to $300, plus $0 to $299 for a service and $125 to $249 a year for an agent.",
          },
        ],
        sources: [
          { label: "ZenBusiness: LLC pricing", url: "https://www.zenbusiness.com/llc-pricing-plans/" },
          { label: "Northwest Registered Agent: formation", url: "https://www.northwestregisteredagent.com/formation" },
          { label: "Bizee: LLC pricing", url: "https://bizee.com/llc/pricing" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which LLC formation service is cheapest?",
        a: "With a registered agent, Bizee Basic is cheapest in year one ($0 plus state fee) and Northwest Registered Agent over three years ($39, then $125 a year), as of December 2026. Without an agent, ZenBusiness Starter, LegalZoom Basic and Bizee Basic all file for $0 plus your state's fee.",
      },
      {
        q: "How much does a registered agent cost?",
        a: "Northwest: free for the first year, then $125 a year. Bizee: free for the first year, then $149. ZenBusiness: $99 for the first year, then $199. LegalZoom: $249 a year.",
      },
      {
        q: "Is LegalZoom worth it for an LLC?",
        a: "Mainly if you want an attorney to review your formation, which LegalZoom's Expert Service ($299 plus state fee) includes. Its registered agent is the most expensive of the four at $249 a year, and its Managed and Expert packages continue at $49 or $99 a month after 30 days unless you cancel.",
      },
      {
        q: "Do I need to pay for an EIN?",
        a: "No. The IRS issues EINs free online. Formation services include one in some packages or sell it as a $70 to $99 add-on.",
      },
      {
        q: "Do formation services include the state fee?",
        a: "No. All four add your state's filing fee, which is the same whichever service you use: for example $70 in California, $125 in Florida and $300 in Texas.",
      },
    ],
    categoryAnchor: "software/business-formation",
  },

  "language-learning": {
    slug: "language-learning",
    title: "Language Learning Apps Compared: Duolingo, Babbel & Rosetta Stone (December 2026)",
    description:
      "Compare language learning apps side by side: prices, free options, lifetime plans, languages and teaching method for Duolingo, Babbel and Rosetta Stone, December 2026.",
    h1: "Language Learning App Comparison Hub (2026)",
    intro:
      "Duolingo's courses are free, Babbel is $107.40 a year for one language or $299.99 once for all 14, and Rosetta Stone is $159 a year with all 25 of its languages included. The bigger difference is how each one teaches: short game-style practice, structured lessons that explain the grammar, or immersion from the first lesson. Prices on this hub are list prices read from each company in December 2026.",
    comparisonSlugs: [
      "duolingo-vs-babbel",
      "babbel-vs-rosetta-stone",
      "duolingo-vs-rosetta-stone",
    ],
    lineupBlocks: [
      {
        id: "babbel-cost",
        heading: "What Babbel really costs",
        intro: "Babbel's plans, when the lifetime plan pays off, and how its price compares with Rosetta Stone and Duolingo.",
        updated: "2026-12-24",
        links: [],
        articles: [
          {
            href: "/blog/how-much-does-babbel-cost",
            label: "How much does Babbel cost?",
            note: "$107.40 a year or $299.99 lifetime; lifetime comes out ahead in the third year.",
          },
        ],
        sources: [
          { label: "Babbel: Babbel review", url: "https://www.babbel.com/babbel-review" },
          { label: "Rosetta Stone: Plans and pricing", url: "https://www.rosettastone.com/buy" },
          { label: "Duolingo Blog: Is Duolingo free?", url: "https://blog.duolingo.com/is-duolingo-free/" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which language learning app is cheapest?",
        a: "Duolingo, because every course is free. Among paid plans, Babbel's 12-month plan ($107.40) costs less than Rosetta Stone's yearly plan ($159), as of December 2026.",
      },
      {
        q: "Which app has the most languages?",
        a: "Of these three, Rosetta Stone teaches 25 languages and includes all of them in every plan. Babbel teaches 14, and its $299.99 lifetime plan covers all of them. Duolingo offers many courses and also teaches chess.",
      },
      {
        q: "Which app explains grammar best?",
        a: "Babbel's lessons break down each new grammar rule as it comes up. Rosetta Stone teaches by immersion, and Duolingo mainly through practice, with explanations of your mistakes on Duolingo Max.",
      },
      {
        q: "Do any of these apps have a lifetime plan?",
        a: "Babbel sells lifetime access to all its languages for $299.99 once. Rosetta Stone also offers a lifetime plan but doesn't publish its price on its plans page. Duolingo has no lifetime plan.",
      },
      {
        q: "Can I try them before paying?",
        a: "Yes. Duolingo's courses are free, Babbel's first lesson is free in every language, and Rosetta Stone lets you try a lesson.",
      },
    ],
    categoryAnchor: "software/language-learning",
  },

  "website-builders": {
    slug: "website-builders",
    title: "Website Builders Compared: Hostinger, Wix, Squarespace & Shopify (December 2026)",
    description:
      "Compare website builders on yearly cost, store plans and sales fees: Hostinger AI Builder, Wix, Squarespace, Shopify and WooCommerce, with December 2026 prices.",
    h1: "Website Builder Comparison Hub (2026)",
    intro:
      "Two numbers decide most website builder choices: what a year costs, and what the builder takes from each sale. A simple site is $204 a year on Wix Light and $228 on Squarespace Basic, while Hostinger Premium is $143.52 for four years and then renews at $10.99 a month. For a store, plan on $348 a year for Wix Core, Squarespace Core or Shopify Basic, or $59.88 for the first year on Hostinger Unlimited. These are US list prices from December 2026, before tax.",
    comparisonSlugs: [
      "hostinger-vs-wix",
      "hostinger-vs-squarespace",
      "hostinger-vs-shopify",
      "hostinger-vs-lovable",
      "shopify-vs-woocommerce",
    ],
    faqs: [
      {
        q: "Which website builder is cheapest?",
        a: "Wix has a free plan with Wix branding. Without branding, Hostinger Premium costs least: $143.52 for four years with hosting and a first-year domain. You pay it all up front, and it renews at $10.99 a month.",
      },
      {
        q: "Which website builders charge a fee on sales?",
        a: "Squarespace Basic takes 2% of physical sales and 7% of digital ones. Shopify takes 0.6% to 2% if you don't use Shopify Payments. Hostinger and Wix take no platform fee. Card processing is extra everywhere.",
      },
      {
        q: "Which builder is best for an online store?",
        a: "Shopify if you sell every day or in person. Hostinger Unlimited if the store is small and price matters most. WooCommerce if you already use WordPress and don't mind running updates yourself.",
      },
      {
        q: "Can I move my website to another builder later?",
        a: "Usually you keep the domain and text, and rebuild the design. Hostinger's AI Builder lets you download the code, and WordPress sites can move between hosts.",
      },
      {
        q: "Are AI website builders any good?",
        a: "They're good at a first draft. Hostinger, Wix and Squarespace can all make a site from a short description, and you then edit it. Look at how many AI requests your plan includes before you rely on them.",
      },
    ],
    categoryAnchor: "software/website-builders",
  },

  "ai-app-builders": {
    slug: "ai-app-builders",
    title: "AI App Builders Compared: Lovable, Base44 & Hostinger AI Builder (December 2026)",
    description:
      "Compare AI app builders on price, credits, hosting and code export: Lovable, Base44 and Hostinger AI Builder (formerly Horizons), with December 2026 prices.",
    h1: "AI App Builder Comparison Hub (2026)",
    intro:
      "AI app builders turn a description into a working website or web app, and they charge in credits. The monthly price tells you little until you know what a credit covers. Lovable Pro is $25 a month for 100 credits that also pay for hosting. Base44 Starter is $20 a month, with one allowance for building and another for your app's users. Hostinger's AI Builder, formerly Horizons, starts at $2.99 a month on a four-year plan with hosting included and 250 credits given once. Prices are from December 2026, before tax.",
    comparisonSlugs: ["base44-vs-lovable", "hostinger-vs-lovable"],
    faqs: [
      {
        q: "Which AI app builder is cheapest?",
        a: "Hostinger's AI Builder, from $2.99 a month if you pay $143.52 for 48 months, with hosting included. By the month, Base44 Starter is $20 and Lovable Pro $25.",
      },
      {
        q: "Can I build an app with AI for free?",
        a: "Yes, a small one. Lovable gives up to 30 build credits a month and Base44 25 message credits. Hostinger gives new users 500 credits once. Your own domain needs a paid plan.",
      },
      {
        q: "What happens when I run out of credits?",
        a: "You can't make more AI changes until you buy credits or they renew. On Lovable, apps that use its built-in backend also pause. On Hostinger, a published site stays online while your hosting is paid.",
      },
      {
        q: "Do I own the code?",
        a: "All three let you take it with you. Lovable syncs to Git on every plan, Base44 lists GitHub from Builder, and Hostinger lets you download the source in Agentic mode on paid plans.",
      },
      {
        q: "Which one should a small business pick?",
        a: "For a website, booking page or simple shop, Hostinger costs least to keep online. For an internal tool or customer portal that will keep changing, Base44 or Lovable give you new credits every month.",
      },
    ],
    categoryAnchor: "software/ai-tools",
  },

  "budgeting-apps": {
    slug: "budgeting-apps",
    title: "Budgeting Apps Compared: YNAB, Monarch, Copilot & Rocket Money (December 2026)",
    description:
      "Compare budgeting apps side by side: yearly and monthly prices, free trials, devices and partner sharing for YNAB, Monarch Money, Copilot and Rocket Money, December 2026.",
    h1: "Budgeting App Comparison Hub (2026)",
    intro:
      "Most budgeting apps cost $80 to $110 a year if you pay yearly. Monarch Core is $99.99, YNAB and Copilot are $109, and EveryDollar Premium is $79.99, while Rocket Money has a free plan and a Premium tier where you choose a price, typically $7 to $14 a month. The bigger differences are how each one budgets, which devices it runs on and who can share it. Prices on this hub are list prices read from each company in December 2026, before tax.",
    comparisonSlugs: [
      "ynab-vs-monarch-money",
      "monarch-money-vs-rocket-money",
      "monarch-money-vs-copilot-money",
    ],
    lineupBlocks: [
      {
        id: "budgeting-app-costs",
        heading: "What budgeting apps really cost",
        intro:
          "Yearly and monthly prices, free trials, and what twelve monthly payments add up to for YNAB, Monarch, Copilot, Rocket Money and EveryDollar.",
        updated: "2026-12-23",
        links: [],
        articles: [
          {
            href: "/blog/how-much-do-budgeting-apps-cost",
            label: "How much do budgeting apps cost?",
            note: "Free to $199.99 a year; paying monthly costs about $180 a year at YNAB or Monarch.",
          },
        ],
        sources: [
          { label: "YNAB: Pricing", url: "https://www.ynab.com/pricing" },
          { label: "Monarch: Pricing", url: "https://www.monarch.com/pricing" },
          { label: "Copilot Money: Pricing", url: "https://copilot.money/pricing/" },
          { label: "Rocket Money: How much does Rocket Money cost?", url: "https://www.rocketmoney.com/learn/personal-finance/how-much-does-rocket-money-cost" },
        ],
      },
    ],
    faqs: [
      {
        q: "Which budgeting app is cheapest?",
        a: "Rocket Money's free plan costs nothing. Among paid plans billed yearly, EveryDollar Premium ($79.99) and Monarch Core ($99.99) cost the least, then YNAB and Copilot at $109, as of December 2026.",
      },
      {
        q: "Which budgeting app is best for couples?",
        a: "All four let a partner in. YNAB covers up to six people on one subscription, Copilot up to 3, Monarch adds household members for free, and Rocket Money includes partner sharing on Premium.",
      },
      {
        q: "Which budgeting apps work on Android?",
        a: "YNAB, Monarch and Rocket Money have Android apps. Copilot lists iPhone, iPad, Mac and the web, with no Android app.",
      },
      {
        q: "What is zero-based budgeting?",
        a: "Giving every dollar you have a job before you spend it, until nothing is left unassigned. YNAB is built on it, and EveryDollar uses it too. Monarch offers a looser flex budget instead.",
      },
      {
        q: "Can a budgeting app cancel my subscriptions?",
        a: "Rocket Money Premium has its team cancel subscriptions for you. Monarch and Copilot detect recurring charges so you can cancel them yourself.",
      },
    ],
    categoryAnchor: null,
  },

  "project-management": {
    slug: "project-management",
    title:
      "Project Management Software Comparison: Notion, Asana, ClickUp, Monday & More (2026)",
    description:
      "Compare top project management tools side-by-side: pricing, integrations, workflow flexibility, and team-size fit. Side-by-side pages on Notion, Obsidian, Asana, Monday, ClickUp, Jira, Figma and Canva.",
    h1: "Project Management Software Comparison Hub (2026)",
    intro:
      "The right project management tool depends on three variables: how your team thinks (lists vs boards vs docs), how big your team is (5 vs 50 vs 500), and how much you're willing to pay per seat after the free tier runs out. Notion and Obsidian both flex on flexibility, Monday and Asana win on team coordination at scale, ClickUp and Jira lean engineering-heavy, and Figma and Canva have quietly become collaboration tools in their own right. The comparisons below put each pair head-to-head on pricing, learning curve, integrations, and workflow patterns — pick the comparison that matches the two tools you're already cross-shopping, or scan the FAQ for category-level decisions like \"Notion vs traditional PM\" and \"free tier limits in 2026.\"",
    comparisonSlugs: [
      "notion-vs-obsidian",
      "monday-vs-asana",
      "clickup-vs-jira",
      "figma-vs-canva",
    ],
    faqs: [
      {
        q: "What's the best project management software for a small team in 2026?",
        a: "For teams under 10 with mixed roles (eng + design + ops), Notion strikes the best balance of flexibility, free-tier generosity, and learning curve. Engineering-heavy teams should default to Linear or Jira; design-heavy teams to Figma's project features or ClickUp. The Notion vs Obsidian comparison is the right starting point if you also need a knowledge base.",
      },
      {
        q: "Notion vs Obsidian — which is better for projects?",
        a: "Notion wins on multi-player projects: real-time collaboration, databases, and team permissions are first-class. Obsidian wins on personal knowledge management and offline-first workflows — its plugins make it more powerful for solo deep work. Use Notion if more than one person edits the same project; use Obsidian if you're optimizing for individual thinking.",
      },
      {
        q: "Is ClickUp really better than Jira?",
        a: "It depends on the workload. Jira is purpose-built for engineering ticketing with deep agile reporting and Atlassian-stack integrations — it's hard to beat for sprint-heavy teams. ClickUp is broader: it covers PM, docs, goals, and chat in one workspace, which appeals to non-engineering teams. The comparison page breaks down where each one's reporting and automation surface area diverges.",
      },
      {
        q: "Are Figma and Canva project management tools?",
        a: "Increasingly, yes. Figma's project organization, dev-mode handoff, and Figjam whiteboarding turn it into a design-team workflow tool. Canva's brand-kit and team templates, plus the addition of AI-assisted scheduling, push it from \"design tool\" toward marketing-team coordination. Neither replaces a true PM tool for engineering, but for cross-functional creative teams the Figma vs Canva comparison is now a real decision.",
      },
      {
        q: "Should I switch project management tools mid-project?",
        a: "Generally no — the switching cost (data migration, team retraining, integration rebuilds) almost always exceeds the marginal productivity gain. The exception is when your current tool's pricing scales unfavorably as you grow (common with per-seat tools). The individual comparison pages have a \"migration friction\" section calling out which tool's exports are clean and which lock you in.",
      },
    ],
    categoryAnchor: "software/productivity",
  },

  "phone-laptop": {
    slug: "phone-laptop",
    title:
      "Phone & Laptop Comparison Hub: iPhone, Samsung, Pixel, MacBook & More (2026)",
    description:
      "Side-by-side phone and laptop comparisons with verified specs and 2026 pricing. Cross-shop iPhone 16 Pro vs Galaxy S25 Ultra, MacBook Air vs Dell XPS, and more — pick the right device, not just the popular one.",
    h1: "Phone & Laptop Comparison Hub (2026)",
    intro:
      "Phones and laptops are the two highest-stakes consumer-tech buys most people make in a year — and both are dominated by a handful of head-to-head decisions: iPhone vs Samsung Galaxy at the top end, Pixel vs the rest in the value tier, and MacBook vs Windows ultrabook in laptops. The comparisons below put the actual flagships side-by-side on the things that decide a purchase: chipset performance, camera output (with sample shots), battery life under real workloads, and 2026 retail pricing. Cross-shopping iPhone 16 Pro and Galaxy S25 Ultra is the most-searched device decision of the year — start there if you haven't picked an OS, or jump to the laptop comparisons if you've already locked your phone choice.",
    comparisonSlugs: [
      "iphone-16-pro-vs-samsung-galaxy-s25-ultra",
      "iphone-17-vs-pixel-10",
      "galaxy-s26-vs-iphone-17",
      "macbook-air-vs-dell-xps",
      "iphone-16-pro-vs-iphone-16-pro-max",
      "samsung-galaxy-s25-ultra-vs-galaxy-s25-plus",
    ],
    lineupBlocks: [
      {
        id: "iphone-2026-lineup",
        heading: "iPhone 2026 lineup: 17 Pro Max, 18 Pro Max and iPhone Duo",
        intro:
          "Apple announced iPhone 18 Pro, iPhone 18 Pro Max and iPhone Duo, its first foldable iPhone, on September 9, 2026. iPhone 18 Pro and iPhone 18 Pro Max went on sale on September 18, 2026, and iPhone Duo goes on sale on October 23, 2026. These comparisons put the 2026 Pro models next to last year's iPhone 17 Pro and iPhone 17 Pro Max.",
        updated: "2026-10-19",
        links: [
          {
            slug: "iphone-17-pro-max-vs-iphone-18-pro-max",
            label: "iPhone 17 Pro Max vs iPhone 18 Pro Max",
            note: "The 6.9-inch Pro Max, one generation apart.",
          },
          {
            slug: "iphone-17-pro-vs-iphone-18-pro",
            label: "iPhone 17 Pro vs iPhone 18 Pro",
            note: "The 6.3-inch Pro, one generation apart.",
          },
          {
            slug: "iphone-17-pro-vs-pro-max",
            label: "iPhone 17 Pro vs iPhone 17 Pro Max",
            note: "Last year's two Pro sizes side by side.",
          },
          {
            slug: "iphone-18-pro-vs-iphone-18-pro-max",
            label: "iPhone 18 Pro vs iPhone 18 Pro Max",
            note: "This year's two Pro sizes side by side.",
          },
        ],
        articles: [
          {
            href: "/blog/iphone-duo-features",
            label: "iPhone Duo features",
            note: "Apple's first foldable iPhone, from Apple's specs.",
          },
        ],
        sources: [
          {
            label: "Apple Newsroom: Apple debuts iPhone 18 Pro and iPhone 18 Pro Max (September 9, 2026)",
            url: "https://www.apple.com/newsroom/2026/09/apple-debuts-iphone-18-pro-and-iphone-18-pro-max/",
          },
          {
            label: "Apple Newsroom: Apple unveils iPhone Duo (September 9, 2026)",
            url: "https://www.apple.com/newsroom/2026/09/apple-unveils-iphone-duo/",
          },
        ],
      },
    ],
    faqs: [
      {
        q: "iPhone 16 Pro vs Galaxy S25 Ultra — which should I buy in 2026?",
        a: "Galaxy S25 Ultra wins on hardware-spec-sheet (200MP camera, S Pen, more RAM); iPhone 16 Pro wins on software polish, ecosystem lock-in, and resale value. If you're already deep in iMessage / FaceTime / AirPods, switching costs probably outweigh the spec gap. If you're cross-shopping fresh, the head-to-head comparison page breaks down the camera output and battery results from a same-day shoot.",
      },
      {
        q: "Is the Pixel 10 actually competitive with iPhone 17 in 2026?",
        a: "Yes — and Google's pricing pressure is forcing Apple to defend the mid-tier. Pixel 10 leads on AI-assisted features (Magic Editor, real-time translation, on-device Gemini) and pure Android experience. iPhone 17 still leads on app-store quality, tighter hardware-software integration, and long-term iOS support. The iPhone 17 vs Pixel 10 comparison covers both.",
      },
      {
        q: "Do I need the Pro Max / Ultra model?",
        a: "Usually no. The Pro Max and Ultra trims are battery + camera-zoom upgrades over the standard Pro / S25+ — meaningful only if you photograph distant subjects (sports, wildlife, concerts) or run heavy battery loads (gaming, video shoots). For 90% of buyers, the standard Pro size delivers the same software and chipset for $200-300 less. The intra-line comparisons (iPhone 16 Pro vs Pro Max, S25 Ultra vs S25+) quantify what you actually gain.",
      },
      {
        q: "MacBook Air or Dell XPS for general work in 2026?",
        a: "MacBook Air M4 has the better battery life, silent fanless operation, and macOS reliability. Dell XPS 15 has the higher peak performance for compute-heavy tasks and a wider port selection. Cross-platform users (people who need Windows for one specific tool) should pick XPS; everyone else, MacBook Air. The comparison page has same-task benchmarks for both.",
      },
      {
        q: "How often should I refresh phone vs laptop comparisons?",
        a: "Phone comparisons get stale fast — refresh quarterly because firmware updates, AI feature rollouts, and price drops shift verdicts. Laptop comparisons hold longer (annual refresh is fine) because hardware cycles are slower. The dates in each comparison's TL;DR table show last verified — anything older than 6 months in the phone cluster is being prioritized for refresh.",
      },
    ],
    categoryAnchor: null,
  },
};
