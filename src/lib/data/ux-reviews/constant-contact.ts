import type { UxProfile } from "./types";

/**
 * We found no page where Constant Contact clears pictures of its product for publication.
 * Its getting started video is hosted on Wistia, not YouTube. So this uses our own
 * drawing, with a link to the guide that holds that video.
 */
export const CONSTANT_CONTACT_UX: UxProfile = {
  slug: "constant-contact",
  name: "Constant Contact",
  feel: "Step by step: a checklist on the home page leads you to your first email, and support answers the phone.",
  media: {
    kind: "drawing",
    drawing: "menu-and-launch-checklist",
    alt: "Simple drawing of a home page with a menu on the left that has drop-down items, and a checklist of recommended first steps in the middle",
    caption: "Our drawing of the layout. The real screen is in the maker's own getting started video.",
    credit: {
      name: "Constant Contact Help: Getting started",
      url: "https://knowledgebase.constantcontact.com/email-digital-marketing/articles/KnowledgeBase/23260-Tutorial-Getting-started-playlist?lang=en_US",
    },
  },
  notes: {
    setup: {
      text: "The home page shows a checklist of first steps. You confirm your email address, save your logo and colors, add contacts by hand or from a file, then pick a template. The free trial lasts 30 days, with up to 100 emails sent in total.",
      sources: ["start", "trial"],
    },
    learning: {
      text: "The menu on the left is grouped under names such as Contacts, Marketing and Assets, where your logo and colors are kept. The newest idea for most people is an automation path: messages that go out one after another, with waits and splits between them.",
      sources: ["start", "paths"],
    },
    daily: {
      text: "Pick a template, write or let the AI write, preview, send a test, then schedule. Lite has one ready-made automation and Standard has three. Building your own takes Premium. Phone and chat support come with every plan.",
      sources: ["start", "pricing"],
    },
    phone: {
      text: "iPhone and Android. You can write and send emails, add contacts by scanning a business card, post to social media and see opens and clicks. Posting to TikTok works only on a computer.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report for Constant Contact. In an older community thread, staff sent a question about one to the company's legal team, and pointed to a guide on writing emails that work with screen readers.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Constant Contact Help: Getting started",
      url: "https://knowledgebase.constantcontact.com/email-digital-marketing/articles/KnowledgeBase/23260-Tutorial-Getting-started-playlist?lang=en_US",
    },
    trial: {
      name: "Constant Contact Community: What is included in the 30 day free trial?",
      url: "https://community.constantcontact.com/ask-the-community/post/what-is-included-in-the-30-day-free-trial-cAMYpgqkE336Kbz",
    },
    paths: {
      name: "Constant Contact Help: Welcome new subscribers using the Automation Path Builder",
      url: "https://knowledgebase.constantcontact.com/articles/KnowledgeBase/45142-Set-up-an-automated-customer-journey-to-welcome-your-new-subscribers?lang=en_US",
    },
    pricing: { name: "Constant Contact: Pricing", url: "https://www.constantcontact.com/pricing" },
    phone: { name: "Constant Contact: Mobile app", url: "https://www.constantcontact.com/features/mobile-marketing" },
    accessibility: {
      name: "Constant Contact Community: How do I request a VPAT (accessibility) document?",
      url: "https://community.constantcontact.com/ask-the-community/post/request-voluntary-product-accessibility-template-OlcIVgNKbXf166R",
    },
  },
  checkedOn: "2026-11-05",
};
