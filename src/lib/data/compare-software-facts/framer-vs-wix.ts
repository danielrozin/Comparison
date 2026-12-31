// Framer vs Wix (/compare/framer-vs-wix), checked Dec 31, 2026.
//
// The page described Framer as a prototyping tool that exports React code and has
// no hosting or SEO tools. Framer is a website builder: it hosts the site, creates
// the sitemap and robots.txt, and says it offers no HTML export for self-hosting.
// React code can be added to a Framer site, not exported from it. Wix has a free
// plan (the page said a 14-day trial only), and Light is $17 (not $16). App counts
// for Framer, scores out of 5 and 10 and speed claims had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FRAMER_PRICING = "https://www.framer.com/pricing";
const FRAMER_PLANS = "https://www.framer.com/help/articles/best-use-cases-for-each-framer-plan/";
const FRAMER_HOSTING = "https://www.framer.com/hosting/";
const FRAMER_SEO = "https://www.framer.com/help/articles/guide-to-seo-features-and-tools/";
const FRAMER_EXPORT = "https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/";
const FRAMER_LEAVING = "https://www.framer.com/help/articles/porting-your-data-from-framer/";
const FRAMER_ANIMATION = "https://www.framer.com/help/articles/how-animations-and-effects-work-in-framer/";
const FRAMER_SELLING = "https://www.framer.com/marketplace/plugins/categories/ecommerce/";
const FRAMER_FIRST_SITE = "https://www.framer.com/academy/lessons/build-your-first-site";
const FRAMER_STACKS = "https://www.framer.com/academy/lessons/framer-fundamentals-stacks-and-relative-positioning";
const FRAMER_BREAKPOINTS = "https://www.framer.com/academy/lessons/framer-fundamentals-breakpoints";
const WIX_COST = "https://www.wix.com/blog/how-much-is-a-wix-website";
const WIX_PLANS = "https://www.wix.com/plans";
const WIX_SELL = "https://www.wix.com/blog/can-i-sell-products-with-wix";
const WIX_HARMONY = "https://www.wix.com/blog/what-is-wix-harmony";
const WIX_ANIMATION = "https://support.wix.com/en/article/wix-harmony-editor-adding-and-customizing-an-animation";
const WIX_EXPORT = "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere";
const WIX_APPS = "https://www.wix.com/app-market";
const WIX_ROBOTS = "https://support.wix.com/en/article/editing-your-sites-robotstxt-file";
const WIX_STRUCTURED_DATA = "https://support.wix.com/en/article/adding-structured-data-markup-to-your-sites-pages-2546962";
const WIX_SUPPORT = "https://support.wix.com/en/article/contacting-wix-customer-care-for-support";

export const FRAMER_VS_WIX: Record<string, CompareContentOverride> = {
  "framer-vs-wix": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Framer vs Wix 2026: Which Website Builder Fits You?",
    metaDescription:
      "Framer suits designers who want an open canvas and animation. Wix suits small businesses that sell or take bookings. Compare prices, plans and tools.",
    shortAnswer:
      "Framer and Wix are both website builders that host your site and let you build it without code. Framer works like a design tool, with an open canvas and detailed animation. Wix has a store, bookings and payments built in from its Core plan. Both have a free plan. Framer Basic costs $10 a month billed yearly, and Wix Light costs $17 a month billed yearly, or $24 billed monthly.",
    verdict:
      "Choose Framer if you are a designer, or work with one, and want close control over the layout and animation of a company site, a portfolio or a landing page. Choose Wix if you run a small business and want to sell products or take bookings without adding other services.",
    quickAnswerTldr:
      "Framer suits designers who want close control over how a site looks and moves. Wix suits small business owners who want a store, bookings and payments in the same place.",
    quickAnswerKeyFact:
      "The cheapest paid plan is $10 a month on Framer (Basic) and $17 on Wix (Light), both billed yearly. Selling is built into Wix from Core, at $29 a month billed yearly. In Framer you add it with a plugin.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "It depends on the site: Framer for design and animation, Wix for selling and bookings.",
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Sites where the design and animation matter most",
        entityBValue: "Small business sites with a store or bookings",
        winner: "tie",
      },
      "Coding Required": {
        entityAValue: "No; you can add your own React components",
        entityBValue: "No; site code works in the Wix Editor and Wix Studio, not in Wix Harmony",
        winner: "tie",
      },
      "E-commerce Capabilities": {
        entityAValue: "Through plugins, including ones for Shopify and Stripe",
        entityBValue: "Built in from Core, with stock tracking, shipping rules and tax calculation",
        winner: "b",
      },
      "Animation & Interaction Tools": {
        entityAValue: "Effects without code, plus your own React components",
        entityBValue: "Entrance, loop, scroll and mouse effects in Wix Harmony",
        winner: "a",
      },
      "Learning Curve": {
        entityAValue: "Frames, stacks and breakpoints come first",
        entityBValue: "Sections you fill by dragging things into them",
        winner: "b",
      },
      "Export & Ownership": {
        entityAValue: "No HTML export for self-hosting; CMS content can be exported with plugins",
        entityBValue: "The site has to stay on Wix's servers",
        winner: "tie",
      },
    },
    dropKeyDifferences: ["Starting Price (USD/month, 2025)"],

    keepAttributeSlugs: [
      "base-price-usd-month-",
      "free-tier-availability",
      "e-commerce-ready",
      "animation-tools-sophistication",
    ],
    attributeUnits: { "base-price-usd-month-": "USD", "animation-tools-sophistication": null },
    attributes: {
      "base-price-usd-month-": {
        Framer: { valueText: "Free, or Basic at $10 billed yearly", valueNumber: 10, winner: true },
        Wix: { valueText: "Free, or Light at $17 billed yearly ($24 billed monthly)", valueNumber: 17, winner: false },
      },
      "free-tier-availability": {
        Framer: { valueText: "Yes: Framer banner and address, 5 GB of bandwidth", valueNumber: null, winner: false },
        Wix: { valueText: "Yes: Wix ads and address, 500 MB of storage, 1 GB of bandwidth", valueNumber: null, winner: false },
      },
      "e-commerce-ready": {
        Framer: { valueText: "Through plugins, including ones for Shopify and Stripe", valueNumber: null, winner: false },
        Wix: { valueText: "Built in from Core, $29 a month billed yearly", valueNumber: null, winner: true },
      },
      "animation-tools-sophistication": {
        Framer: { valueText: "Effects without code, plus your own React components", valueNumber: null, winner: true },
        Wix: { valueText: "Entrance, loop, scroll and mouse effects in Wix Harmony", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Framer: {
        shortDesc: "Website builder that works like a design tool, with an open canvas, an AI agent, a CMS and hosting.",
        bestFor: "Designers, startups and agencies that want close control over the look and motion of a site.",
      },
      Wix: {
        shortDesc: "Website builder with an AI assistant, a drag-and-drop editor, a free plan and an online store from the Core plan.",
      },
    },
    prosCons: {
      Framer: {
        "Native React export—components integrate directly into codebases":
          "You can add your own React components to a site",
        "Advanced animation and micro-interaction tools at component level":
          "Animation effects you set without code",
        "Free tier with generous features; paid plans start at $0":
          "Paid plans start at $10 a month billed yearly, and there is a free plan",
        "Collaborative design with real-time commenting and version control":
          "Hosting and an SSL certificate on every plan, including the free one",
        "Built-in CMS for dynamic content management":
          "A built-in CMS, with up to 1,000 items on Basic and 2,500 on Pro",
        "Steep learning curve for non-technical designers; requires React/code literacy for advanced features":
          "Frames, stacks and breakpoints take time to learn if you are new to design tools",
        "Limited e-commerce and payment processing integrations compared to dedicated platforms":
          "No built-in store: you add one with a plugin, such as one for Shopify or Stripe",
        "No built-in hosting or SEO tools—requires external deployment":
          "Each extra editor costs $20 a month",
      },
      Wix: {
        "Fully hosted with built-in domain, SSL, and CDN—no deployment needed":
          "Hosting on every plan, and a free domain for a year with yearly plans",
        "Integrated e-commerce with inventory, tax calculation, and payment processing":
          "A store with stock tracking, tax calculation and card payments from the Core plan",
        "Extensive app marketplace (500+ integrations) including email, CRM, and booking tools":
          "More than 500 apps in the Wix App Market",
        "Professional SEO tools and analytics built into dashboard":
          "You can edit robots.txt and add up to five structured data markups per page",
        "24/7 customer support via chat, phone, and email":
          "Phone callbacks in English at any hour, which you ask for in a chat",
        "Limited code access and customization—locked into Wix ecosystem; cannot export or migrate easily":
          "A Wix site can't be moved to another host",
        "Higher base pricing ($16/month minimum for business features); e-commerce sites require $27/month+ plans":
          "The free and Light plans can't take payments; Core costs $29 a month billed yearly",
        "Template bloat can slow down page performance; limited granular control over animations and interactions":
          "Wix Harmony, the editor with the AI assistant, doesn't support site code",
      },
    },

    faqAnswers: {
      "Can I use Framer to build a production website without coding?":
        "Yes. You design the site on Framer's canvas, or describe it to the AI agent, and publish it to a Framer address or your own domain. Your own domain needs a paid plan. Hosting is included, and animations don't need code. React only matters if you want to add components of your own. If you need a store or bookings, Wix has those built in from its Core plan.",
      "Can I move my Wix site to another platform?":
        "Not as a finished site. Wix says a site has to stay on its servers to work properly, so moving means building it again elsewhere. You can still use a domain bought from another company. Framer says it offers no HTML export for self-hosting either. Another of its help pages says you can download the published files, and that CMS content can be exported with plugins.",
      "Which platform is better for selling online?":
        "Wix. From the Core plan, at $29 a month billed yearly, it has a store with stock tracking, shipping rules and tax calculation, and takes payments through Wix Payments, PayPal or Stripe. Wix says it charges no per-product fees; Wix Payments takes 2.9% + $0.30 per card payment in the US. Framer has no store of its own. You connect one with a plugin, including ones for Shopify and Stripe.",
      "Does Framer or Wix offer better performance?":
        "Both host your site for you, so there is no server to set up on either one. How fast a page loads depends a lot on what you put on it, such as large pictures, video and animation. If speed matters to you, build the same test page on both free plans and measure it before you pay.",
      "What are the hidden costs on each platform?":
        "On Framer, watch for extra editors at $20 a month each, extra languages at $20 a month each, and extra bandwidth at $6 per 10 GB. Selling needs a plugin, which may have its own price. On Wix, the main step up is from Light, at $17 a month billed yearly, to Core, at $29, because Light can't take payments. The free domain that comes with a yearly Wix plan lasts one year, and paying monthly costs more.",
    },

    sources: [
      { claim: "Framer: Basic $10 and Pro $30 a month with yearly billing; plan limits, extra editors, languages and bandwidth", url: FRAMER_PRICING },
      { claim: "Framer: the free plan shows a Made in Framer banner", url: FRAMER_PLANS },
      { claim: "Framer: hosting on the free plan, and SSL on every plan", url: FRAMER_HOSTING },
      { claim: "Framer: automatic sitemap and robots.txt, titles and redirects", url: FRAMER_SEO },
      { claim: "Framer: no HTML export for self-hosting", url: FRAMER_EXPORT },
      { claim: "Framer: published files can be downloaded, and CMS content exported with plugins", url: FRAMER_LEAVING },
      { claim: "Framer: animation without code, and React components of your own", url: FRAMER_ANIMATION },
      { claim: "Framer: store plugins, including Shopify and Stripe", url: FRAMER_SELLING },
      { claim: "Framer: building a first site with the AI agent and publishing it", url: FRAMER_FIRST_SITE },
      { claim: "Framer: frames and stacks", url: FRAMER_STACKS },
      { claim: "Framer: breakpoints", url: FRAMER_BREAKPOINTS },
      { claim: "Wix: Light $17 and Core $29 a month billed yearly, $24 and $36 billed monthly; the free plan's limits", url: WIX_COST },
      { claim: "Wix: what each plan includes, and the free domain for a year", url: WIX_PLANS },
      { claim: "Wix: selling from Core, stock, shipping, tax and payments", url: WIX_SELL },
      { claim: "Wix: Wix Harmony and its AI assistant, on every plan, and its limits", url: WIX_HARMONY },
      { claim: "Wix: animation in Wix Harmony", url: WIX_ANIMATION },
      { claim: "Wix: a site has to stay on Wix's servers", url: WIX_EXPORT },
      { claim: "Wix: more than 500 apps", url: WIX_APPS },
      { claim: "Wix: robots.txt editor", url: WIX_ROBOTS },
      { claim: "Wix: up to five structured data markups per page", url: WIX_STRUCTURED_DATA },
      { claim: "Wix: support by chat, callback and email", url: WIX_SUPPORT },
    ],
    retiredClaims: [
      "$16",
      "$27",
      "~100",
      "code-first",
      "React/TypeScript export",
      "React export",
      "exports production-grade",
      "Export as React",
      "prototyp",
      "external deployment",
      "external required",
      "14-day trial",
      "Template bloat",
      "Vercel",
      "Square)",
      "full-featured",
    ],
  },
};
