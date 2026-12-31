import type { ProductReview } from "./types";

export const WIX_REVIEW: ProductReview = {
  slug: "wix",
  verdict:
    "Wix is an easy way to get a site up without paying first: the free plan has no end date, and an AI assistant can build a first version. Two choices are hard to undo, though. A site can't move between Wix's editors, and it can't run anywhere but on Wix. If you plan to sell, budget $29 a month billed yearly, because Free and Light can't take payments.",
  goodFit: [
    "You want to try an idea for free, with no deadline",
    "Several people will edit the site: 2 on Light, 5 on Core, 10 on Business",
    "You run a small US shop and want sales tax and USPS rates worked out at checkout",
  ],
  lookElsewhere: [
    "You want to take payments for less than $29 a month, billed yearly",
    "You may want to move the site to another host one day",
    "You want to write your own code in the new editor, Harmony, which only lets you paste in an embed snippet",
  ],
  beforeYouStart: [
    {
      title: "Choose the editor before you build",
      text: "Harmony, launched in January 2026, comes with every plan. Wix doesn't offer a way to move a site between Harmony and its other editors, Wix Editor and Wix Studio.",
      sources: ["harmony"],
    },
    {
      title: "You can't switch the template later",
      text: "Once a site is created, it can't switch to another template. You make a new site and copy parts over. Wix's help page on this covers its older editors and doesn't mention Harmony.",
      sources: ["template"],
    },
    {
      title: "The site stays on Wix",
      text: "Wix says a site has to be hosted on its own servers to work properly, so leaving means building again.",
      sources: ["leaving"],
    },
  ],
  plans: [
    { name: "Free", price: "$0", gets: "500 MB, Wix ads and a Wix address, no payments" },
    { name: "Light", price: "$17", gets: "2 GB, 2 collaborators, your own domain, no payments" },
    { name: "Core", price: "$29", gets: "Online payments, 50 GB, 5 collaborators" },
    { name: "Business", price: "$39", gets: "100 GB, 10 collaborators" },
    { name: "Business Elite", price: "$159", gets: "Unlimited storage, 100 collaborators" },
  ],
  plansNote:
    "US prices a month, billed yearly, before tax. Billed monthly they are $24, $36, $46 and $172. Card payments through Wix cost 2.9% + $0.30 each.",
  plansSources: ["cost", "selling"],
  versus: {
    "squarespace-vs-wix":
      "Choose Wix to start free. Choose Squarespace to sell on the cheapest plan: its $19 Basic takes payments, for a 2% fee.",
    "framer-vs-wix": "Choose Wix if you have never designed a page. Choose Framer if you know design tools and want an open canvas.",
    "webflow-vs-wix": "Choose Wix for a first site. Choose Webflow to control how each part of the page is built.",
    "wordpress-vs-wix":
      "Choose Wix if you don't want to pick a host, a theme and plugins. Choose WordPress if you do, and want to change more.",
    "hostinger-vs-wix":
      "Choose Wix for a free plan that lasts. Choose Hostinger for the lowest starting price, if you can pay at least a year ahead.",
  },
  sources: {
    cost: { name: "Wix: How much is a Wix website?", url: "https://www.wix.com/blog/how-much-is-a-wix-website" },
    selling: { name: "Wix: Can I sell products with Wix?", url: "https://www.wix.com/blog/can-i-sell-products-with-wix" },
    harmony: { name: "Wix: What is Wix Harmony?", url: "https://www.wix.com/blog/what-is-wix-harmony" },
    embed: {
      name: "Wix Help: Embedding a link or HTML code in Harmony",
      url: "https://support.wix.com/en/article/wix-harmony-editor-embedding-a-link-or-html-code",
    },
    template: {
      name: "Wix Help: Switching your site template",
      url: "https://support.wix.com/en/article/switching-your-site-template",
    },
    leaving: {
      name: "Wix Help: Exporting or embedding your site elsewhere",
      url: "https://support.wix.com/en/article/exporting-or-embedding-your-wix-site-elsewhere",
    },
    squarespace: { name: "Squarespace: Pricing", url: "https://www.squarespace.com/pricing" },
    hostinger: { name: "Hostinger: Pricing", url: "https://www.hostinger.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Wix review: what building a site involves, which plan can take payments, the choices that are hard to undo, and how it compares with five rivals.",
};

export const SQUARESPACE_REVIEW: ProductReview = {
  slug: "squarespace",
  verdict:
    "Squarespace lets you sell from its cheapest plan, and every design has the same features, so the design you start with doesn't limit you later. There is no free plan: you get 14 days to try it, and then you need to pay to get back into your site. Check the fees on what you sell, because Basic takes 2% of store sales and 7% of courses and memberships.",
  goodFit: [
    "You want a small shop from $19 a month",
    "You have many pictures: storage and bandwidth have no caps, though video stops at 30 minutes on Basic",
    "You send invoices to clients, which every plan can do",
  ],
  lookElsewhere: [
    "You want a free site that stays online",
    "You sell courses, videos or memberships on a small plan, where the fee is 7% on Basic and 5% on Core",
    "You want to build on a phone: adding or moving blocks on a page needs a computer",
  ],
  beforeYouStart: [
    {
      title: "The fee depends on the plan and the product",
      text: "Physical goods, services and file downloads cost 2% on Basic and nothing from Core up. Courses, videos and memberships cost 7% on Basic, 5% on Core, 1% on Plus and nothing on Advanced. Card fees come on top.",
      sources: ["fees"],
    },
    {
      title: "A trial site can't take payments",
      text: "The trial runs 14 days, asks for no card and can be extended by 7. To sell, or to keep working after it ends, you need a paid plan.",
      sources: ["plans", "trial"],
    },
    {
      title: "Email marketing costs extra",
      text: "Email Campaigns is a separate subscription, not part of the website plans.",
      sources: ["campaigns"],
    },
  ],
  plans: [
    { name: "Basic", price: "$19", gets: "Selling with a 2% store fee, 2 contributors" },
    { name: "Core", price: "$29", gets: "No store fee, unlimited contributors, custom JavaScript" },
    { name: "Plus", price: "$49", gets: "1% fee on courses and memberships, card rate of 2.7% + $0.30" },
    { name: "Advanced", price: "$99", gets: "No Squarespace fee on sales, card rate of 2.5% + $0.30" },
  ],
  plansNote:
    "US prices a month, billed yearly, before tax. Billed monthly they are $25, $39, $65 and $139. The card rate on Basic and Core is 2.9% + $0.30.",
  plansSources: ["pricing", "fees", "plans"],
  versus: {
    "webflow-vs-squarespace":
      "Choose Squarespace for a finished site without learning how web pages are built. Choose Webflow for a designer's control over each element.",
    "squarespace-vs-wix":
      "Choose Squarespace to start selling from $19 a month. Choose Wix for a free plan. At $29 a month, neither takes a cut of store sales.",
    "hostinger-vs-squarespace":
      "Choose Squarespace to pay month by month if you like. Choose Hostinger for the lowest starting price, paid at least a year ahead and higher at renewal.",
  },
  sources: {
    pricing: { name: "Squarespace: Pricing", url: "https://www.squarespace.com/pricing" },
    fees: {
      name: "Squarespace Help: Transaction fees and payment rates",
      url: "https://support.squarespace.com/hc/en-us/articles/27853679334157-Transaction-fees-and-payment-processing-rates",
    },
    plans: {
      name: "Squarespace Help: Choose the right plan",
      url: "https://support.squarespace.com/hc/en-us/articles/206536797-Choose-the-right-Squarespace-plan",
    },
    campaigns: {
      name: "Squarespace Help: Email Campaigns pricing",
      url: "https://support.squarespace.com/hc/en-us/articles/360002123507-Email-Campaigns-pricing-billing-and-invoices",
    },
    design: {
      name: "Squarespace Help: How site templates work",
      url: "https://support.squarespace.com/hc/en-us/articles/216562268-How-site-templates-work-in-versions-7-0-and-7-1",
    },
    trial: {
      name: "Squarespace Help: Start a trial site",
      url: "https://support.squarespace.com/hc/en-us/articles/206536827-Start-a-Squarespace-trial-site",
    },
    invoices: {
      name: "Squarespace Help: Everything you can do with Squarespace",
      url: "https://support.squarespace.com/hc/en-us/articles/5237452094989-Everything-you-can-do-with-Squarespace",
    },
    wix: { name: "Wix: Can I sell products with Wix?", url: "https://www.wix.com/blog/can-i-sell-products-with-wix" },
    hostinger: { name: "Hostinger: Pricing", url: "https://www.hostinger.com/pricing" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Squarespace review: how building works, the fees on each plan, what happens after the 14-day trial, and how it compares with three rivals.",
};

export const SHOPIFY_REVIEW: ProductReview = {
  slug: "shopify",
  verdict:
    "Shopify is a shop first and a website second. Orders, stock and customers come before page design, and you never look after a server. The monthly price is only part of the cost: card fees come on top, plus 2% of each sale on Basic if you don't use Shopify's own payments. If you sell a few things beside a blog, it is more than you need.",
  goodFit: [
    "Selling is the main job of your site",
    "You also sell on Amazon: a Shopify app keeps both in step, free for the first 50 orders a month",
    "You want help at any hour: chat support is open day and night on every plan",
  ],
  lookElsewhere: [
    "The shop is a small part of a content site",
    "Several people need their own login on Basic, which covers only the store owner",
    "You want to keep your own payment provider without an extra fee",
  ],
  beforeYouStart: [
    {
      title: "Your payment provider changes the price",
      text: "Shopify's own payments cost 2.9% + 30¢ per online sale on Basic, and less on higher plans. If you use another provider, Shopify adds 2% on Basic, 1% on Grow and 0.6% on Advanced, on top of what that provider charges.",
      sources: ["pricing"],
    },
    {
      title: "The $1 months are an opening offer",
      text: "On most plans you get 3 days free, then pay $1 a month for 3 months. After that you pay the regular price.",
      sources: ["pricing"],
    },
    {
      title: "Changing a theme's code takes some skill",
      text: "You can edit it, but Shopify advises that only if you know HTML and CSS and the basics of Liquid, its template language.",
      sources: ["code"],
    },
  ],
  plans: [
    { name: "Basic", price: "$29", gets: "Owner login only, card rate of 2.9% + 30¢" },
    { name: "Grow", price: "$79", gets: "5 staff accounts, card rate of 2.7% + 30¢" },
    { name: "Advanced", price: "$299", gets: "15 staff accounts, card rate of 2.5% + 30¢" },
    { name: "Plus", price: "From $2,300", gets: "For large companies, card rate of 2.25% + 30¢" },
  ],
  plansNote:
    "US prices a month. Tax may be added. Basic, Grow and Advanced are billed yearly; billed monthly they are $39, $105 and $399. Plus is $2,300 on a 3-year term and $2,500 on a 1-year term. Card rates are for online sales.",
  plansSources: ["pricing", "plus"],
  versus: {
    "shopify-vs-wordpress": "Choose Shopify if the shop comes first. Choose WordPress if the articles do, and the shop can be a plugin.",
    "shopify-vs-woocommerce":
      "Choose Shopify to leave hosting and updates to someone else. Choose WooCommerce if you already run WordPress and can look after it.",
    "amazon-vs-shopify":
      "Choose Shopify for your own store and customer list. Choose Amazon to reach people who already shop there.",
    "hostinger-vs-shopify": "Choose Shopify for a shop you plan to grow. Choose Hostinger to test a small one for less.",
  },
  sources: {
    pricing: { name: "Shopify: Pricing", url: "https://www.shopify.com/pricing" },
    plus: {
      name: "Shopify Help: The Shopify Plus plan",
      url: "https://help.shopify.com/en/manual/intro-to-shopify/pricing-plans/plans-features/shopify-plus-plan",
    },
    support: {
      name: "Shopify Help: Contact support",
      url: "https://help.shopify.com/en/manual/your-account/contact-shopify-support",
    },
    code: {
      name: "Shopify Help: Edit theme code",
      url: "https://help.shopify.com/en/manual/online-store/themes/customizing-themes/edit-code/edit-theme-code",
    },
    amazon: { name: "Shopify App Store: Marketplace Connect", url: "https://apps.shopify.com/marketplace-connect" },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Shopify review: what running a shop on it involves, card rates and staff accounts by plan, the extra 2% to watch for, and four alternatives.",
};

export const HOSTINGER_REVIEW: ProductReview = {
  slug: "hostinger",
  title: "Hostinger AI Builder",
  verdict:
    "Hostinger is a cheap way to a simple site, if you can pay up front. Premium's $1.99 a month is for 48 months bought at once, and it renews at $10.99. In return, one plan covers the builder and the hosting for three sites. Building by chatting with the AI uses credits that are given once, so many changes can cost extra. The drag-and-drop mode uses none.",
  goodFit: [
    "You want one to three simple sites for the least money",
    "You are testing a small shop: Unlimited is $35.88 for the first year, and Hostinger takes no cut of your sales",
    "You want to be able to download your site's code, which works for sites built in the AI chat mode",
  ],
  lookElsewhere: [
    "You want to pay month by month: the advertised prices need a year or more up front",
    "You expect to rebuild with AI again and again",
    "You want a free site that stays online: there is only a 7-day trial, and you can't publish during it",
  ],
  beforeYouStart: [
    {
      title: "Look at the renewal price",
      text: "Plans renew a year at a time, at $10.99 a month on Premium, $16.99 on Unlimited and $25.99 on Pro. That is about $132, $204 and $312 a year.",
      sources: ["pricing"],
    },
    {
      title: "AI credits don't refill",
      text: "Plans come with 250, 500 or 1,000 credits, given once. Only the AI chat mode uses them. After that you buy more, and what you buy expires after 3 months.",
      sources: ["builder", "credits"],
    },
    {
      title: "Store tools are free for one year",
      text: "Unlimited and Pro include them for the first year. The store subscription is billed separately from the plan, and we found no price for keeping it after that.",
      sources: ["builder", "store", "modes"],
    },
    {
      title: "Older reviews describe another product",
      text: "Hostinger's Website Builder and Horizons became AI Builder in August 2026.",
      sources: ["changelog"],
    },
  ],
  plans: [
    { name: "Premium", price: "$1.99", gets: "3 websites, 20 GB, 250 AI credits; $95.52 up front" },
    { name: "Unlimited", price: "$2.99", gets: "Store tools for a year, 500 AI credits; $143.52 up front, or $35.88 for 12 months" },
    { name: "Pro", price: "$6.99", gets: "Store tools for a year, 1,000 AI credits; $335.52 up front, or $83.88 for 12 months" },
  ],
  plansNote:
    "US prices a month for 48 months paid up front, before tax. They are sale prices seen on December 31, 2026, with no end date shown, so check them before you buy.",
  plansSources: ["pricing", "builder", "store"],
  versus: {
    "hostinger-vs-wix": "Choose Hostinger for the lowest starting price. Choose Wix for a free plan that lasts and a set number of people who can edit.",
    "hostinger-vs-squarespace":
      "Choose Hostinger for the lowest starting price. Choose Squarespace to start without paying a year up front.",
    "hostinger-vs-shopify": "Choose Hostinger to open a small shop cheaply. Choose Shopify if selling is the whole business.",
    "hostinger-vs-lovable":
      "Both can build web apps. Choose Hostinger if you mostly need a website, with hosting included. Choose Lovable if the app itself is the product.",
  },
  sources: {
    pricing: { name: "Hostinger: Pricing", url: "https://www.hostinger.com/pricing" },
    builder: { name: "Hostinger: AI Builder pricing", url: "https://www.hostinger.com/horizons/pricing" },
    store: { name: "Hostinger: Ecommerce plans", url: "https://www.hostinger.com/ecommerce-website" },
    credits: {
      name: "Hostinger Help: AI credits in AI Builder",
      url: "https://www.hostinger.com/support/11136677-hostinger-ai-builder-agentic-mode-ai-credits/",
    },
    modes: {
      name: "Hostinger Help: Manual and Agentic mode",
      url: "https://www.hostinger.com/support/10683629-hostinger-ai-builder-difference-between-manual-agentic-mode/",
    },
    trial: {
      name: "Hostinger Help: Try AI Builder for free",
      url: "https://www.hostinger.com/support/11131062-hostinger-ai-builder-how-to-try-it-for-free/",
    },
    code: {
      name: "Hostinger Help: Export your site's code",
      url: "https://www.hostinger.com/support/10771345-hostinger-ai-builder-agentic-mode-how-to-export-code/",
    },
    changelog: {
      name: "Hostinger: Horizons and Website Builder become AI Builder",
      url: "https://www.hostinger.com/changelog/horizons--website-builder-become-ai-builder",
    },
  },
  checkedOn: "2026-12-31",
  publishedAt: "2026-12-31",
  updatedAt: "2026-12-31",
  metaDescription:
    "Hostinger AI Builder review: what it's like to build with, the real renewal prices, how AI credits work, and how it compares with four rivals.",
};
