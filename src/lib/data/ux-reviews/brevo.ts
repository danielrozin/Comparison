import type { UxProfile } from "./types";

/**
 * Called Sendinblue until May 4, 2023. We found no page where Brevo clears pictures of
 * its product for publication, and no video that we could confirm as its own. So this
 * uses our own drawing, with a link to its overview of the screen.
 */
export const BREVO_UX: UxProfile = {
  slug: "brevo",
  name: "Brevo",
  feel: "Several tools in one account: email first, with chat, sales and online store features in the same menu.",
  media: {
    kind: "drawing",
    drawing: "suite-menu-and-usage",
    alt: "Simple drawing of a home page with a menu of tools on the left, shortcuts and a planning card in the middle, and a bar that shows how much of the plan is used",
    caption: "Our drawing of the layout. Brevo describes the real screen in its own overview.",
    credit: {
      name: "Brevo Help: Overview of the Brevo platform",
      url: "https://help.brevo.com/hc/en-us/articles/33456241984914-Overview-of-the-Brevo-platform",
    },
  },
  notes: {
    setup: {
      text: "You can begin on the free plan. You land on a home page with shortcuts to key actions, your planning, contacts and plan usage. For a Shopify store, an app called Brevo PushOwl brings in customers, products and orders.",
      sources: ["overview", "free", "shopify"],
    },
    learning: {
      text: "The menu on the left also lists tools you may not need, such as Conversations for website chat and Transactional for receipts and other automatic messages. Paid plans go by how many emails you send a month, and that also sets how many contacts you can keep.",
      sources: ["overview", "prices"],
    },
    daily: {
      text: "The free plan sends up to 300 emails a day, so a longer list takes several days. It's for one user, puts a Sent with Brevo mark on emails and leaves out landing pages. On Free and Starter, up to 2,000 contacts can enter automations.",
      sources: ["free", "features"],
    },
    phone: {
      text: "Two iPhone and Android apps with narrow jobs: Conversations, to answer chats from your website, and Phone, for calls with the Sales Advanced package. We found no app for your email campaigns.",
      sources: ["chatApp", "phoneApp"],
    },
    accessibility: {
      text: "We found no public accessibility report for Brevo, and no accessibility statement on its website or in its help center.",
      sources: ["facts", "overview"],
    },
  },
  sources: {
    overview: {
      name: "Brevo Help: Overview of the Brevo platform",
      url: "https://help.brevo.com/hc/en-us/articles/33456241984914-Overview-of-the-Brevo-platform",
    },
    free: {
      name: "Brevo Help: What are the limits of the Free plan?",
      url: "https://help.brevo.com/hc/en-us/articles/208580669-FAQs-What-are-the-limits-of-the-Free-plan",
    },
    shopify: {
      name: "Brevo Help: Brevo PushOwl app for Shopify",
      url: "https://help.brevo.com/hc/en-us/articles/360014912879-Brevo-PushOwl-app-for-Shopify-Connect-your-Shopify-store-with-Brevo-PushOwl",
    },
    prices: { name: "Brevo: Price list", url: "https://www.brevo.com/pricing.md" },
    features: { name: "Brevo: All features by plan", url: "https://www.brevo.com/pricing/see-all-features/" },
    chatApp: {
      name: "Brevo Help: The Conversations mobile app",
      url: "https://help.brevo.com/hc/en-us/articles/5744139225106-Discover-the-Conversations-mobile-app",
    },
    phoneApp: {
      name: "Brevo Help: The Phone desktop and mobile apps",
      url: "https://help.brevo.com/hc/en-us/articles/10566359513106-Discover-the-Phone-desktop-and-mobile-apps",
    },
    facts: { name: "Brevo: Facts at a glance", url: "https://www.brevo.com/facts/" },
  },
  checkedOn: "2026-12-19",
};
