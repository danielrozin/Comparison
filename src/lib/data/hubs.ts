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

  "email-hosting": {
    slug: "email-hosting",
    title: "Email Hosting Comparison: Google Workspace, Microsoft 365, Zoho, Proton & Gmail (2026)",
    description:
      "Compare email hosting and inboxes side by side: Google Workspace vs Microsoft 365, Zoho Mail, Proton Mail, Fastmail, Outlook and Gmail. December 2026 prices from official pages.",
    h1: "Email Hosting Comparison Hub (2026)",
    intro:
      "Picking an email service comes down to three questions: do you need an address on your own domain, how much do you want to pay per mailbox, and how much privacy do you need. Google Workspace and Microsoft 365 both list $7, $14 and $22 per user per month on annual plans, and differ on apps and storage. Zoho Mail is the low-cost route, with a free plan for up to 5 users on one domain and paid mailboxes from $1 per user per month billed yearly. Proton Mail encrypts your inbox with zero-access encryption, and Fastmail gives 60 GB with custom domains for $5 a month billed yearly. Prices on this hub are US list prices read from each provider in December 2026; check them again before you buy.",
    comparisonSlugs: [
      "google-workspace-vs-microsoft-365",
      "zoho-mail-vs-google-workspace",
      "outlook-vs-gmail",
      "proton-mail-vs-gmail",
      "fastmail-vs-proton-mail",
      "google-workspace-vs-hostinger-email",
    ],
    faqs: [
      {
        q: "What is the cheapest business email with my own domain?",
        a: "Zoho Mail Free covers up to 5 users with 5 GB each on one custom domain, without IMAP, POP or ActiveSync. Zoho Mail Lite costs $1 per user per month billed yearly. Google Workspace Business Starter and Microsoft 365 Business Basic both cost $7 per user per month on an annual plan, as of December 2026.",
      },
      {
        q: "Google Workspace or Microsoft 365 for a small business?",
        a: "Both list the same prices: $7, $14 or $22 per user per month on annual plans. Microsoft 365 gives every business plan a 100 GB mailbox and 1 TB of OneDrive and adds desktop Office apps from Business Standard. Google Workspace is browser-first and pools 30 GB, 2 TB or 5 TB per user by plan.",
      },
      {
        q: "Is Gmail or Outlook better for a free personal account?",
        a: "Outlook.com gives a 15 GB mailbox kept apart from 5 GB of OneDrive. Gmail's free 15 GB is shared with Google Drive and Google Photos. Gmail suits Android and Google Docs users; Outlook suits Windows and Office users.",
      },
      {
        q: "Which email service is the most private?",
        a: "Proton Mail stores mail with zero-access encryption and end-to-end encrypts mail between Proton users, though subject lines are not end-to-end encrypted. Fastmail encrypts mail in transit and at rest but says it does not offer end-to-end encryption in its own apps.",
      },
      {
        q: "Do I need an office suite with my email?",
        a: "Not always. Google Workspace and Microsoft 365 bundle email with documents, storage and video meetings. Zoho Mail Lite, Fastmail and Proton Mail Plus are email-first and cost less per mailbox. Zoho Workplace adds office apps to Zoho Mail from $3 per user per month billed yearly.",
      },
    ],
    categoryAnchor: "software/email-hosting",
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

  "web-hosting": {
    slug: "web-hosting",
    title: "Web Hosting Compared: Hostinger, Bluehost, GoDaddy & More (December 2026)",
    description:
      "Compare web hosts on what you really pay: first-term totals, renewal prices, backups, website limits and support for Hostinger, Bluehost, GoDaddy, SiteGround, Namecheap and Cloudways.",
    h1: "Web Hosting Comparison Hub (2026)",
    intro:
      "The advertised monthly price of web hosting lasts one term, and you usually pay that whole term up front. After it, Namecheap Stellar renews at $55.88 a year, Hostinger Premium at $10.99 a month, Bluehost Starter at $13.79 and SiteGround StartUp at $17.99. Cloudways starts higher, at $14 a month, but bills monthly and has no first-term discount to lose. All prices here are US list prices from December 2026, before tax.",
    comparisonSlugs: [
      "bluehost-vs-hostinger",
      "godaddy-vs-hostinger",
      "hostinger-vs-siteground",
      "cloudways-vs-hostinger",
      "hostinger-vs-namecheap",
    ],
    faqs: [
      {
        q: "Which web host is cheapest?",
        a: "For the first term, Hostinger Premium: $95.52 covers 48 months and 3 websites, a sale price. For the lowest renewal, Namecheap Stellar at $55.88 a year, also with 3 websites. For a single year, SiteGround StartUp and Hostinger Unlimited both cost $35.88, then renew at $17.99 and $16.99 a month.",
      },
      {
        q: "Why does web hosting cost more when it renews?",
        a: "The advertised price is a discount on your first term. Bluehost Starter goes from $4.99 to $13.79 a month on a 12-month plan, and Hostinger Premium from $1.99 to $10.99. Compare the renewal price and the length of the first term, not only the headline.",
      },
      {
        q: "Which hosts include daily backups?",
        a: "SiteGround and GoDaddy back up every plan daily. Hostinger does from its Unlimited plan and weekly on Premium. Bluehost's shared plans are backed up weekly.",
      },
      {
        q: "Which hosts have phone support?",
        a: "SiteGround and GoDaddy on every shared plan, and Bluehost from its Business plan. Hostinger and Namecheap have no phone support.",
      },
      {
        q: "When do I need managed cloud hosting instead?",
        a: "When a store or client site keeps reaching its plan's limits, or downtime costs you sales. Cloudways gives you your own cloud server from $14 a month without having to run it yourself.",
      },
    ],
    categoryAnchor: "software/hosting-domains",
  },

  "domain-registrars": {
    slug: "domain-registrars",
    title: "Domain Registrars Compared: Hostinger, Namecheap, GoDaddy & Cloudflare (December 2026)",
    description:
      "Compare what a .com really costs to register and renew at Hostinger, Namecheap, GoDaddy and Cloudflare, with three-year totals and privacy, December 2026.",
    h1: "Domain Registrar Comparison Hub (2026)",
    intro:
      "A one-cent domain is a first-year price. What you pay every year after is the renewal: $10.97 for a .com at Cloudflare, $19.98 at Namecheap, $19.99 at Hostinger and $22.99 at GoDaddy. Verisign, which runs .com, raised its wholesale fee to $10.97 on 1 November 2026, so older price lists are out of date. Prices are before tax and the $0.20 yearly ICANN fee.",
    comparisonSlugs: ["hostinger-vs-namecheap", "cloudflare-vs-hostinger", "godaddy-vs-hostinger"],
    faqs: [
      {
        q: "Which registrar is cheapest for a .com?",
        a: "Cloudflare, if you keep the domain: it charges the registry's price, $10.97 a year. For the first three years, Hostinger costs $39.99 in total and Cloudflare $32.91, before the ICANN fee.",
      },
      {
        q: "Is a $0.01 domain really one cent?",
        a: "Only for the first year. Hostinger's offer needs a three-year purchase that comes to $39.99, and the domain then renews at $19.99 a year.",
      },
      {
        q: "Do I have to pay for WHOIS privacy?",
        a: "Not at these four. Hostinger, Namecheap, GoDaddy and Cloudflare include it on eligible domains.",
      },
      {
        q: "Should I buy my domain and hosting from the same company?",
        a: "It's simpler, and hosts such as Hostinger include a domain free for the first year. Keeping them apart makes it easier to change hosts later, and can cost less when the domain renews.",
      },
      {
        q: "Can I move my domain later?",
        a: "Yes. You can transfer a domain to another registrar, but usually not within 60 days of registering or transferring it. A transfer normally adds a year to the registration.",
      },
    ],
    categoryAnchor: "software/hosting-domains",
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
      "Two numbers decide most website builder choices: what a year costs, and what the builder takes from each sale. A simple site is $204 a year on Wix Light and $228 on Squarespace Basic, while Hostinger Premium is $95.52 for four years, a sale price, and then renews at $10.99 a month. For a store, plan on $348 a year for Wix Core, Squarespace Core or Shopify Basic, or $35.88 for the first year on Hostinger Unlimited. These are US list prices from December 2026, before tax.",
    comparisonSlugs: [
      "squarespace-vs-wix",
      "hostinger-vs-wix",
      "hostinger-vs-squarespace",
      "hostinger-vs-shopify",
      "hostinger-vs-lovable",
      "shopify-vs-woocommerce",
    ],
    faqs: [
      {
        q: "Which website builder is cheapest?",
        a: "Wix has a free plan with Wix branding. Without branding, Hostinger Premium costs least: $95.52 for four years with hosting and a first-year domain. You pay it all up front, and it renews at $10.99 a month.",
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
      "ynab-vs-everydollar",
      "ynab-vs-rocket-money",
      "copilot-money-vs-ynab",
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
          {
            href: "/blog/zero-based-budgeting-apps",
            label: "Zero-based budgeting apps: YNAB, EveryDollar and the alternatives",
            note: "YNAB $109 a year or EveryDollar free by hand; when a flex budget fits better.",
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
        a: "Rocket Money's free plan and EveryDollar's free version cost nothing; EveryDollar's has you enter transactions yourself. Among paid plans billed yearly, EveryDollar Premium ($79.99) and Monarch Core ($99.99) cost the least, then YNAB and Copilot at $109, as of December 2026.",
      },
      {
        q: "Which budgeting app is best for couples?",
        a: "All four let a partner in. YNAB covers up to six people on one subscription, Copilot up to 3, Monarch adds household members for free, and Rocket Money includes partner sharing on Premium.",
      },
      {
        q: "Which budgeting apps work on Android?",
        a: "YNAB, Monarch, Rocket Money and EveryDollar have Android apps. Copilot lists iPhone, iPad, Mac and the web, with no Android app.",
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

  "web-browsers": {
    slug: "web-browsers",
    title: "Web Browsers Compared: Arc's Replacements, Chrome, Firefox, Brave & More",
    description:
      "Arc shut down on December 22, 2026. Compare Dia, Vivaldi, Brave, Firefox and Chrome side by side: platforms, ad blocking, AI and tab layouts, from each browser's own site.",
    h1: "Web Browser Comparison Hub",
    intro:
      "The Browser Company shut Arc down for Mac and Windows on December 22, 2026, so many people are choosing a new browser this month. Dia comes from Arc's own team and can import your Spaces while Arc is still installed. Vivaldi and Zen keep tab workspaces without an AI chatbot. Brave and Firefox are free on every platform with tracker blocking, and Chrome now has vertical tabs and split view. Facts on this hub come from each company's own site, read in December 2026.",
    comparisonSlugs: [
      "arc-vs-dia",
      "arc-vs-vivaldi",
      "brave-vs-arc",
      "arc-vs-firefox",
      "arc-vs-google-chrome",
      "brave-vs-chrome",
      "chrome-vs-firefox",
      "chrome-vs-safari",
    ],
    lineupBlocks: [
      {
        id: "after-arc",
        heading: "Arc has shut down: what to use instead",
        intro: "Six replacements for Arc, which stopped working on December 22, 2026, and how to keep your Spaces.",
        updated: "2026-12-27",
        links: [],
        articles: [
          {
            href: "/blog/arc-browser-alternatives",
            label: "Arc has shut down: the best Arc browser alternatives",
            note: "Dia imports your Spaces; Vivaldi and Zen keep workspaces without AI; Brave, Firefox and Chrome for the rest.",
          },
        ],
        sources: [
          { label: "Arc: Thank you for using Arc", url: "https://arc.net/" },
          { label: "Arc Help Center: Arc Sunset, key dates and what to expect", url: "https://resources.arc.net/hc/en-us/articles/44412972248471" },
        ],
      },
    ],
    faqs: [
      {
        q: "Does Arc browser still work?",
        a: "No. The Browser Company shut Arc down for Mac and Windows on December 22, 2026, and it gets no more updates. Arc Search on iPhone still opens as a basic browser.",
      },
      {
        q: "Which browser is closest to Arc?",
        a: "Dia, from the same team. Its setup can import Arc's Spaces, Favorites, pinned tabs and folders while Arc is still installed.",
      },
      {
        q: "Which browsers block ads by default?",
        a: "Brave's Shields block third-party ads and trackers by default, and Vivaldi has a built-in ad and tracker blocker. Firefox blocks ad trackers and fingerprinting.",
      },
      {
        q: "Which browsers have AI built in?",
        a: "Dia is built around AI, Brave has its Leo assistant, and Chrome has Gemini. Vivaldi has said it won't add an AI chatbot or summaries.",
      },
    ],
    categoryAnchor: "software/web-browsers",
  },

  "game-consoles": {
    slug: "game-consoles",
    title: "Game Consoles Compared: PS5, PS5 Pro, Xbox Series X & Series S (December 2026)",
    description:
      "Compare PS5, PS5 Pro, Xbox Series X and Xbox Series S side by side: December 2026 US prices, disc drives, storage, 4K vs 1440p and which console fits you.",
    h1: "Game Console Comparison Hub (2026)",
    intro:
      "New consoles cost $499.99 to $899.99 in the US after Sony raised prices on April 2, 2026 and Xbox on August 1, 2026. The Xbox Series S is the cheapest at $499.99 and aims at 1440p. For a 4K TV, the PS5 is $649.99 with a disc drive, the Xbox Series X $799.99, and the PS5 Pro $899.99 with no drive. Prices on this hub are list prices read from Sony and Microsoft in December 2026.",
    comparisonSlugs: [
      "ps5-vs-ps5-pro",
      "xbox-series-x-vs-xbox-series-s",
      "ps5-vs-xbox-series-x",
      "ps5-pro-vs-xbox-series-x",
      "playstation-plus-vs-xbox-game-pass",
    ],
    lineupBlocks: [
      {
        id: "which-console",
        heading: "PS5 or Xbox: which console to buy",
        intro: "Every PS5 and Xbox at December 2026 prices, with the disc drive, storage and screen each one suits.",
        updated: "2026-12-26",
        links: [],
        articles: [
          {
            href: "/blog/ps5-or-xbox",
            label: "PS5 or Xbox: which console should you buy?",
            note: "From the $499.99 Series S to the $899.99 PS5 Pro, and which fits your TV and budget.",
          },
        ],
        sources: [
          { label: "PlayStation Blog: New price changes (March 27, 2026)", url: "https://blog.playstation.com/2026/03/27/new-price-changes-for-ps5-ps5-pro-and-playstation-portal-remote-player/" },
          { label: "Xbox Wire: Updated Xbox console prices (June 25, 2026)", url: "https://news.xbox.com/en-us/2026/06/25/xbox-console-price-update/" },
        ],
      },
    ],
    faqs: [
      {
        q: "What is the cheapest new console?",
        a: "The Xbox Series S at $499.99 with 512GB. It's all-digital and aimed at 1440p screens. The cheapest PlayStation is the PS5 Digital Edition at $599.99. US list prices as of December 2026.",
      },
      {
        q: "Which consoles play discs?",
        a: "The PS5 ($649.99) and the Xbox Series X ($799.99) have disc drives. The PS5 Digital Edition and PS5 Pro can add Sony's $79 Disc Drive. The Series S and Series X Digital Edition can't play discs.",
      },
      {
        q: "Is the PS5 Pro worth it?",
        a: "On a 4K TV, for big new games, it can be: Sony says it renders up to 45% faster than the PS5 and it adds AI upscaling and 2TB. At $899.99 it costs $250 more than the PS5, and the drive is extra.",
      },
      {
        q: "Why did console prices go up in 2026?",
        a: "Sony raised PS5 prices from April 2, 2026, and Xbox raised its console prices from August 1, 2026, by $100 on 512GB models and $150 on 1TB models.",
      },
    ],
    categoryAnchor: "technology/gaming-tech",
  },

  "streaming-services": {
    slug: "streaming-services",
    title: "Streaming Services Compared: HBO Max, Netflix, Disney+, Hulu & Live TV (2026)",
    description:
      "Compare streaming services side by side: HBO Max, Netflix, Disney+, Hulu, Peacock and live TV services like YouTube TV, plus what's new, like HBO's Harry Potter series.",
    h1: "Streaming Service Comparison Hub (2026)",
    intro:
      "The comparisons below put the big streaming services side by side on price, what each library holds, ads, screens and live TV. Prices change often, so each page gives the month it was read. New this month: HBO's Harry Potter series, which streams on every HBO Max plan.",
    comparisonSlugs: [
      "hbo-max-vs-netflix",
      "hbo-max-vs-paramount-plus",
      "disney-plus-vs-hulu",
      "disney-vs-netflix",
      "hulu-vs-peacock",
      "apple-tv-plus-vs-disney-plus",
      "youtube-tv-vs-hulu-live",
      "youtube-tv-vs-directv",
      "youtube-tv-vs-sling",
      "youtube-tv-vs-fubo",
    ],
    lineupBlocks: [
      {
        id: "hbo-max-paramount-plus-bundle",
        heading: "HBO Max and Paramount+: one owner, a bundle coming",
        intro:
          "Skydance completed its merger of Paramount and Warner Bros. Discovery on October 6, 2026, and plans to sell HBO Max and Paramount+ together in early 2027. No price or date yet.",
        updated: "2026-12-31",
        links: [
          {
            slug: "hbo-max-vs-paramount-plus",
            label: "HBO Max vs Paramount+",
            note: "$10.99 against $8.99 with ads, HBO series against NFL on CBS.",
          },
        ],
        articles: [
          {
            href: "/blog/hbo-max-paramount-plus-bundle",
            label: "HBO Max and Paramount+ bundle: what we know so far",
            note: "What Skydance has said, what both cost today and what to do until the bundle is out.",
          },
        ],
        sources: [
          { label: "Skydance: Q3 2026 shareholder letter", url: "https://ir.paramount.com/static-files/af510edc-00d2-44ca-8e8c-b73466e99694" },
          { label: "Paramount+: what's happening to Paramount+", url: "https://www.paramountplus.com/sneak-peak/whats-happening-to-paramount-plus/" },
        ],
      },
      {
        id: "youtube-tv-price-2027",
        heading: "YouTube TV's price rise: what else to consider",
        intro:
          "YouTube TV went from $82.99 to $89.99 a month. Existing members pay the new price on bills dated January 6, 2027 or later. How it compares with the other live TV services.",
        updated: "2027-01-01",
        links: [
          {
            slug: "youtube-tv-vs-directv",
            label: "YouTube TV vs DIRECTV",
            note: "$89.99 against $94.99 to $174.99 plus fees, and who carries regional sports.",
          },
          {
            slug: "youtube-tv-vs-fubo",
            label: "YouTube TV vs Fubo",
            note: "$1 apart before Fubo's regional sports fee, and TNT, TBS and CNN.",
          },
          {
            slug: "youtube-tv-vs-hulu-live",
            label: "YouTube TV vs Hulu + Live TV",
            note: "$89.99 against $99.99 with Disney+, Hulu and ESPN Select.",
          },
          {
            slug: "youtube-tv-vs-sling",
            label: "YouTube TV vs Sling",
            note: "Sling Orange & Blue from $60.99, $29 less, with fewer local channels and 50 hours of DVR.",
          },
        ],
        articles: [
          {
            href: "/blog/youtube-tv-price-increase",
            label: "YouTube TV price increase: what changes on January 6",
            note: "Dates for new and existing members, the cheaper genre plans and what switching costs.",
          },
        ],
        sources: [
          { label: "YouTube TV Help: December 2026 price change", url: "https://support.google.com/youtubetv/answer/9285852" },
          { label: "DIRECTV: TV plans and prices", url: "https://www.directv.com/tv-plans/" },
          { label: "Fubo: plans and prices", url: "https://www.fubo.tv/welcome/plans" },
          { label: "Sling: plans and prices", url: "https://www.sling.com/service" },
        ],
      },
      {
        id: "harry-potter-series",
        heading: "New on HBO Max: the Harry Potter series",
        intro:
          "HBO's Harry Potter and the Philosopher's Stone premiered on December 25, 2026, with new episodes on Sundays until February 7, 2027. How it compares with the 2001 film, and who plays whom.",
        updated: "2026-12-26",
        links: [
          {
            slug: "harry-potter-series-vs-movies",
            label: "Harry Potter series vs movies",
            note: "Eight episodes vs a 152-minute film, the new cast and what the film cut.",
          },
        ],
        sources: [
          { label: "HBO Max Help: Harry Potter on HBO Max", url: "https://help.hbomax.com/VC/Answer/Detail/000002823" },
          { label: "Harry Potter: Every actor confirmed for the HBO series", url: "https://www.harrypotter.com/features/every-actor-confirmed-for-hbo-original-series-harry-potter" },
        ],
      },
    ],
    faqs: [
      {
        q: "Where can I watch the new Harry Potter series?",
        a: "On HBO and HBO Max. Every HBO Max plan includes it, and new episodes come out on Sundays until February 7, 2027.",
      },
      {
        q: "Which streaming services include live TV?",
        a: "YouTube TV, Hulu + Live TV, DIRECTV and Fubo carry live channels, including local networks and sports, in one monthly plan. The live TV comparisons on this hub have current prices and channels for each.",
      },
      {
        q: "How do I pick a streaming service?",
        a: "Start with the shows and sports you watch most, then compare the price of the plan you'd actually use, with or without ads, and how many screens you need at once.",
      },
    ],
    categoryAnchor: "entertainment/streaming-services",
  },

  "vps-hosting": {
    slug: "vps-hosting",
    title: "VPS Hosting Compared: Hostinger, DigitalOcean, Hetzner & n8n Hosting (December 2026)",
    description:
      "Compare VPS hosting on two-year cost, memory, renewals and backups: Hostinger, DigitalOcean and Hetzner, plus hosting n8n yourself, December 2026 prices.",
    h1: "VPS Hosting Comparison Hub (2026)",
    intro:
      "A VPS gives you your own virtual server with root access, and the work of looking after it. For 8 GB of memory, Hostinger charges $8.79 a month if you pay two years up front, then $14.99. DigitalOcean charges $48 a month with twice the vCPU and bills by the second. Hetzner lists €8.99 ($10.59) in Europe, but marked those servers as not available on December 31, 2026, and charges €62.99 in the US. Prices are before tax.",
    comparisonSlugs: ["digitalocean-vs-hostinger", "hetzner-vs-hostinger", "hostinger-vs-n8n-cloud"],
    faqs: [
      {
        q: "Which VPS is cheapest?",
        a: "In the US, Hostinger: 4 GB of memory from $6.49 a month on a two-year plan. In Europe, Hetzner's CX23 is €5.99 ($7.09) with no long term, but it was not available on December 31, 2026. For a very small server, DigitalOcean starts at $4 a month for 512 MB.",
      },
      {
        q: "Do I need a VPS or web hosting?",
        a: "Web hosting is enough for most websites and looks after the server for you. Pick a VPS to run your own software, such as n8n, a bot or a custom app, or to put many projects on one server.",
      },
      {
        q: "How much memory do I need?",
        a: "2 GB runs a small app. 4 GB suits a few containers or a busy WordPress site, and 8 GB gives room for databases and automation tools side by side.",
      },
      {
        q: "Are backups included with a VPS?",
        a: "Hostinger includes weekly backups. DigitalOcean adds 20% of the server's price for weekly backups or 30% for daily ones, and Hetzner also charges extra.",
      },
      {
        q: "Should I host n8n myself?",
        a: "If you run many executions, yes. Hostinger's n8n plans have no execution limit and start at $119.76 for two years. n8n Cloud is €20 a month for 2,500 executions, with no server to look after.",
      },
    ],
    categoryAnchor: "software/hosting-domains",
  },

  "email-marketing": {
    slug: "email-marketing",
    title: "Email Marketing Compared: Mailchimp, Hostinger Reach & Kit (December 2026)",
    description:
      "Compare email marketing tools on free plans, yearly cost at 500 contacts and automations: Mailchimp, Hostinger Reach and Kit, with December 2026 prices.",
    h1: "Email Marketing Comparison Hub (2026)",
    intro:
      "Email marketing tools charge by the size of your list, so start with how many contacts you have. Up to 250, Mailchimp's free plan covers you with 500 sends a month. At 500, Hostinger Reach costs $20.92 for the first year and Mailchimp Essentials $156. If you write a newsletter, Kit is free up to 10,000 subscribers. Prices are US list prices from December 2026, before tax.",
    comparisonSlugs: ["hostinger-reach-vs-mailchimp", "mailchimp-vs-convertkit"],
    faqs: [
      {
        q: "Which email marketing tool has the best free plan?",
        a: "Kit, for newsletters: up to 10,000 subscribers with no sending limit. Mailchimp is free for 250 contacts and 500 sends a month. Hostinger Reach is free for one year with 100 recipients.",
      },
      {
        q: "What is the cheapest email marketing tool for a small list?",
        a: "For 500 contacts with automations, Hostinger Reach Grow at $20.92 for the first year, then $29.88 a year. If you don't need automations, Kit's free plan costs nothing.",
      },
      {
        q: "Is Mailchimp still worth it?",
        a: "Yes, if you use its integrations, reports or customer journeys. If you only send a monthly newsletter, cheaper tools do the job.",
      },
      {
        q: "Can I send marketing email from my normal inbox?",
        a: "Not to a list. Ordinary mailboxes have low sending limits and no unsubscribe link, which the law in many countries requires. Use an email marketing tool instead.",
      },
    ],
    categoryAnchor: "software/email-crm",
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
      "asana-vs-monday",
      "clickup-vs-monday",
      "jira-vs-monday",
      "monday-vs-notion",
      "monday-vs-trello",
      "monday-vs-smartsheet",
      "linear-vs-monday",
      "asana-vs-clickup",
      "clickup-vs-notion",
      "notion-vs-obsidian",
      "canva-vs-figma",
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
    lineupBlocks: [
      {
        id: "microsoft-to-do-retiring",
        heading: "Microsoft To Do is retiring",
        intro:
          "Microsoft retires the To Do apps on June 30, 2027, and personal accounts can't move to Planner. Where to take your lists, and how.",
        updated: "2026-12-29",
        links: [
          {
            slug: "microsoft-to-do-vs-todoist",
            label: "Microsoft To Do vs Todoist",
            note: "What Todoist's importer brings over, and its free and $60-a-year plans.",
          },
        ],
        articles: [
          {
            href: "/blog/microsoft-to-do-alternatives",
            label: "Microsoft To Do is retiring: which app to move to",
            note: "Todoist, TickTick, Google Tasks and Apple Reminders compared.",
          },
        ],
        sources: [
          { label: "Microsoft Support: moving from To Do to Planner", url: "https://support.microsoft.com/en-us/planner/to-do-to-planner" },
          { label: "Todoist Help: import from Microsoft To Do", url: "https://www.todoist.com/help/todoist/get-started/import-your-tasks-from-microsoft-to-do-to-todoist-X3sj3sRcO" },
        ],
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
      "iphone-duo-vs-galaxy-z-fold-8",
      "iphone-duo-vs-iphone-18-pro-max",
      "ipad-vs-ipad-air",
      "ipad-air-vs-ipad-pro",
    ],
    lineupBlocks: [
      {
        id: "iphone-2026-lineup",
        heading: "iPhone 2026 lineup: 17 Pro Max, 18 Pro Max and iPhone Duo",
        intro:
          "Apple announced iPhone 18 Pro, iPhone 18 Pro Max and iPhone Duo, its first foldable iPhone, on September 9, 2026. iPhone 18 Pro and iPhone 18 Pro Max went on sale on September 18, 2026, and iPhone Duo on October 23, 2026. These comparisons put the 2026 models next to each other, last year's iPhone 17 Pro line and Samsung's Galaxy Z Fold8.",
        updated: "2026-12-25",
        links: [
          {
            slug: "iphone-duo-vs-iphone-18-pro-max",
            label: "iPhone Duo vs iPhone 18 Pro Max",
            note: "The folding screen for $700 more, or the longer battery life and 4x zoom.",
          },
          {
            slug: "iphone-duo-vs-galaxy-z-fold-8",
            label: "iPhone Duo vs Galaxy Z Fold8",
            note: "Two passport-shaped foldables with 7.6-inch inner screens.",
          },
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
      {
        id: "ipad-lineup",
        heading: "iPad lineup: iPad, iPad Air and iPad Pro",
        intro:
          "Apple's iPads start at $449 for the iPad with A16, $749 for the iPad Air with M4 and $1,199 for the iPad Pro with M5, at December 2026 US prices. Apple Intelligence needs an M1 or later chip on a full-size iPad, so it runs on the Air and Pro but not the A16 iPad.",
        updated: "2026-12-26",
        links: [
          {
            slug: "ipad-vs-ipad-air",
            label: "iPad vs iPad Air",
            note: "$449 vs $749: Apple Intelligence, M4 and Apple Pencil Pro for $300 more.",
          },
          {
            slug: "ipad-air-vs-ipad-pro",
            label: "iPad Air vs iPad Pro",
            note: "$749 vs $1,199: the OLED ProMotion screen, Thunderbolt and Face ID.",
          },
          {
            slug: "ipad-air-vs-ipad-mini",
            label: "iPad Air vs iPad mini",
            note: "The full-size Air or the 8.5-inch mini.",
          },
        ],
        sources: [
          { label: "Apple: Buy iPad", url: "https://www.apple.com/shop/buy-ipad" },
          { label: "Apple Support: Get started with Apple Intelligence", url: "https://support.apple.com/en-us/121115" },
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

  // Four-field wave, 1 Jan 2027. Every figure below is on the linked comparison, with its source.
  supplements: {
    slug: "supplements",
    title: "Supplement Comparisons: Forms, Evidence and Safety (2027)",
    description:
      "Magnesium, creatine and vitamin forms compared from NIH, FDA and published trials: how much you really get, what the studies found and who should ask first.",
    h1: "Supplement Comparisons",
    intro:
      "Two bottles can carry the same number on the front and hold different amounts of what you want. 500 mg of pure magnesium citrate has 81 mg of magnesium, and 500 mg of magnesium glycinate has 70 mg. These comparisons work out what each form really contains, say how strong the human evidence is, and name who should talk to a doctor or pharmacist first. They use government and medical sources only, and none of them tells you how much to take.",
    comparisonSlugs: [
      "magnesium-citrate-vs-magnesium-glycinate",
      "creatine-hcl-vs-creatine-monohydrate",
      "vitamin-c-vs-vitamin-d",
      "vitamin-d2-vs-vitamin-d3",
      "magnesium-glycinate-vs-magnesium-l-threonate",
    ],
    faqs: [
      {
        q: "Does a dearer supplement form work better?",
        a: "Not always. A 2025 trial in 31 athletes gave 5 g a day of creatine HCl or creatine monohydrate for eight weeks and found similar strength effects. The authors called claims that HCl is superior unfounded.",
      },
      {
        q: "What should I read first on a supplement label?",
        a: "The Supplement Facts panel. The FDA tells makers to list the weight of the mineral itself, not the weight of the compound that carries it, so two products can be compared on that line.",
      },
      {
        q: "Should I ask a doctor before taking a supplement?",
        a: "Yes if you have kidney disease, are pregnant or breastfeeding, take regular medicines or were told you have a deficiency. Magnesium, for example, can interfere with some antibiotics and bone medicines. A pharmacist can look at your list in a few minutes.",
      },
    ],
    categoryAnchor: "health",
  },

  cars: {
    slug: "cars",
    title: "Car Comparisons: Price Plus Five Years of Gas (2027)",
    description:
      "Popular cars and SUVs compared on price, EPA or maker mpg, five years of gas, space and crash tests. Camry, Corolla, Accord, Civic, Sienna, Pilot and more.",
    h1: "Car Comparisons",
    intro:
      "The cheapest car on the sticker is often not the cheapest to own. We add five years of gas to the price, at 15,000 miles a year and the national average for regular ($3.318 a gallon on December 28, 2026). On that sum a Corolla Hybrid beats the gas Corolla, and a Toyota Sienna beats a Honda Odyssey by $4,880. Each comparison then covers space, towing and crash tests, from the makers, NHTSA and IIHS.",
    comparisonSlugs: [
      "toyota-camry-vs-toyota-corolla",
      "honda-accord-vs-honda-civic",
      "honda-odyssey-vs-toyota-sienna",
      "honda-pilot-vs-toyota-highlander",
      "honda-accord-vs-toyota-camry",
      "toyota-rav4-vs-honda-cr-v",
      "subaru-outback-vs-toyota-rav4",
      "mazda-cx-5-vs-toyota-rav4",
      "nissan-frontier-vs-toyota-tacoma",
      "model-3-vs-tesla-model-y",
    ],
    faqs: [
      {
        q: "How long does a hybrid take to pay for itself?",
        a: "It depends on the price gap. At $3.318 a gallon and 15,000 miles a year, the Corolla Hybrid pays back its extra $1,850 in about 4.3 years and the Accord LX Hybrid in about 4.4 years. Drive half as far and it takes twice as long.",
      },
      {
        q: "Is a minivan cheaper than a three-row SUV?",
        a: "Often, per seat. A 2027 Toyota Sienna LE costs $5,363 for each of its eight seats, and a 2027 Honda Pilot Sport with all-wheel drive $5,587. The Sienna also uses far less gas, at an estimated 37 mpg against 21.",
      },
      {
        q: "Are prices here before or after delivery?",
        a: "Before. Makers add a delivery or handling fee, such as $1,295 on the 2027 Accord and $1,595 on the 2027 Odyssey.",
      },
    ],
    categoryAnchor: "automotive",
  },

  economies: {
    slug: "economies",
    title: "Country Economies Compared: GDP, PPP and Growth (2027)",
    description:
      "US, EU, China, India, Japan and Germany compared on GDP in dollars, GDP at local prices and GDP per person, from the IMF, World Bank and statistics offices.",
    h1: "Country Economies Compared",
    intro:
      "Ask who has the bigger economy and you can get two right answers. In 2025 the US was $9.44 trillion ahead of the EU in current dollars, and only $1.10 trillion ahead once price levels are taken out. Japan is still bigger than India in dollars, while India is 2.6 times larger at purchasing power parity. These comparisons give both figures, name the year and the source, and say which one to use for what.",
    comparisonSlugs: [
      "us-vs-eu-gdp",
      "india-vs-japan-economy",
      "nominal-gdp-vs-real-gdp",
      "us-vs-china-gdp",
      "usa-vs-china-vs-india-gdp-2026",
      "china-economy-vs-japan",
      "japan-economy-vs-us",
    ],
    faqs: [
      {
        q: "Has India's economy passed Japan's?",
        a: "Not in dollars. The IMF's October 2026 estimate for 2026 is $4.34 trillion for Japan and $4.06 trillion for India, and it forecasts that India moves ahead in 2027. At purchasing power parity India has been ahead since 2009.",
      },
      {
        q: "What is the difference between nominal GDP and GDP at PPP?",
        a: "Nominal GDP converts a country's output at market exchange rates. PPP converts it at the rate that makes the same basket of goods cost the same everywhere, so it shows how much is produced rather than what it is worth abroad.",
      },
      {
        q: "Which GDP figure should I use for growth?",
        a: "Real GDP, which takes inflation out. Of the $1,480 billion rise in US nominal GDP in 2025, 46% was more output and 54% was higher prices.",
      },
    ],
    categoryAnchor: "economy",
  },
};
