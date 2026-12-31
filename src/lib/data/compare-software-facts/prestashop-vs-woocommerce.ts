// PrestaShop vs WooCommerce (/compare/prestashop-vs-woocommerce), checked Dec 31, 2026.
//
// Market shares, feature counts, setup hours and page speeds had no source. PrestaShop
// says it has more than 2,400 modules (the page said 6,000+), and WooCommerce says
// its own Marketplace has over 1,000 extensions (the page said 70,000+, which mixed
// in WordPress plugins). WooCommerce puts hosting for most stores at $25 to $350 a
// month (the page said $5 to $15). PrestaShop also sells a Hosted plan. Its prices are
// in euros only, so they stay in euros.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const PRESTA_OFFERS = "https://prestashop.com/prestashop-offers/";
const PRESTA_CLASSIC = "https://prestashop.com/prestashop-offers/classic/";
const PRESTA_DISCOVER = "https://prestashop.com/discover-prestashop/";
const PRESTA_PLATFORM = "https://prestashop.com/ecommerce-platform/";
const PRESTA_INSTALL = "https://docs.prestashop-project.org/v.9-documentation/getting-started/installing-prestashop";
const PRESTA_REQUIREMENTS = "https://devdocs.prestashop-project.org/9/basics/installation/system-requirements/";
const PRESTA_PRODUCTS =
  "https://docs.prestashop-project.org/v.9-documentation/user-guide/selling/managing-catalog/managing-products-1";
const PRESTA_SEO =
  "https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/shop-parameters/traffic/seo-and-urls";
const PRESTA_IMPORT =
  "https://docs.prestashop-project.org/v.9-documentation/user-guide/configuring-shop/advanced-parameters/import";
const WOO_PLUGIN = "https://wordpress.org/plugins/woocommerce/";
const WOO_PRICING = "https://woocommerce.com/pricing/";
const WOO_ABOUT = "https://woocommerce.com/woocommerce/";
const WOO_INSTALL = "https://woocommerce.com/document/installing-uninstalling-woocommerce/";
const WOO_PRODUCTS = "https://woocommerce.com/document/managing-products/add-product/";
const WOO_MIGRATE = "https://woocommerce.com/document/presta-data-migrator/";
const WORDPRESS_FEATURES = "https://wordpress.org/about/features/";

export const PRESTASHOP_VS_WOOCOMMERCE: Record<string, CompareContentOverride> = {
  "prestashop-vs-woocommerce": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "PrestaShop is its own shop software. WooCommerce adds a shop to a WordPress site. Compare costs, setup, built-in features, add-ons, SEO and hosting.",
    shortAnswer:
      "PrestaShop is free software made only for running a shop, and it stands on its own. WooCommerce is a free plugin that adds a shop to a WordPress site. Neither charges for the software, so you pay for hosting, a domain and any paid add-ons. WooCommerce is quicker to add if you already use WordPress. PrestaShop asks for more technical work, or you can take its Hosted plan.",
    verdict:
      "Choose WooCommerce if you already have a WordPress site, or want articles and a shop in one place. Reviewers on G2 rate it easier to use and set up than PrestaShop. Choose PrestaShop if you want software made only for selling, with stock, product packs and several shops in one back office, and you can look after a server or pay for its Hosted plan.",
    quickAnswerTldr:
      "WooCommerce suits people who use WordPress or want an easier start. PrestaShop suits shops that want separate software made only for selling.",
    quickAnswerKeyFact:
      "Both are free to download. WooCommerce says hosting costs $25 to $350 a month for most stores. PrestaShop also sells a Hosted plan from €24 a month plus VAT, billed yearly.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on what you have today: WooCommerce for a WordPress site, PrestaShop for a shop that stands on its own.",
    dropKeyDifferences: ["Global Market Share (2025)"],
    keyDifferences: {
      "Minimum Monthly Cost (Self-Hosted)": {
        entityAValue: "No fee for the software; you pay for hosting and a domain",
        entityBValue: "No fee for the plugin; WooCommerce puts hosting at $25 to $350 a month for most stores",
        winner: "tie",
      },
      "Setup Complexity": {
        entityAValue: "Create a database, upload the files and run a six-step installer",
        entityBValue: "Add the plugin to a WordPress site and follow a setup wizard",
        winner: "b",
      },
      "Built-in E-Commerce Features": {
        entityAValue: "Product variations, packs, virtual products, stock, SEO fields and several shops in one back office",
        entityBValue: "Product variations, downloads, stock and shipping options; more through extensions",
        winner: "a",
      },
      "Available Extensions/Plugins (Official Marketplace)": {
        entityAValue: "More than 2,400 modules and over 800 themes",
        entityBValue: "Over 1,000 extensions, and thousands of WordPress plugins besides",
        winner: "tie",
      },
      "Hosting Flexibility": {
        entityAValue: "A server with PHP 8.1 or later and MySQL or MariaDB, or PrestaShop's Hosted plan",
        entityBValue: "Any host that runs WordPress 7.1 and PHP 7.4 or later",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["native-e-commerce-features", "wordpress-integration-requirement"],
    attributeUnits: { "native-e-commerce-features": null, "wordpress-integration-requirement": null },
    attributes: {
      "native-e-commerce-features": {
        PrestaShop: {
          valueText: "Product variations, packs, virtual products, stock, SEO fields and several shops in one back office",
          valueNumber: null,
          winner: true,
        },
        WooCommerce: {
          valueText: "Product variations, downloads, stock and shipping options; more through extensions",
          valueNumber: null,
          winner: false,
        },
      },
      "wordpress-integration-requirement": {
        PrestaShop: { valueText: "Not needed: it runs on its own", winner: false },
        WooCommerce: { valueText: "Needed: it is a WordPress plugin", winner: false },
      },
    },

    entityText: {
      PrestaShop: {
        shortDesc: "Free, open source software for running an online shop, with a paid Hosted plan for people who don't want to run a server.",
        bestFor: "Shops that want software made only for selling and don't need WordPress.",
      },
      WooCommerce: {
        shortDesc: "Free, open source plugin that adds a shop to a WordPress site.",
        bestFor: "People who already use WordPress, and small shops that want an easier start.",
      },
    },
    prosCons: {
      PrestaShop: {
        "150+ built-in e-commerce features (inventory, multi-currency, customer segmentation) without plugins":
          "Stock, product packs, variations and several shops in one back office are built in",
        "Comprehensive admin panel designed specifically for retail operations":
          "A back office made only for a shop, in three parts: Sell, Improve and Configure",
        "Strong international support with 80+ language packs and multi-region taxation": "Available in more than 75 languages",
        "Active community with 3,000+ trained PrestaShop developers globally":
          "More than 250 PrestaShop Experts around the world can help you with a shop",
        "Steeper learning curve; requires technical knowledge to customize effectively":
          "You create the database, upload the files and look after the server yourself, unless you take the Hosted plan",
        "Smaller ecosystem limits third-party extension availability (6,000 vs WooCommerce's 70,000+)":
          "Add-ons come from PrestaShop's own marketplace, with more than 2,400 modules, and can't draw on WordPress plugins",
        "Lower SEO performance by default compared to WordPress-based alternatives":
          "Readable web addresses need a server that supports URL rewriting",
      },
      WooCommerce: {
        "Lowest barrier to entry; free plugin on top of free WordPress (combined $0 licensing cost)":
          "Free plugin on top of free WordPress, with no monthly platform fee and no cut of your sales",
        "70,000+ plugins and 10,000+ themes available via official marketplace":
          "Over 1,000 extensions in its own Marketplace, and it works with WordPress themes and plugins",
        "Integrates seamlessly with WordPress's 43% global website market share (2025)":
          "Runs inside WordPress, so articles and the shop share one site",
        "Massive community support with documented solutions for 95%+ of common issues":
          "More than 7 million active installations, with public documentation and support forums",
        "Superior SEO capabilities built on WordPress's proven search engine optimization strengths":
          "Uses WordPress's search engine settings, and SEO plugins can add more",
        "Requires purchasing and installing additional plugins for core features (resulting in extension bloat)":
          "Many extra functions need paid extensions, which cost $29 to $299 a year each",
        "Performance degrades with 50+ plugins due to WordPress overhead and compatibility conflicts":
          "You keep the shop plugin and every extension up to date yourself, or switch on automatic updates for each",
        "Vendor lock-in to WordPress ecosystem limits migration options": "It only works as part of a WordPress site",
      },
    },

    faqAnswers: {
      "Which platform is cheaper to start an online store?":
        "Neither charges for the software, so the difference is hosting and add-ons. WooCommerce says hosting costs $25 to $350 a month for most stores and that paid extensions cost $29 to $299 a year each. PrestaShop Classic is a free download without hosting or a domain. PrestaShop also sells a Hosted plan with hosting and support included: €24 a month billed yearly, or €29 billed monthly, plus VAT. It lists that price in euros only.",
      "Can I migrate my store from PrestaShop to WooCommerce or vice versa?":
        "Yes, in both directions, but plan time for it. For PrestaShop to WooCommerce, the WooCommerce Marketplace has an extension called Presta Data Migrator that brings over products, customers, orders and reviews. For the other direction, PrestaShop can import products, categories, customers and addresses from CSV files that you prepare. Your design and extra functions don't move, so you set those up again.",
      "Which is better for SEO?":
        "Both cover the basics. WordPress says it is optimized for search engines from the start, and SEO plugins give you finer control. PrestaShop has page titles, readable web addresses, canonical addresses and a robots.txt generator built in, though readable addresses need a server that supports URL rewriting. WooCommerce has an edge if you plan to publish a lot of articles, because the shop is part of a WordPress site.",
      "What's the difference in performance and page load speed?":
        "Neither company publishes a speed figure we could check. For both, speed depends mostly on your hosting, your theme and how many add-ons you install. PrestaShop recommends at least 512 MB of memory per script and a recent PHP version. For WooCommerce, PHP 8.0 or later is recommended.",
      "Which platform has better payment gateway integration?":
        "WooCommerce has the longer list: more than 100 payment gateways, including Stripe, PayPal and Square, most of them as extensions. PrestaShop says more than 50 payment solutions are available, including PayPal, Stripe and Apple Pay. Check first that the one you need works in your country.",
    },

    sources: [
      { claim: "PrestaShop: Classic is a free download without hosting; Hosted is €24 a month billed yearly or €29 monthly, before VAT", url: PRESTA_OFFERS },
      { claim: "PrestaShop: over 75 languages and more than 250 PrestaShop Experts", url: PRESTA_CLASSIC },
      { claim: "PrestaShop: more than 2,400 modules, over 800 themes and several shops in one back office", url: PRESTA_DISCOVER },
      { claim: "PrestaShop: more than 50 payment solutions", url: PRESTA_PLATFORM },
      { claim: "PrestaShop: how to install it", url: PRESTA_INSTALL },
      { claim: "PrestaShop: PHP, database and memory it needs", url: PRESTA_REQUIREMENTS },
      { claim: "PrestaShop: product types, stock and SEO fields", url: PRESTA_PRODUCTS },
      { claim: "PrestaShop: readable and canonical addresses, robots.txt", url: PRESTA_SEO },
      { claim: "PrestaShop: importing products and customers from files", url: PRESTA_IMPORT },
      { claim: "WooCommerce: version requirements, 7+ million active installations, 100+ payment gateways", url: WOO_PLUGIN },
      {
        claim: "WooCommerce: no platform fee or cut of sales, hosting at $25 to $350 a month, extensions at $29 to $299 a year",
        url: WOO_PRICING,
      },
      { claim: "WooCommerce: over 1,000 extensions in its Marketplace", url: WOO_ABOUT },
      { claim: "WooCommerce: product types and stock settings", url: WOO_PRODUCTS },
      { claim: "WooCommerce: installing the plugin and the setup wizard", url: WOO_INSTALL },
      { claim: "WooCommerce: an extension that moves a PrestaShop store", url: WOO_MIGRATE },
      { claim: "WordPress: search engine settings, and thousands of plugins", url: WORDPRESS_FEATURES },
    ],
    retiredClaims: [
      "42%",
      "1.5%",
      "2.8x",
      "150+",
      "6,000",
      "70,000",
      "10,000+ themes",
      "$5–15",
      "$50–150",
      "$60–120",
      "80+ language",
      "3,000+ trained",
      "95%+",
      "50+ plugins",
      "1.2–1.8",
      "2.0–3.5",
      "30–40%",
      "20–40 hours",
      "75+ gateways",
      "4–8 hours",
    ],
  },
};
