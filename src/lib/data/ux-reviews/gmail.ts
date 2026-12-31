import type { UxProfile } from "./types";

/**
 * About free, personal Gmail. Gmail on a company's own domain is google-workspace.ts.
 *
 * Google allows unaltered screenshots for instructional or informational use without
 * asking, but asks for approval in other cases (see google-meet.ts), and we could not
 * confirm a video as Google's own. So this uses our own drawing, with a link to
 * Google's own guide to the inbox.
 *
 * Accessibility: the report for Gmail on the web dated February 20, 2025 rates 14 A and
 * 9 AA points of WCAG 2.1 "Partially Supports" and none "Does Not Support". An older
 * file, gmail_vpat.pdf, is from March 2020.
 */
export const GMAIL_UX: UxProfile = {
  slug: "gmail",
  name: "Gmail",
  feel: "One long list: Gmail sorts new mail into tabs for you, and you organize the rest with labels.",
  media: {
    kind: "drawing",
    drawing: "mail-list",
    alt: "Simple drawing of an inbox with a narrow menu on the left, a search box on top, and one wide list of messages below it",
    caption: "Our drawing of the layout. Google's own guide to the inbox explains how to change it.",
    credit: {
      name: "Gmail Help: Change your inbox layout",
      url: "https://support.google.com/mail/answer/18522?hl=en&co=GENIE.Platform%3DDesktop",
    },
  },
  notes: {
    setup: {
      text: "You create a free Google Account and pick an address that Google suggests, or make up your own. The same account opens Google Drive and Google Photos, and all three share up to 15 GB of free storage.",
      sources: ["createAccount", "storage"],
    },
    learning: {
      text: "Gmail organizes mail with labels, not folders. An email can be under more than one, and deleting it removes it from every label and from the inbox. You can make up to 5,000 labels.",
      sources: ["labels"],
    },
    daily: {
      text: "The default inbox splits mail into tabs such as Primary, Social and Promotions. Personal accounts show ads in the last two. You can put unread or important mail first instead, and on a computer you can turn on a reading pane beside or below the list.",
      sources: ["layout", "ads", "readingPane"],
    },
    phone: {
      text: "iPhone, iPad and Android. The app can also hold accounts from other mail services next to your Gmail. On a computer, Gmail no longer accepts new accounts from other services, and stops collecting their mail in January 2027.",
      sources: ["otherAccounts"],
    },
    accessibility: {
      text: "Google's February 2025 report for Gmail on the web, tested in Chrome with the NVDA screen reader, rates 23 WCAG 2.1 A and AA points as partly supported, among them keyboard use, focus order and contrast. It doesn't cover the phone apps.",
      sources: ["report"],
    },
  },
  sources: {
    createAccount: {
      name: "Google Account Help: Create a Google Account",
      url: "https://support.google.com/accounts/answer/27441?hl=en&co=GENIE.Platform%3DDesktop",
    },
    storage: { name: "Gmail Help: How your Google storage works", url: "https://support.google.com/mail/answer/9312312" },
    labels: {
      name: "Gmail Help: Create and manage labels",
      url: "https://support.google.com/mail/answer/118708?hl=en&co=GENIE.Platform%3DDesktop",
    },
    layout: {
      name: "Gmail Help: Change your inbox layout",
      url: "https://support.google.com/mail/answer/18522?hl=en&co=GENIE.Platform%3DDesktop",
    },
    ads: { name: "Gmail Help: How Gmail protects your privacy", url: "https://support.google.com/mail/answer/10434152?hl=en" },
    readingPane: { name: "Gmail Help: Preview your emails", url: "https://support.google.com/mail/answer/9499937?hl=en" },
    otherAccounts: {
      name: "Gmail Help: Changes to third-party email account support",
      url: "https://support.google.com/mail/answer/17101213?hl=en",
    },
    report: {
      name: "Google: Gmail accessibility conformance report (PDF)",
      url: "https://services.google.com/fh/files/misc/google_gmail_vpat.pdf",
    },
  },
  checkedOn: "2026-10-24",
};
