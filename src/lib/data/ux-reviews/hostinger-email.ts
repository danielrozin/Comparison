import type { UxProfile } from "./types";

/**
 * Hostinger's business email, not its website builder (that is hostinger.ts).
 *
 * The slug "hostinger" already belongs to the builder, so the page
 * google-workspace-vs-hostinger-email must use the slug "hostinger-email" for this
 * product (see fixes/google-workspace-vs-hostinger-email.repo.md).
 *
 * The name: Hostinger's sales page and help say "Hostinger Mail" in their titles and
 * "Hostinger Email" in places. We keep the name the page uses and give the other one.
 *
 * Hostinger's brand rules ask for permission to use its pictures (see hostinger.ts), so
 * this uses our own drawing, with a link to its own guide to the webmail.
 */
export const HOSTINGER_EMAIL_UX: UxProfile = {
  slug: "hostinger-email",
  name: "Hostinger Email",
  feel: "A plain mailbox in your browser, with a calendar next to it.",
  media: {
    kind: "drawing",
    drawing: "mail-list",
    alt: "Simple drawing of a webmail page with a New message button and folders on the left, a search box on top and one list of messages",
    caption: "Our drawing of the layout. Hostinger describes the real screen in its own guide to the webmail.",
    credit: {
      name: "Hostinger Help: Log in to and use the webmail",
      url: "https://www.hostinger.com/support/1583218-how-to-access-webmail-of-hostinger-email/",
    },
  },
  notes: {
    setup: {
      text: "Hostinger now mostly calls it Hostinger Mail. If your domain uses Hostinger's nameservers, one button connects it. If not, you copy a few records to the company that runs your domain. Either way, it can take up to 24 hours to work.",
      sources: ["webmail", "domain"],
    },
    learning: {
      text: "You sign in at mail.hostinger.com with your address and password, and a setup guide opens the first time. Folders are on the left, settings and your other mailboxes at the top right, and one search covers all folders except Spam and Trash.",
      sources: ["webmail"],
    },
    daily: {
      text: "Replies open under the message or in a small window of their own. A calendar with invitations is on every plan, but you can't share it. AI help with writing and searching starts at the Standard plan.",
      sources: ["webmail", "calendar", "plans"],
    },
    phone: {
      text: "Hostinger has its own app for iPhone, which works with any paid plan, and says Android is coming soon. On either phone you can also add the mailbox to an ordinary mail app, such as Gmail or Outlook.",
      sources: ["plans"],
    },
    accessibility: {
      text: "Hostinger says it partly meets WCAG 2.2 AA, lists gaps such as low contrast and missing form labels, and says they are fixed or being worked on (September 2025). The statement doesn't say whether it covers the webmail.",
      sources: ["accessibility"],
    },
  },
  sources: {
    webmail: {
      name: "Hostinger Help: Log in to and use the webmail",
      url: "https://www.hostinger.com/support/1583218-how-to-access-webmail-of-hostinger-email/",
    },
    domain: {
      name: "Hostinger Help: Set up a domain for Hostinger Mail",
      url: "https://www.hostinger.com/support/8650765-set-up-a-domain-for-hostinger-email/",
    },
    calendar: {
      name: "Hostinger Help: Hostinger Mail Calendar",
      url: "https://www.hostinger.com/support/how-to-access-and-use-hostinger-mail-calendar/",
    },
    plans: { name: "Hostinger: Business email", url: "https://www.hostinger.com/business-email" },
    accessibility: {
      name: "Hostinger: Accessibility statement",
      url: "https://www.hostinger.com/legal/hostinger-accessibility-statement",
    },
  },
  checkedOn: "2026-12-11",
};
