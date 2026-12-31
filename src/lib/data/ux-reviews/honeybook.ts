import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, and read no
 * YouTube title we could confirm. So this uses our own drawing, with a link to
 * HoneyBook's own help page on its homepage, which shows the real screen.
 */
export const HONEYBOOK_UX: UxProfile = {
  slug: "honeybook",
  name: "HoneyBook",
  feel: "Client first: new inquiries, messages and tasks greet you, and the money sits beside them.",
  media: {
    kind: "drawing",
    drawing: "assistant-and-overview",
    alt: "Simple drawing of a homepage with a chat box at the top, a bar with four figures under it, and blocks for leads, tasks and a calendar below",
    caption: "Our drawing of the layout. The real screen is on HoneyBook's own help page.",
    credit: {
      name: "HoneyBook Help: About your HoneyBook homepage",
      url: "https://help.honeybook.com/en/articles/5339081-your-honeybook-dashboard",
    },
  },
  notes: {
    setup: {
      text: "You can try it for 30 days without a card. HoneyBook's checklist then has you import your clients and contracts, connect your email and calendar, add your logo and set up your pipeline, the list of stages a client goes through.",
      sources: ["trial", "checklist"],
    },
    learning: {
      text: "The homepage opens with HoneyBook's AI chat. Under it, a bar counts new leads, unread messages and tasks, followed by blocks such as calendar, payments and recent activity. You can hide or move them. The work for each client sits in a project.",
      sources: ["homepage", "mobile"],
    },
    daily: {
      text: "Proposals, contracts, invoices and payments are on every plan, with no limit on clients or projects. Automations, the scheduler for booking meetings and the link to QuickBooks Online start on Essentials.",
      sources: ["pricing"],
    },
    phone: {
      text: "iPhone and Android, for messages, projects, files, tasks and new inquiries. Refunds, lead forms, bookkeeping and company settings need a computer. The app is for you, not your clients: they open their pages in the phone's browser.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report from HoneyBook on its website or in its help center.",
      sources: ["helpHome"],
    },
  },
  sources: {
    trial: { name: "HoneyBook: Key facts", url: "https://www.honeybook.com/ai-information" },
    pricing: { name: "HoneyBook: Pricing", url: "https://www.honeybook.com/pricing" },
    checklist: {
      name: "HoneyBook Help: Getting started checklist",
      url: "https://help.honeybook.com/en/articles/11253377-getting-started-checklist",
    },
    homepage: {
      name: "HoneyBook Help: About your HoneyBook homepage",
      url: "https://help.honeybook.com/en/articles/5339081-your-honeybook-dashboard",
    },
    mobile: {
      name: "HoneyBook Help: Key features on mobile",
      url: "https://help.honeybook.com/en/articles/2673568-honeybook-on-mobile-key-features-for-small-business-owners",
    },
    helpHome: { name: "HoneyBook Help Center", url: "https://help.honeybook.com/en/" },
  },
  checkedOn: "2026-12-30",
};
