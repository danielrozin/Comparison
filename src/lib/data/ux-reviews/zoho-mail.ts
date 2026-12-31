import type { UxProfile } from "./types";

/**
 * We found no page where Zoho clears pictures of its products for publication, and we
 * could not confirm a video as Zoho's own. So this uses our own drawing, with a link to
 * Zoho's own description of the screen.
 */
export const ZOHO_MAIL_UX: UxProfile = {
  slug: "zoho-mail",
  name: "Zoho Mail",
  feel: "A mailbox with its own tabs: searches, settings and new messages open beside your inbox, not over it.",
  media: {
    kind: "drawing",
    drawing: "mail-apps-and-tabs",
    alt: "Simple drawing of a mailbox with a strip of app icons on the far left, a list of folders, and tabs above the messages",
    caption: "Our drawing of the layout. Zoho describes the real screen in its own guide.",
    credit: { name: "Zoho Mail Help: Webmail interface", url: "https://www.zoho.com/mail/help/webmail-interface.html" },
  },
  notes: {
    setup: {
      text: "For email at your own address, you add your domain and prove that it's yours, create the first administrator, add people, and change the domain's mail settings (its MX records) so that mail reaches Zoho. You can then bring over old mail.",
      sources: ["setup"],
    },
    learning: {
      text: "The left side lists folders, tags and Streams. Streams may be new to you: a feed in the style of social media, where a team can talk instead of in a long email thread. Icons on the far left open the calendar, contacts, tasks and notes.",
      sources: ["interface", "firstSteps", "phone"],
    },
    daily: {
      text: "An email opens in a preview on the right unless you change that, and searches and new messages open in tabs. The free plan, for up to five people, can't connect to other mail programs, because it leaves out IMAP, POP and ActiveSync.",
      sources: ["layouts", "interface", "pricing"],
    },
    phone: {
      text: "iPhone, iPad and Android, with calendar, contacts and files in the same app as your mail. You can read mail and write replies without a connection, and they go out once you're back online.",
      sources: ["phone"],
    },
    accessibility: {
      text: "We found no public accessibility report for Zoho Mail. It has keyboard shortcuts for moving around, handling mail and writing, and you can edit many of them or switch to the set that Gmail or Outlook uses.",
      sources: ["shortcuts"],
    },
  },
  sources: {
    setup: {
      name: "Zoho Mail: How to set up your domain",
      url: "https://www.zoho.com/mail/how-to/setup-my-domain-with-zoho-mail.html",
    },
    interface: { name: "Zoho Mail Help: Webmail interface", url: "https://www.zoho.com/mail/help/webmail-interface.html" },
    firstSteps: { name: "Zoho Mail Help: Getting started", url: "https://www.zoho.com/mail/help/getting-started.html" },
    layouts: { name: "Zoho Mail Help: Flexible layouts", url: "https://www.zoho.com/mail/help/flexible-layouts.html" },
    pricing: { name: "Zoho Mail: Pricing", url: "https://www.zoho.com/mail/pricing" },
    phone: { name: "Zoho Mail: iPhone and Android apps", url: "https://www.zoho.com/mail/ios-android-apps.html" },
    shortcuts: { name: "Zoho Mail Help: Keyboard shortcuts", url: "https://www.zoho.com/mail/help/keyboard-shortcuts.html" },
  },
  checkedOn: "2026-11-28",
};
