import type { UxProfile } from "./types";

/**
 * Hostinger's email marketing tool, not its website builder (hostinger.ts) or its
 * mailboxes (hostinger-email.ts). The page hostinger-reach-vs-mailchimp must use the slug
 * "hostinger-reach" (see fixes/hostinger-reach-vs-mailchimp.repo.md).
 *
 * Hostinger's brand rules ask for permission to use its pictures (see hostinger.ts), so
 * this uses our own drawing, with a link to its own guide to the email editor.
 */
export const HOSTINGER_REACH_UX: UxProfile = {
  slug: "hostinger-reach",
  name: "Hostinger Reach",
  feel: "You tell it what the email should say, it writes a first version, and you fix what you don't like.",
  media: {
    kind: "drawing",
    drawing: "email-with-ai-tabs",
    alt: "Simple drawing of an email editor with a side panel of three tabs, one of them a chat, and a preview of the email beside it",
    caption: "Our drawing of the idea. The panel may sit on the other side. Hostinger describes the real screen in its own guide.",
    credit: {
      name: "Hostinger Help: Creating email templates in Reach",
      url: "https://www.hostinger.com/support/hostinger-reach-creating-email-templates-with-html-ai-and-design-tools/",
    },
  },
  notes: {
    setup: {
      text: "Hostinger names four stages: connect a domain, add contacts, create a template and send your first campaign. You need a domain of your own to send. If it's at Hostinger, the technical records are added for you.",
      sources: ["start", "plan"],
    },
    learning: {
      text: "To make an email, you describe it to the AI, pick a ready-made template or upload your own. Then you click any text, picture or button in the preview to change it. A version history lets you go back.",
      sources: ["templates"],
    },
    daily: {
      text: "You pick a template and the people to send it to, then read opens and clicks after a few days. The Starter plan stops at 100 recipients and 200 emails a month. Scheduling and automations start at the Grow plan.",
      sources: ["start", "plans"],
    },
    phone: {
      text: "We found nothing about using Reach on a phone in Hostinger's help. Your Hostinger account opens in a phone's browser with the same sections as on a computer. A Hostinger app exists for customers in the United States, but its description doesn't mention Reach.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Hostinger says it partly meets WCAG 2.2 AA, lists gaps such as low contrast and missing form labels, and says they are fixed or being worked on (September 2025). The statement doesn't say whether it covers Reach.",
      sources: ["accessibility"],
    },
  },
  sources: {
    start: {
      name: "Hostinger Help: Getting started with Reach",
      url: "https://www.hostinger.com/support/11534500-hostinger-reach-getting-started-with-your-ai-email-marketing-assistant/",
    },
    plan: {
      name: "Hostinger Help: Choosing the right Reach plan and setup",
      url: "https://www.hostinger.com/support/hostinger-reach-choosing-the-right-plan-and-setup-faqs-explained/",
    },
    templates: {
      name: "Hostinger Help: Creating email templates in Reach",
      url: "https://www.hostinger.com/support/hostinger-reach-creating-email-templates-with-html-ai-and-design-tools/",
    },
    plans: { name: "Hostinger: Email marketing", url: "https://www.hostinger.com/email-marketing" },
    phone: {
      name: "Hostinger Help: Access your account from a mobile device",
      url: "https://www.hostinger.com/support/1583519-how-to-access-hostinger-account-from-a-mobile-device/",
    },
    accessibility: {
      name: "Hostinger: Accessibility statement",
      url: "https://www.hostinger.com/legal/hostinger-accessibility-statement",
    },
  },
  checkedOn: "2026-12-30",
};
