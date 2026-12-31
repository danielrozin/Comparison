import type { UxProfile } from "./types";

/**
 * Google allows unaltered screenshots for informational use without asking, but
 * asks for approval in other cases (see google-meet.ts). We found no video we could
 * confirm as Google's own (YouTube refused our reader). So this uses our own
 * drawing. The link goes to the Gemini web app itself.
 *
 * Google's accessibility report has the title "Google Education - Gemini".
 */
export const GEMINI_UX: UxProfile = {
  slug: "gemini",
  aliases: ["gemini-3-0-pro"],
  name: "Gemini",
  feel: "Question and answer in one column: you type at the bottom, and links to sources open beside the answer.",
  media: {
    kind: "drawing",
    drawing: "assistant-sources-panel",
    alt: "Simple drawing of a chat assistant with a question and answer in the middle, a text box at the bottom, and a panel with links to sources on the right",
    caption: "Our drawing of the layout. The real screen is on Google's own Gemini site.",
    credit: { name: "Google: Gemini web app", url: "https://gemini.google.com" },
  },
  notes: {
    setup: {
      text: "Go to gemini.google.com and type a question. Depending on your location and device, some features work without signing in. A Google Account saves your history and opens the rest.",
      sources: ["use", "signIn"],
    },
    learning: {
      text: "The text box is at the bottom and New chat at the top left. Gemini picks a model by itself, or you choose one from a menu when signed in. Some answers have a Sources button, which opens the links in a panel on the right.",
      sources: ["use", "sourceLinks"],
    },
    daily: {
      text: "You can edit a question to get a new answer, and add files or images. How soon you reach your limit depends on how complex your requests are, the features you use and the length of the chat. It refreshes every five hours, until you reach a weekly limit. Making videos needs a paid plan.",
      sources: ["use", "limits"],
    },
    phone: {
      text: "iPhone and iPad with iOS 16 or later, and Android, where Gemini can also be the phone's assistant. You can type, speak or hold a live conversation. Canvas projects open on a phone, but you edit their text style and format on a computer.",
      sources: ["phoneNeeds", "phoneStart", "canvas"],
    },
    accessibility: {
      text: "Google's report on the Gemini web app (December 2025, titled Google Education - Gemini) covers WCAG 2.2 A and AA. It lists partial support for keyboard use, contrast, zoom and screen reader labels, among other points.",
      sources: ["report"],
    },
  },
  sources: {
    use: { name: "Gemini Apps Help: Use Gemini Apps", url: "https://support.google.com/gemini/answer/13275745?hl=en" },
    signIn: {
      name: "Gemini Apps Help: What you need to sign in",
      url: "https://support.google.com/gemini/answer/13278668?hl=en",
    },
    sourceLinks: {
      name: "Gemini Apps Help: View related sources",
      url: "https://support.google.com/gemini/answer/14143489?hl=en&co=GENIE.Platform%3DDesktop",
    },
    limits: {
      name: "Gemini Apps Help: Limits and feature availability",
      url: "https://support.google.com/gemini/answer/16275805?hl=en",
    },
    phoneNeeds: {
      name: "Gemini Apps Help: Mobile app availability",
      url: "https://support.google.com/gemini/answer/14579026?hl=en&co=GENIE.Platform%3DiOS",
    },
    phoneStart: {
      name: "Gemini Apps Help: Get started with the mobile app",
      url: "https://support.google.com/gemini/answer/14554984?hl=en&co=GENIE.Platform%3DiOS",
    },
    canvas: { name: "Google: Gemini Canvas", url: "https://gemini.google/overview/canvas/" },
    report: {
      name: "Google: Accessibility report for Gemini on the web (PDF)",
      url: "https://www.google.com/accessibility/static/pdf/google-gemini-web-vpat.pdf",
    },
  },
  checkedOn: "2026-10-28",
};
