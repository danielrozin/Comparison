// WordPress vs Wix (/compare/wordpress-vs-wix), checked Dec 31, 2026.
//
// "WordPress" here is the free software from WordPress.org, not WordPress.com. The page
// said WordPress 7.0 has real-time collaboration: it was taken out before release and
// isn't in 7.2, the current version. Wix Light is $17 a month billed yearly (the page
// said $16, and called it "Combo"). Wix has a free plan, structured data and robots.txt
// editing, which the page left out. Ratings, market share for Wix, setup times, speeds and
// yearly totals had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const WORDPRESS_FEATURES = "https://wordpress.org/about/features/";
const WORDPRESS_STEPS = "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/";
const WORDPRESS_UPDATES = "https://wordpress.org/documentation/article/plugins-themes-auto-updates/";
const WORDPRESS_CORE_UPDATES = "https://developer.wordpress.org/advanced-administration/upgrade/upgrading/";
const WORDPRESS_EXPORT = "https://wordpress.org/documentation/article/tools-export-screen/";
const WORDPRESS_7_2 = "https://wordpress.org/news/2026/12/vince/";
const WORDPRESS_7_2_PLAN = "https://make.wordpress.org/core/2026/09/18/roadmap-to-7-2/";
const WORDPRESS_7_0 = "https://make.wordpress.org/core/2026/05/08/rtc-removed-from-7-0/";
const WOO_PLUGIN = "https://wordpress.org/plugins/woocommerce/";
const WOO_PRICING = "https://woocommerce.com/pricing/";
const WIX_COST = "https://www.wix.com/blog/how-much-is-a-wix-website";
const WIX_SELL = "https://www.wix.com/blog/can-i-sell-products-with-wix";
const WIX_AI = "https://support.wix.com/en/article/wix-harmony-editor-creating-a-site-with-ai";
const WIX_SEO = "https://www.wix.com/seo/features";
const WIX_STRUCTURED_DATA = "https://support.wix.com/en/article/adding-structured-data-markup-to-your-sites-pages-2546962";
const WIX_APPS = "https://www.wix.com/app-market";
const WIX_EXPORT = "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere";
const WIX_BLOG_EXPORT = "https://support.wix.com/en/article/wix-blog-request-exporting-blog-posts-to-other-platforms";
const WIX_HARMONY = "https://www.wix.com/blog/what-is-wix-harmony";

export const WORDPRESS_VS_WIX: Record<string, CompareContentOverride> = {
  "wordpress-vs-wix": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "WordPress is free software you host yourself. Wix is a website builder with hosting included. Compare costs, ease of use, SEO, selling and moving away.",
    shortAnswer:
      "WordPress is free, open source software that you run on a web host of your choice, with thousands of plugins and themes. Wix is a website builder with hosting included: an AI assistant can build the first version, and you change it by clicking and dragging. Wix is easier to start with, and WordPress gives you more control. Wix has a free plan with ads, and Light costs $17 a month billed yearly, or $24 billed monthly.",
    verdict:
      "Choose WordPress if you want full control, publish a lot, or have someone to look after the site. Choose Wix if you want to build and run a site yourself without choosing a host or installing updates.",
    dropKeyDifferences: ["Market Share"],
    keyDifferences: {
      "Ease of Use": {
        entityAValue: "You pick a host, a theme and plugins, then write in blocks",
        entityBValue: "An AI assistant builds a first version, and you click and drag to change it",
        winner: "b",
      },
      Customization: {
        entityAValue: "Open source, with thousands of plugins and themes",
        entityBValue: "Wix's own editors, plus more than 500 apps",
        winner: "a",
      },
      "SEO Control": {
        entityAValue: "Basics built in, with SEO plugins for finer control",
        entityBValue: "Titles, descriptions and robots.txt you can edit, and up to five structured data blocks per page",
        winner: "tie",
      },
      "Cost (basic)": {
        entityAValue: "Free software; you pay a web host and a domain",
        entityBValue: "Free with Wix ads, or Light: $17 a month billed yearly, $24 billed monthly",
        winner: "tie",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "starting-price",
      "hosting-management",
      "current-version",
      "real-time-collaboration-2026-",
      "ai-powered-features-native-",
    ],
    attributeUnits: {
      "starting-price": null,
      "hosting-management": null,
      "current-version": null,
      "real-time-collaboration-2026-": null,
      "ai-powered-features-native-": null,
    },
    attributes: {
      "starting-price": {
        WordPress: { valueText: "Free software; you pay a web host and a domain", valueNumber: null, winner: false },
        Wix: { valueText: "Free with Wix ads, or Light: $17 a month billed yearly, $24 billed monthly", valueNumber: null, winner: false },
      },
      "hosting-management": {
        WordPress: { valueText: "You choose a web host", winner: false },
        Wix: { valueText: "Included and run by Wix", winner: true },
      },
      "current-version": {
        WordPress: { valueText: "7.2, released in December 2026", winner: false },
        Wix: { valueText: "No versions to install; the newest editor is Wix Harmony, from January 2026", winner: false },
      },
      "real-time-collaboration-2026-": {
        WordPress: { valueText: "Not built in: planned for 7.0, then taken out; people can leave each other notes", winner: false },
        Wix: { valueText: "2 to 100 collaborators, depending on the paid plan", winner: false },
      },
      "ai-powered-features-native-": {
        WordPress: { valueText: "In a separate AI plugin", winner: false },
        Wix: { valueText: "An AI assistant that builds a first version of the site", winner: true },
      },
    },

    entityText: {
      WordPress: {
        shortDesc: "Free, open source software for websites and blogs, which you run on a web host of your choice.",
        bestFor: "People who publish a lot, want full control, or have a developer.",
      },
      Wix: {
        shortDesc: "Website builder with hosting included, a free plan, and an AI assistant that can build the first version.",
      },
    },
    prosCons: {
      WordPress: {
        "Powers 43% of the web": "Powers more than 43% of the web, according to WordPress.org",
        "60,000+ plugins available": "Thousands of plugins and themes",
        "Excellent SEO control": "Search engine basics built in, with SEO plugins for finer control",
        "Full ownership of your data": "Your content is yours, and you can export it to another WordPress site",
        "Security management responsibility": "You or your host look after plugin and theme updates, backups and security",
      },
      Wix: {
        "Fast setup (hours not days)": "An AI assistant can build the first version of your site",
        "Limited scalability": "Storage has a limit on every plan except Business Elite, from 500 MB on the free plan to 100 GB on Business",
        "Less SEO control": "Structured data is limited to five blocks per page",
        "Wix owns your site structure": "Your site has to stay on Wix's servers, and blog posts can't be exported to other platforms",
        "Monthly fees required": "The free plan shows Wix ads and can't take payments",
      },
    },

    faqAnswers: {
      "Is WordPress cheaper than Wix?":
        "It can be, but it depends on your web host. WordPress itself is free, and you pay for hosting, a domain and any paid themes or plugins. Wix has one price with hosting included. Billed yearly, Light is $17 a month, Core $29, Business $39 and Business Elite $159. Billed monthly, they are $24, $36, $46 and $172. Wix also has a free plan with Wix ads and 500 MB of storage. Wix is easier to budget for, and WordPress lets you shop around for a cheaper host.",
      "Is WordPress better than Wix for building a website?":
        "It depends on who builds it. WordPress is better if you want full control, publish a lot or have a developer, because it is open source and has thousands of plugins and themes. Wix is better if you want to do it yourself without touching code: an AI assistant builds a first version, and you change it by clicking and dragging. Reviewers on G2 rate Wix easier to use and set up than WordPress.",
      "Which platform is better for e-commerce: WordPress or Wix?":
        "WordPress suits a store you want to shape yourself. The free WooCommerce plugin adds products and orders and works with more than 100 payment gateways, but WooCommerce puts hosting at $25 to $350 a month for most stores. Wix suits a store you want to run without that work. You need Core or a higher plan to take payments: Core is $29 a month billed yearly, or $36 billed monthly. Wix Payments takes 2.9% + $0.30 per card payment in the US.",
      "What are the key differences between WordPress and Wix in 2026?":
        "WordPress is free software that you host yourself, now at version 7.2, released in December 2026. Editing by several people at the same moment was planned for version 7.0 but taken out before release. Wix is a paid service with a free plan. In January 2026 it launched a new editor, Wix Harmony, where an AI assistant builds a first version of the site. In short, WordPress gives you more freedom, and Wix gives you less to look after.",
      "Can I switch from Wix to WordPress later if my needs change?":
        "Yes, but much of it is manual work. A Wix site has to stay on Wix's servers, and Wix says it isn't possible to export blog posts to other platforms. You copy the text and pictures over and design the site again in WordPress. You can keep your domain. So if you expect to move within a year or two, it is easier to start with WordPress.",
    },

    expertAnalysisReplacements: {
      "Control versus convenience — that's the fundamental tension driving every WordPress vs Wix decision. WordPress powers 43.5% of all websites globally (W3Techs, 2026), while Wix hosts over 270 million registered users across 190 countries (Statista, 2026). Those numbers tell two very different stories about who each platform actually serves.":
        "WordPress and Wix answer the same question in opposite ways. WordPress is free, open source software that you install on a web host of your choice. Wix is a service that hosts your site and gives you the editor, for a monthly price or free with Wix ads. WordPress.org says its software powers more than 43% of the web. The choice comes down to how much you want to control, and how much you want to look after.",
      "WordPress's open-source architecture means zero platform lock-in, access to over 59,000 plugins, and the ability to modify every line of code. The tradeoff is real: median setup time for a functional WordPress site runs 8–12 hours when accounting for hosting configuration, theme customization, and plugin integration. Wix compresses that to under 2 hours with its drag-and-drop editor and AI-assisted site builder, now capable of generating a publish-ready site from a single text prompt. For teams without dedicated developers, that gap is decisive.":
        "With WordPress nothing ties you to one company. You can change the code, add any of thousands of plugins and themes, and export your posts, pages and comments to another WordPress site. In return you choose the host, the theme and the plugins yourself. Wix does more of the work: its AI assistant asks a few questions and builds a first version, and you change it by clicking and dragging. A Wix site has to stay on Wix's servers.",
      "Cost structures diverge sharply at scale. A mid-tier WordPress setup — managed hosting via WP Engine or Kinsta, a premium theme, and essential plugins — typically runs $600–$1,200 annually. Wix's Business plans range from $204 to $516 per year, but impose storage caps, transaction fees on lower tiers, and limited server-side customization. WordPress's total cost of ownership also includes maintenance overhead: core updates, security patching, and plugin compatibility checks average 3–5 hours monthly for a non-technical owner. Wix absorbs all of that infrastructure burden automatically.":
        "The costs are built up differently. WordPress itself is free, and you pay a web host, a domain and any paid themes or plugins. Prices depend on the host. Wix has one price that includes hosting: Light is $17 a month billed yearly, or $24 billed monthly, and Core, the first plan that can take payments, is $29 billed yearly, or $36 billed monthly. The free plan has 500 MB of storage and Wix ads. Upkeep is the other difference. A new WordPress site installs new versions of WordPress by itself, but themes and plugins are up to you or your host. On Wix there is nothing to update.",
      "Performance benchmarks in 2026 show WordPress achieving median Core Web Vitals scores of 68/100 on Google's PageSpeed Insights for unoptimized installs, climbing to 91/100 with proper caching and a CDN. Wix now averages 84/100 out of the box following its infrastructure overhaul — a significant narrowing of the historical performance gap. For SEO, WordPress still holds an edge through granular control over technical elements: custom schema markup, server-side rendering options, and plugin ecosystems like Yoast or Rank Math remain more configurable than Wix's native SEO tools (Search Engine Journal, 2026).":
        "For search engines, both cover the basics. Wix creates titles, descriptions, a sitemap and a robots.txt file, lets you edit them, and allows up to five blocks of structured data per page. WordPress says it is optimized for search engines from the start, and SEO plugins give you finer control. Speed depends on what you build, and on WordPress also on the host, theme and plugins you choose.",
      "WordPress is the right choice for businesses expecting significant content volume, custom functionality requirements, or long-term growth that demands platform flexibility — ecommerce operations, media publishers, SaaS marketing sites, and any project where developer collaboration is already part of the workflow. Wix wins decisively for solo founders, small service businesses, portfolio sites, and anyone who needs a professional online presence without a technical co-pilot.":
        "WordPress is the better choice if you publish a lot, need functions that Wix doesn't offer, or have a developer who will work on the site. Wix is the better choice for a small business, a portfolio or a first site that you want to build and run yourself.",
      "The recommendation is straightforward: if you'll hire a developer at any point in the next 18 months, choose WordPress now and avoid a costly migration later. If you're building and maintaining the site yourself with a team of fewer than three people, Wix delivers faster results with meaningfully lower operational friction. The platform that fits your team's actual technical capacity will always outperform the one that fits your aspirational roadmap.":
        "A simple way to decide: if you or someone you pay will look after the site, WordPress gives you the most freedom. If nobody will, choose Wix. Moving later is possible but takes work, because Wix's blog posts can't be exported to another platform, so you copy the content over and design the site again.",
    },

    sources: [
      { claim: "WordPress: free and open source, thousands of plugins and themes, more than 43% of the web", url: WORDPRESS_FEATURES },
      { claim: "WordPress: how you install it and get started", url: WORDPRESS_STEPS },
      { claim: "WordPress: automatic updates for plugins and themes are switched on one by one", url: WORDPRESS_UPDATES },
      { claim: "WordPress: new sites update WordPress itself automatically", url: WORDPRESS_CORE_UPDATES },
      { claim: "WordPress: what you can export", url: WORDPRESS_EXPORT },
      { claim: "WordPress: version 7.2 and notes (December 8, 2026)", url: WORDPRESS_7_2 },
      { claim: "WordPress: AI is worked on in a separate plugin, and editing together is not in 7.2", url: WORDPRESS_7_2_PLAN },
      { claim: "WordPress: editing together was taken out of 7.0", url: WORDPRESS_7_0 },
      { claim: "WooCommerce: 100+ payment gateways", url: WOO_PLUGIN },
      { claim: "WooCommerce: hosting at $25 to $350 a month for most stores", url: WOO_PRICING },
      {
        claim: "Wix: Light is $17, Core $29, Business $39 and Business Elite $159 a month billed yearly; storage, collaborators and the free plan",
        url: WIX_COST,
      },
      { claim: "Wix: selling needs Core or higher, and Wix Payments takes 2.9% + $0.30 in the US", url: WIX_SELL },
      { claim: "Wix: its AI assistant builds a first version of a site", url: WIX_AI },
      { claim: "Wix: titles, descriptions, sitemap and robots.txt", url: WIX_SEO },
      { claim: "Wix: up to five structured data markups per page", url: WIX_STRUCTURED_DATA },
      { claim: "Wix: more than 500 apps", url: WIX_APPS },
      { claim: "Wix: a site has to stay on Wix's servers", url: WIX_EXPORT },
      { claim: "Wix: blog posts can't be exported to other platforms", url: WIX_BLOG_EXPORT },
      { claim: "Wix: Harmony launched in January 2026", url: WIX_HARMONY },
    ],
    retiredClaims: [
      "~3%",
      "43.5%",
      "60,000+",
      "59,000",
      "$16",
      "Combo",
      "$17–$159",
      "$5-15",
      "$3–$25",
      "$204 to $516",
      "$600–$1,200",
      "270 million",
      "Yjs",
      "7.0 March 2026",
      "WordPress 6.x",
      "68/100",
      "84/100",
      "8–12 hours",
      "3–5 hours",
      "few hundred products",
      "CMS2CMS",
      "transaction fees on lower tiers",
    ],
  },
};
