import type { UxProfile } from "./types";

/**
 * Google allows unaltered screenshots for instructional or informational use
 * without asking, but asks for approval in other cases (see google-meet.ts), and
 * YouTube refused our reader, so we could not confirm a video as Google's own. So
 * this uses our own drawing, with a link to Google's own guide to the side panel.
 *
 * Google Workspace is the paid suite. The same apps are free with a personal Google
 * Account, without a business email address.
 */
export const GOOGLE_WORKSPACE_UX: UxProfile = {
  slug: "google-workspace",
  aliases: ["google-workspace-collaboration"],
  name: "Google Workspace",
  feel: "Familiar: Gmail, Calendar, Drive and Docs work as in a personal Google Account, with your company's own email address.",
  media: {
    kind: "drawing",
    drawing: "mail-and-side-panel",
    alt: "Simple drawing of an email inbox with a narrow strip of app buttons on the right and a small calendar panel open beside the messages",
    caption: "Our drawing of the layout. The real screen is in Google's own guide to using its apps side by side.",
    credit: {
      name: "Gmail Help: Use Google products side by side",
      url: "https://support.google.com/mail/answer/106237?hl=en&co=GENIE.Platform%3DDesktop",
    },
  },
  notes: {
    setup: {
      text: "For email at your own address, someone has to prove that the company owns its domain and point its mail settings to Google. Until then Gmail won't work at that address. During the trial you can create up to 10 user accounts.",
      sources: ["setupFaq"],
    },
    learning: {
      text: "Workspace is a set of separate apps, not one screen: Gmail for mail, Calendar for meetings, Drive for files, and Docs, Sheets and Slides for the work itself. Google has checklists for the first day and the first weeks.",
      sources: ["whatIs", "learningCenter"],
    },
    daily: {
      text: "A side panel opens your calendar, notes, tasks and contacts next to Gmail, Drive or a document. The cheapest plan, Business Starter, has 30 GB of storage per user and holds meetings of up to 100 people. Gemini inside Docs and Sheets starts at Business Standard.",
      sources: ["sidePanel", "pricing"],
    },
    phone: {
      text: "iPhone and Android, with an app for each service rather than one for everything. Google's welcome page names Gmail and Calendar among the apps to install. Drive can keep files for offline use.",
      sources: ["learningCenter", "devices"],
    },
    accessibility: {
      text: "Google publishes a separate accessibility report for each app, such as Gmail, Calendar, Docs and Drive. It recommends Chrome with NVDA or JAWS on Windows, VoiceOver on a Mac and ChromeVox on ChromeOS.",
      sources: ["adminAccessibility", "browsers"],
    },
  },
  sources: {
    setupFaq: {
      name: "Google Workspace Help: Setup FAQ",
      url: "https://knowledge.workspace.google.com/admin/getting-started/google-workspace-setup-faq",
    },
    whatIs: { name: "Google Workspace: What is Google Workspace?", url: "https://workspace.google.com/resources/what-is-workspace/" },
    learningCenter: {
      name: "Google Workspace Learning Center: Welcome",
      url: "https://support.google.com/a/users/answer/9389764?hl=en",
    },
    sidePanel: {
      name: "Gmail Help: Use Google products side by side",
      url: "https://support.google.com/mail/answer/106237?hl=en&co=GENIE.Platform%3DDesktop",
    },
    pricing: { name: "Google Workspace: Pricing", url: "https://workspace.google.com/pricing" },
    devices: {
      name: "Google Workspace Learning Center: Use Workspace on your device",
      url: "https://support.google.com/a/users/answer/9282663?hl=en",
    },
    adminAccessibility: {
      name: "Google Workspace: Admin guide to accessibility",
      url: "https://support.google.com/a/answer/2821355?hl=en",
    },
    browsers: {
      name: "Google Workspace: User guide to accessibility",
      url: "https://support.google.com/a/answer/1631886?hl=en",
    },
  },
  checkedOn: "2026-10-26",
};
