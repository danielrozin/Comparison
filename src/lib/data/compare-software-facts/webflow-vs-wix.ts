// Webflow vs Wix (/compare/webflow-vs-wix), checked Dec 31, 2026.
//
// The selling costs were the wrong way round: Wix says it charges no
// per-product fees and lists only the payment provider's fee (the page said 2% to Wix),
// while Webflow takes 2% on its Standard Ecommerce plan (the page said none). Webflow Basic is $15 (not $14) and Wix Light $17 (not $16). Webflow's code
// export needs a paid Workspace plan, not a higher Site plan. Wix does allow
// structured data, robots.txt edits and custom CSS. Setup times had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const WEBFLOW_PRICING = "https://webflow.com/pricing";
const WEBFLOW_MAY_2026 =
  "https://help.webflow.com/hc/en-us/articles/51059955082387-Updated-pricing-and-simplified-plans-for-May-2026";
const WEBFLOW_INTRO = "https://help.webflow.com/hc/en-us/articles/33961260162323-Intro-to-Webflow";
const WEBFLOW_HTML_CSS = "https://help.webflow.com/hc/en-us/articles/33961257904019-Intro-to-HTML-CSS";
const WEBFLOW_CLASSES = "https://help.webflow.com/hc/en-us/articles/33961311094419-Classes";
const WEBFLOW_LAYOUTS = "https://help.webflow.com/hc/en-us/articles/33961378749715-Building-web-layouts";
const WEBFLOW_BREAKPOINTS = "https://help.webflow.com/hc/en-us/articles/33961300305811-Breakpoints-overview";
const WEBFLOW_PAYMENTS = "https://help.webflow.com/hc/en-us/articles/33961361368979-Connect-a-payment-provider";
const WEBFLOW_EXPORT = "https://help.webflow.com/hc/en-us/articles/33961386739347-How-do-I-export-my-Webflow-site-code";
const WEBFLOW_ROBOTS = "https://help.webflow.com/hc/en-us/articles/41954080897683-Set-robots-txt-rules";
const WEBFLOW_AUDIT =
  "https://help.webflow.com/hc/en-us/articles/45696502240147-Audit-and-improve-SEO-AEO-with-Webflow-AI";
const WIX_COST = "https://www.wix.com/blog/how-much-is-a-wix-website";
const WIX_SELL = "https://www.wix.com/blog/can-i-sell-products-with-wix";
const WIX_HARMONY = "https://www.wix.com/blog/what-is-wix-harmony";
const WIX_MOBILE = "https://support.wix.com/en/article/wix-harmony-editor-adjusting-your-site-for-mobile";
const WIX_CSS =
  "https://dev.wix.com/docs/develop-websites/articles/coding-with-velo/frontend-code/custom-css/apply-custom-css-styling";
const WIX_STRUCTURED_DATA = "https://support.wix.com/en/article/adding-structured-data-markup-to-your-sites-pages-2546962";
const WIX_ROBOTS = "https://support.wix.com/en/article/editing-your-sites-robotstxt-file";
const WIX_META = "https://support.wix.com/en/article/customizing-your-seo-settings-1420929";
const WIX_CANONICAL = "https://support.wix.com/en/article/changing-the-canonical-tags-for-your-sites-pages";
const WIX_TEMPLATE = "https://support.wix.com/en/article/switching-your-site-template";
const WIX_EXPORT = "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere";
const WIX_APPS = "https://www.wix.com/app-market";
const WIX_SUPPORT = "https://support.wix.com/en/article/contacting-wix-customer-care-for-support";

export const WEBFLOW_VS_WIX: Record<string, CompareContentOverride> = {
  "webflow-vs-wix": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Webflow gives designers more control. Wix is easier to start with. Compare plan prices, selling fees, SEO settings, phone layouts and code export.",
    shortAnswer:
      "Wix is the easier start: its AI assistant can build a first version of your site, and you change it by clicking and dragging. Webflow gives designers and developers control over the layout and style of each element, and takes longer to learn. Both have a free plan. Webflow Basic costs $15 a month billed yearly, or $25 billed monthly. Wix Light costs $17 a month billed yearly, or $24 billed monthly.",
    verdict:
      "Choose Webflow if you are a designer, developer or agency and want to control the layout, interactions and phone version of a site in detail. Choose Wix if you run a small business and want a site, bookings and a store in one place without learning how web pages are built. For selling, both start at $29 a month billed yearly. Webflow takes 2% of sales on that plan, and Wix lists no such fee.",
    quickAnswerTldr:
      "Webflow suits designers and agencies that want detailed control over a site. Wix suits small business owners who want an easier start, with bookings and a store in the same place.",
    quickAnswerKeyFact:
      "To sell online, Wix Core and Webflow Standard both cost $29 a month billed yearly. Webflow takes 2% of sales on that plan, and Wix lists no such fee. On both, the payment provider charges its own fee.",
    quickAnswerWinnerReason:
      "It depends on who builds the site: Webflow for design control, Wix for an easier start and lower selling fees on the cheapest plan that can sell.",
    keyDifferences: {
      "Design Flexibility": {
        entityAValue: "Style and layout of each element, at each screen size",
        entityBValue: "Drag and drop within sections; custom CSS in the Wix Editor and Wix Studio, not in Wix Harmony",
        winner: "a",
      },
      "Starting Price (Monthly)": {
        entityAValue: "Free, or Basic: $15 a month billed yearly, $25 billed monthly",
        entityBValue: "Free, or Light: $17 a month billed yearly, $24 billed monthly",
        winner: "tie",
      },
      "E-commerce Transaction Fees": {
        entityAValue: "2% on Standard, none on Plus and Advanced, plus the payment provider's fee",
        entityBValue: "No per-product fee; Wix Payments takes 2.9% + $0.30 per card payment in the US",
        winner: "b",
      },
      "Mobile Responsiveness Control": {
        entityAValue: "Desktop styles carry over, and you can change them at each screen size",
        entityBValue: "Wix Harmony adjusts the design for phones, and you can fine-tune it",
        winner: "tie",
      },
      "Hosting Included": {
        entityAValue: "Yes, hosted by Webflow",
        entityBValue: "Yes, hosted by Wix",
        winner: "tie",
      },
      "SEO Customization Depth": {
        entityAValue: "Titles, schema markup and robots.txt, with an Audit panel that flags gaps",
        entityBValue: "Meta tags, robots.txt and up to five structured data markups per page",
        winner: "tie",
      },
    },
    dropKeyDifferences: ["Setup Time for Beginners"],

    quickAnswerWinnerName: null,
    metaTitle: "Webflow vs Wix: Prices, Design Control and Ease of Use",
    keepAttributeSlugs: [
      "monthly-starting-price",
      "e-commerce-transaction-fee",
      "design-breakpoint-control",
      "css-customization-access",
      "seo-meta-tag-control",
    ],
    attributeUnits: { "monthly-starting-price": "USD", "e-commerce-transaction-fee": null },
    attributes: {
      "monthly-starting-price": {
        Webflow: { valueText: "Free, or Basic at $15 billed yearly ($25 billed monthly)", valueNumber: 15, winner: false },
        Wix: { valueText: "Free, or Light at $17 billed yearly ($24 billed monthly)", valueNumber: 17, winner: false },
      },
      "e-commerce-transaction-fee": {
        Webflow: { valueText: "2% on Standard, none on Plus and Advanced, plus the payment provider's fee", valueNumber: null, winner: false },
        Wix: { valueText: "No per-product fee, only the payment provider's fee", valueNumber: null, winner: true },
      },
      "design-breakpoint-control": {
        Webflow: { valueText: "Desktop, tablet and two phone sizes, plus three larger ones you can switch on", valueNumber: null, winner: true },
        Wix: { valueText: "Wix Harmony adjusts by itself; you can fine-tune the phone view", valueNumber: null, winner: false },
      },
      "css-customization-access": {
        Webflow: { valueText: "Style panel with reusable classes", valueNumber: null, winner: true },
        Wix: { valueText: "A CSS file in the Wix Editor and Wix Studio; no site code in Wix Harmony", valueNumber: null, winner: false },
      },
      "seo-meta-tag-control": {
        Webflow: { valueText: "Titles, schema markup and robots.txt rules", valueNumber: null, winner: false },
        Wix: { valueText: "Meta tags, robots.txt and up to five JSON-LD markups per page", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Webflow: {
        shortDesc: "Visual website builder for designers and developers, based on the ideas of HTML and CSS.",
      },
      Wix: {
        shortDesc: "Website builder with an AI assistant, a drag-and-drop editor, a free plan and an online store from the Core plan.",
      },
    },
    prosCons: {
      Webflow: {
        "Full CSS/HTML control enabling pixel-perfect, custom designs without code writing":
          "Control over the layout and style of each element, without writing code",
        "No e-commerce transaction fees; direct integration with Stripe, PayPal, Shopify":
          "Takes payments through Stripe and PayPal, with no Webflow fee on the Plus and Advanced Ecommerce plans",
        "Advanced SEO capabilities including custom meta tags, structured data markup, and robots.txt control":
          "An Audit panel flags missing titles, schema markup and image descriptions",
        "Interactions and animations built into the visual editor without custom JavaScript":
          "Interactions are set in the same editor as the styles",
        "Export to code or host anywhere option available on some plans":
          "Code export with a paid Workspace plan, without CMS content, forms or the store",
        "Steep learning curve requiring 4-6 weeks for non-developers to build production-quality sites":
          "Harder to learn if you don't know how web pages are built",
        "Higher starting costs ($14/month vs Wix $16/month) scale quickly for advanced features":
          "The cheapest plan that can sell, at $29 a month billed yearly, adds a 2% fee on sales",
        "Mobile responsiveness requires manual breakpoint design at each screen size, increasing complexity":
          "You check and adjust the design at each screen size yourself",
      },
      Wix: {
        "Intuitive drag-and-drop interface enabling site launch in 1-3 days for non-technical users":
          "Rated easier to use and set up than Webflow by G2 reviewers",
        "Built-in business tools: email marketing, booking system, invoicing, and CRM integration":
          "Bookings, online payments and a basic store from the Core plan",
        "Automatic responsive design templates that adapt seamlessly across all device sizes":
          "Wix Harmony adjusts your design for phones by itself",
        "15+ app categories (300+ apps total) directly integrated into the dashboard as of 2026":
          "More than 500 apps in the Wix App Market",
        "24/7 customer support with dedicated phone and live chat channels":
          "Phone callbacks in English at any hour, which you ask for in a chat",
        "2% + payment processor fees on all e-commerce transactions, reducing profit margins on sales":
          "The free and Light plans can't take payments",
        "Limited CSS customization and design flexibility beyond template constraints":
          "Wix Harmony, the editor with the AI assistant, doesn't support site code",
        "Template switching after site creation is difficult and often requires rebuilding content":
          "You can't switch the template of an existing site",
      },
    },

    faqAnswers: {
      "Can I export my Webflow site and host it elsewhere?":
        "Partly. With a paid Workspace plan you can export the HTML, CSS, JavaScript and images of a Webflow site and host them yourself. A Site plan alone doesn't include this. CMS content, forms, site search and the online store don't carry over. Wix has no such export: a Wix site has to stay on Wix's servers to work properly.",
      "Which platform is better for SEO?":
        "Both cover what most sites need. Webflow has robots.txt rules and an Audit panel that flags missing titles, schema markup and image descriptions, which its AI tools can write on paid plans. Wix lets you edit meta tags, canonical tags and robots.txt, and add up to five structured data markups per page. Webflow gives a designer more control over how the page itself is built. For most small sites, the content matters more than this difference.",
      "How much will e-commerce cost on each platform?":
        "Both start at $29 a month billed yearly: Webflow Standard and Wix Core. Webflow Standard also takes 2% of each sale, which is $200 on sales of $10,000 a month. Webflow Plus costs $74 a month billed yearly and has no such fee. Wix says it charges no per-product fees, and lists no percentage of its own. On both, the payment provider charges for each payment. With Wix Payments in the US that is 2.9% + $0.30 per card payment, and on Webflow it depends on Stripe or PayPal.",
      "Which is easier for a non-technical business owner?":
        "Wix. Its AI assistant asks what you need and builds a first version, which you change by clicking and dragging. Reviewers on G2 also rate Wix higher than Webflow for ease of use and setup. In Webflow you work with classes, flexbox and grid, which are ideas from web code, so allow time to learn them first.",
      "Can I redesign my site without losing content?":
        "In Webflow you can change the styles and layout of a site while its content stays in place. In Wix you can restyle the site you have, but you can't switch it to another template. For a new template you make a new site and copy elements or pages over. Your plan and domain can move to the new site, while a store, bookings and contacts can't be transferred directly.",
    },

    sources: [
      { claim: "Webflow: Basic $15 a month billed yearly; Ecommerce plans $29, $74 and $212, with a 2% fee on the first", url: WEBFLOW_PRICING },
      { claim: "Webflow: Basic is $25 billed monthly", url: WEBFLOW_MAY_2026 },
      { claim: "Webflow: panels for the styles, settings and interactions of each element", url: WEBFLOW_INTRO },
      { claim: "Webflow: no hand-coding, but HTML and CSS ideas are useful to know", url: WEBFLOW_HTML_CSS },
      { claim: "Webflow: classes, styles you reuse across a site", url: WEBFLOW_CLASSES },
      { claim: "Webflow: flexbox and grid layouts", url: WEBFLOW_LAYOUTS },
      { claim: "Webflow: screen sizes, and how desktop styles carry over", url: WEBFLOW_BREAKPOINTS },
      { claim: "Webflow: Stripe and PayPal, and its own fee by plan", url: WEBFLOW_PAYMENTS },
      { claim: "Webflow: code export on paid Workspace plans, and what it leaves out", url: WEBFLOW_EXPORT },
      { claim: "Webflow: robots.txt rules", url: WEBFLOW_ROBOTS },
      { claim: "Webflow: Audit panel for titles, schema markup and image descriptions", url: WEBFLOW_AUDIT },
      { claim: "Wix: Light $17 and Core $29 a month billed yearly, $24 and $36 billed monthly; what each plan includes", url: WIX_COST },
      { claim: "Wix: selling from Core, no per-product fees, and 2.9% + $0.30 with Wix Payments in the US", url: WIX_SELL },
      { claim: "Wix: Wix Harmony and its AI assistant, on every plan, and its limits", url: WIX_HARMONY },
      { claim: "Wix: phone view in Wix Harmony", url: WIX_MOBILE },
      { claim: "Wix: custom CSS in the Wix Editor and Wix Studio", url: WIX_CSS },
      { claim: "Wix: up to five structured data markups per page", url: WIX_STRUCTURED_DATA },
      { claim: "Wix: robots.txt editor", url: WIX_ROBOTS },
      { claim: "Wix: meta tags and redirects", url: WIX_META },
      { claim: "Wix: canonical tags", url: WIX_CANONICAL },
      { claim: "Wix: the template of an existing site can't be switched", url: WIX_TEMPLATE },
      { claim: "Wix: a site has to stay on Wix's servers", url: WIX_EXPORT },
      { claim: "Wix: more than 500 apps", url: WIX_APPS },
      { claim: "Wix: support by chat, callback and email", url: WIX_SUPPORT },
    ],
    retiredClaims: [
      "$14",
      "$16",
      "4-6 weeks",
      "1-3 day",
      "28-42 days",
      "2% + payment processor",
      "2% transaction fees",
      "zero transaction fees",
      "$200-300",
      "300+ apps",
      "limited JSON-LD",
      "Pixel-perfect",
      "destructive",
      "seamless",
    ],
  },
};
