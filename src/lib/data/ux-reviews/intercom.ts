import type { UxProfile } from "./types";

/**
 * The company Intercom has been called Fin since May 12, 2026 ("Today Intercom becomes
 * Fin"). The helpdesk kept its name: the post calls Intercom "the name of our customer
 * service software platform". We found no page that clears pictures of it for publication,
 * and could not confirm a video as the maker's own. So this uses our own drawing, with a
 * link to the maker's own guide to the Inbox.
 */
export const INTERCOM_UX: UxProfile = {
  slug: "intercom",
  aliases: ["intercom-support"],
  name: "Intercom",
  feel: "One shared inbox: your team works through a list of customer conversations, with an AI agent answering what it can.",
  media: {
    kind: "drawing",
    drawing: "support-inbox",
    alt: "Simple drawing of a support inbox with a list of conversations on the left, the open chat in the middle and details about the customer on the right",
    caption: "Our drawing of the layout. Intercom explains the real screen in its own guide.",
    credit: {
      name: "Intercom Help: The Inbox explained",
      url: "https://www.intercom.com/help/en/articles/6258745-the-inbox-explained",
    },
  },
  notes: {
    setup: {
      text: "You start with a 14-day trial and need no card. New conversations land in a list called Unassigned, until a teammate takes them or a workflow hands them out. The company was renamed Fin in May 2026, but the helpdesk is still called Intercom.",
      sources: ["pricingFaq", "inbox", "renamed"],
    },
    learning: {
      text: "Each conversation is open, snoozed or closed. Teams have inboxes of their own, and a view is a saved filter that shows matching conversations as they come in. The AI agent, Fin, is charged for each outcome, on top of the seats.",
      sources: ["inbox", "plans"],
    },
    daily: {
      text: "You pick a conversation from the list, reply at the bottom, and see earlier and similar conversations at the right. Ctrl or Command and K opens a menu of actions. Automation built with workflows needs the Advanced plan.",
      sources: ["inbox", "plans"],
    },
    phone: {
      text: "iPhone and Android, for replies, notes, tags and handing over a conversation. You can send pictures, but you can't attach other files, create tickets or see reports there. Intercom says the app is in maintenance mode: it fixes serious faults and adds nothing new.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Intercom publishes a report on the chat window your customers see, checked in January 2026: it largely supports WCAG 2.2 AA. The app your team works in has not been checked against that standard.",
      sources: ["messenger"],
    },
  },
  sources: {
    pricingFaq: { name: "Intercom Help: Pricing FAQs", url: "https://www.intercom.com/help/en/articles/8344190-pricing-faqs" },
    inbox: {
      name: "Intercom Help: The Inbox explained",
      url: "https://www.intercom.com/help/en/articles/6258745-the-inbox-explained",
    },
    renamed: { name: "Intercom: Today Intercom becomes Fin", url: "https://www.intercom.com/blog/today-intercom-becomes-fin" },
    plans: {
      name: "Intercom Help: Fin and Intercom plans explained",
      url: "https://www.intercom.com/help/en/articles/9061614-fin-and-intercom-plans-explained",
    },
    phone: {
      name: "Intercom Help: The Intercom Conversations app",
      url: "https://www.intercom.com/help/en/articles/447-respond-to-users-and-visitors-on-the-go-with-the-intercom-conversations-app",
    },
    messenger: {
      name: "Intercom Help: Messenger FAQs",
      url: "https://www.intercom.com/help/en/articles/6612597-messenger-faqs",
    },
  },
  checkedOn: "2026-12-31",
};
