// Shopify vs WordPress (/compare/shopify-vs-wordpress), checked Dec 31, 2026.
//
// "WordPress" here is the free software from WordPress.org, with WooCommerce for the
// shop. Shopify Basic is $39 billed monthly, or $29 billed yearly (the page gave only
// $29). Shopify's chat support is open 24/7 (the page also said 24 to 48 hours). Setup
// times, hosting at $10 to $50, migration hours and "30 to 40% cheaper" had no source.
// WooCommerce puts hosting for most stores at $25 to $350 a month.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const SHOPIFY_PRICING = "https://www.shopify.com/pricing";
const SHOPIFY_PAYMENTS = "https://www.shopify.com/payment-gateways";
const SHOPIFY_SUPPORT = "https://help.shopify.com/en/manual/your-account/contact-shopify-support";
const SHOPIFY_CODE = "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code";
const SHOPIFY_APP = "https://help.shopify.com/en/manual/shopify-admin/shopify-app";
const SHOPIFY_PCI = "https://www.shopify.com/security/pci-compliant";
const SHOPIFY_SEO = "https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview";
const SHOPIFY_CUSTOMERS = "https://help.shopify.com/en/manual/customers/import-export-customers";
const SHOPIFY_PRODUCTS = "https://help.shopify.com/en/manual/products/import-export/export-products";
const SHOPIFY_COMPANY = "https://shopify.com/news/company-info";
const WORDPRESS_FEATURES = "https://wordpress.org/about/features/";
const WORDPRESS_UPDATES = "https://wordpress.org/documentation/article/plugins-themes-auto-updates/";
const WORDPRESS_CORE_UPDATES = "https://developer.wordpress.org/advanced-administration/upgrade/upgrading/";
const WORDPRESS_EXPORT = "https://wordpress.org/documentation/article/tools-export-screen/";
const WORDPRESS_STEPS = "https://wordpress.org/documentation/article/first-steps-with-wordpress-block-editor/";
const WORDPRESS_APP = "https://apps.wordpress.com/support/mobile/getting-started/";
const WOO_PRICING = "https://woocommerce.com/pricing/";
const WOO_PLUGIN = "https://wordpress.org/plugins/woocommerce/";
const WOO_APP = "https://woocommerce.com/documentation/woocommerce/mobile/";
const WOO_FROM_SHOPIFY = "https://woocommerce.com/document/how-to-migrate-from-shopify/";

export const SHOPIFY_VS_WORDPRESS: Record<string, CompareContentOverride> = {
  "shopify-vs-wordpress": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Shopify runs your store for you. WordPress with WooCommerce gives you full control. Compare costs, payment fees, support, security and SEO.",
    shortAnswer:
      "Shopify is a paid service made for selling, with hosting, security and support included. WordPress is free software for any kind of website, and the free WooCommerce plugin turns it into a store. Shopify Basic costs $29 a month billed yearly, or $39 billed monthly. With WordPress you pay for hosting, a domain and any paid extensions, and you look after the site yourself.",
    verdict:
      "Choose Shopify if you want to start selling without looking after hosting, updates or security, and want someone to ask for help at any hour. Choose WordPress with WooCommerce if you already have a WordPress site, publish a lot of articles, or want to be able to change any part of the store. Then you or your host take care of updates and backups.",
    quickAnswerTldr:
      "Shopify suits people who want a store that is run for them. WordPress with WooCommerce suits people who want full control and can look after a website.",
    quickAnswerKeyFact:
      "Shopify Basic costs $29 a month billed yearly, or $39 billed monthly, with hosting included. WordPress and WooCommerce are free, and WooCommerce puts hosting at $25 to $350 a month for most stores.",
    quickAnswerWinnerReason:
      "It depends on who looks after the store: Shopify does it for you, and WordPress leaves it to you, with more freedom in return.",
    dropKeyDifferences: ["Setup Time to Launch Store"],
    keyDifferences: {
      "Base Monthly Cost (2026)": {
        entityAValue: "Basic: $29 a month billed yearly, or $39 billed monthly, with hosting",
        entityBValue: "Free software; WooCommerce puts hosting at $25 to $350 a month for most stores",
        winner: "tie",
      },
      "Transaction Fees (per sale, 2026)": {
        entityAValue: "2.9% + 30¢ online on Basic in the US; 2% extra if you use another payment provider",
        entityBValue: "None from WordPress or WooCommerce; your payment provider charges its own fee",
        winner: "b",
      },
      "Customization Depth": {
        entityAValue: "Themes whose code you can edit, plus more than 21,000 apps",
        entityBValue: "Open source, so any part can be changed, plus thousands of plugins and themes",
        winner: "b",
      },
      "Built-in Payment Gateway Support (2026)": {
        entityAValue: "Shopify Payments, or over 100 other payment providers",
        entityBValue: "Needs WooCommerce, which offers 100+ payment gateways",
        winner: "a",
      },
      "Mobile App for Store Management": {
        entityAValue: "One app for iPhone, iPad and Android, for orders, products and the website",
        entityBValue: "The WooCommerce app for the shop, and the Jetpack app for the rest of the site",
        winner: "a",
      },
      "Average Time to Customer Support Response (2026)": {
        entityAValue: "Chat open 24/7 on all plans; phone on Plus and with POS Pro",
        entityBValue: "No support desk: public forums, plus whatever your web host offers",
        winner: "a",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "payment-processing-fees-per-transaction-",
      "code-customization-access",
      "customer-support-response-time",
      "security-compliance-automatic-updates-",
    ],
    attributeUnits: {
      "payment-processing-fees-per-transaction-": null,
      "code-customization-access": null,
      "customer-support-response-time": null,
      "security-compliance-automatic-updates-": null,
    },
    attributes: {
      "payment-processing-fees-per-transaction-": {
        Shopify: { valueText: "2.9% + 30¢ online on Basic in the US", valueNumber: null, winner: false },
        WordPress: { valueText: "Set by the payment provider you choose", valueNumber: null, winner: false },
      },
      "code-customization-access": {
        Shopify: { valueText: "Theme code: Liquid, HTML, CSS and JavaScript", winner: false },
        WordPress: { valueText: "All of it, because the software is open source", winner: true },
      },
      "customer-support-response-time": {
        Shopify: { valueText: "Chat open 24/7 on all plans; phone on Plus and with POS Pro", valueNumber: null, winner: true },
        WordPress: { valueText: "Public forums, plus whatever your web host offers", valueNumber: null, winner: false },
      },
      "security-compliance-automatic-updates-": {
        Shopify: { valueText: "Done for you: certified PCI DSS Level 1, with SSL switched on by default", winner: true },
        WordPress: { valueText: "Up to you or your host; WordPress updates itself on new sites, but plugins and themes only if you switch that on", winner: false },
      },
    },

    entityText: {
      Shopify: { bestFor: "People who want to sell online without looking after a website's hosting, updates and security." },
      WordPress: {
        shortDesc: "Free, open source software for websites, which the WooCommerce plugin turns into a store.",
        bestFor: "People who already use WordPress, publish a lot, or want full control and can look after a site.",
      },
    },
    prosCons: {
      Shopify: {
        "Launch a store in 30 minutes with drag-and-drop builder; no coding required":
          "No server to set up: add a product, choose a theme and connect a domain",
        "Native payment processing via Shopify Payments with competitive 2.9% + 30¢ rates":
          "Its own payment service, at 2.9% + 30¢ per online card payment on Basic in the US",
        "24/7 customer support included in all plans via chat, email, and phone":
          "Chat support 24/7 on all plans; phone support on Plus and with POS Pro",
        "Native iOS/Android app for managing store, orders, and inventory on-the-go":
          "App for iPhone, iPad and Android that handles orders, products and the website",
        "Automatic SSL, PCI compliance, security patches, and DDoS protection built-in":
          "Certified PCI DSS Level 1, with SSL switched on by default",
        "Higher recurring costs ($29–$299/month base) can strain margins for low-volume sellers":
          "Paid every month whatever you sell: from $29 billed yearly on Basic to $299 on Advanced",
        "Vendor lock-in: switching platforms is time-consuming and costly due to custom data migration":
          "Your design and apps don't move with you if you leave, although products and customers can be exported",
        "Limited code customization without hiring Shopify Plus developers; theme customization requires Liquid knowledge":
          "Changing a theme's code takes HTML, CSS and some knowledge of Liquid, Shopify's own template language",
      },
      WordPress: {
        "WordPress core is free; WooCommerce plugin is free; total platform cost starts at ~$10–50/month for hosting":
          "WordPress and WooCommerce are both free, with no monthly platform fee",
        "Unlimited customization: full access to source code and 58,000+ plugins/themes":
          "Open source, with thousands of plugins and themes to change how it looks and works",
        "No transaction fees on the platform itself; use Stripe, PayPal, Square (2.2%–2.9%) based on your choice":
          "No cut of your sales; you choose the payment provider and pay only its fee",
        "Full data ownership and portability; can migrate to any host or export everything easily":
          "Your content is yours: posts, pages, comments and users can be exported to another WordPress site",
        "Scales from small blogs to enterprise sites (used by 46% of all websites as of 2026)":
          "Works for any kind of site, and WordPress.org says it powers more than 43% of the web",
        "Steep learning curve and ongoing maintenance burden (updates, plugin conflicts, security patches require technical knowledge)":
          "More to learn, and you keep themes and plugins up to date",
        "No native 24/7 support from WordPress; reliant on hosting provider support quality":
          "No support desk of its own: you turn to public forums or your web host",
        "Security is user's responsibility: misconfigured sites are vulnerable to hacks; requires active monitoring and backups":
          "Security and backups are up to you or your host",
      },
    },

    faqAnswers: {
      "Which is cheaper long-term: Shopify or WordPress?":
        "It depends on your hosting and extensions. Shopify Basic is $29 a month billed yearly, or $39 billed monthly, with hosting included, and Advanced is $299 billed yearly. WordPress and WooCommerce are free, but WooCommerce says hosting costs $25 to $350 a month for most stores and paid extensions $29 to $299 a year each. On both, card payments cost extra. Add up the extensions and apps you need before you decide, because they often make the difference.",
      "Can I switch from Shopify to WordPress (or vice versa) later?":
        "Yes, but plan time for it. WooCommerce has a guide to moving from Shopify, and Shopify lets you export products and customers as CSV files. Your design, apps and plugins don't move, so you set those up again. Keep the old web addresses working with redirects so that you don't lose visitors from search engines.",
      "Which platform is more secure?":
        "Shopify asks less of you. Every Shopify store is covered by its PCI DSS Level 1 certification, and SSL is switched on by default. With WordPress, you or your host look after backups and security. A new site installs new versions of WordPress by itself, but for plugins and themes you have to switch automatic updates on, one by one.",
      "Does Shopify take a cut of my sales beyond transaction fees?":
        "No, not if you use Shopify Payments: then you pay the plan and the card fee, 2.9% + 30¢ online on Basic in the US. If you use another payment provider, Shopify adds 2% on Basic, 1% on Grow, 0.6% on Advanced or 0.2% on Plus. WordPress and WooCommerce take no cut, and you pay only your host and your payment provider.",
      "Which is better for SEO?":
        "Both can rank well. Shopify creates the sitemap, robots.txt file and canonical tags for you, and you can edit titles, descriptions and web addresses. WordPress says it is optimized for search engines from the start, and SEO plugins give you finer control. WordPress is the stronger choice if articles bring in most of your visitors.",
    },

    sources: [
      {
        claim: "Shopify: Basic is $29 a month billed yearly or $39 billed monthly, Advanced $299 billed yearly; card rates and fees for other providers",
        url: SHOPIFY_PRICING,
      },
      { claim: "Shopify: over 100 other payment providers", url: SHOPIFY_PAYMENTS },
      { claim: "Shopify: chat is open 24/7 on all plans, and who can phone", url: SHOPIFY_SUPPORT },
      { claim: "Shopify: editing theme code", url: SHOPIFY_CODE },
      { claim: "Shopify: the app for iPhone, iPad and Android", url: SHOPIFY_APP },
      { claim: "Shopify: PCI DSS Level 1 for all stores", url: SHOPIFY_PCI },
      { claim: "Shopify: sitemap, robots.txt, canonical tags and SSL are automatic", url: SHOPIFY_SEO },
      { claim: "Shopify: exporting your customers as a CSV file", url: SHOPIFY_CUSTOMERS },
      { claim: "Shopify: exporting products as a CSV file", url: SHOPIFY_PRODUCTS },
      { claim: "Shopify: more than 21,000 apps", url: SHOPIFY_COMPANY },
      { claim: "WordPress: free and open source, thousands of plugins and themes, more than 43% of the web", url: WORDPRESS_FEATURES },
      { claim: "WordPress: automatic updates for plugins and themes are switched on one by one", url: WORDPRESS_UPDATES },
      { claim: "WordPress: new sites update WordPress itself automatically", url: WORDPRESS_CORE_UPDATES },
      { claim: "WordPress: what you can export", url: WORDPRESS_EXPORT },
      { claim: "WordPress: getting started, and the public forums", url: WORDPRESS_STEPS },
      { claim: "WordPress: the Jetpack app works with sites you host yourself", url: WORDPRESS_APP },
      {
        claim: "WooCommerce: no platform fee or cut of sales, hosting at $25 to $350 a month, extensions at $29 to $299 a year",
        url: WOO_PRICING,
      },
      { claim: "WooCommerce: 100+ payment gateways", url: WOO_PLUGIN },
      { claim: "WooCommerce: its phone app", url: WOO_APP },
      { claim: "WooCommerce: moving a store from Shopify", url: WOO_FROM_SHOPIFY },
    ],
    retiredClaims: [
      "30 minutes",
      "2–8 hours",
      "30-minute",
      "~$10",
      "$0–$300",
      "2.2%",
      "2.2–2.9%",
      "150+",
      "24–48 hours",
      "48–72h",
      "58,000",
      "46%",
      "30–40%",
      "20–100+ hours",
      "$300–$1,000",
      "$10K–$500K",
      "$500K",
      "limited functionality compared",
      "Cart2Cart",
    ],
  },
};
