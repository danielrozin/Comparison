import type { UxProfile } from "./types";

/**
 * The notes describe Ghost(Pro), the version Ghost hosts for you. Our own drawing, with a
 * link to Ghost's own guide to its editor. Ghost's old Android app "is no longer available
 * for use with the latest versions of Ghost" (update of February 2020 on its changelog).
 */
export const GHOST_UX: UxProfile = {
  slug: "ghost",
  name: "Ghost",
  feel: "Focused: a plain writing page, with a full website and member list behind it.",
  media: {
    kind: "drawing",
    drawing: "editor-card-menu",
    alt: "Simple drawing of a plain writing page where a small menu has opened under a plus sign, listing items to add such as an image, a bookmark and an embed",
    caption: "Our drawing of the layout. Ghost describes the real screen in its own guide to the editor.",
    credit: { name: "Ghost Help: Intro to the editor", url: "https://ghost.org/help/using-the-editor/" },
  },
  notes: {
    setup: {
      text: "Ghost(Pro), the version Ghost hosts for you, starts with a 14-day free trial. The Starter plan uses a built-in design with color and layout settings, and higher plans let you install others. You can bring in a list of subscribers from a CSV file.",
      sources: ["trial", "pricing"],
    },
    learning: {
      text: "You add things to a post as cards. Click the plus sign on an empty line, or type /, and pick a picture, bookmark, embed or a part that only shows in the email. Readers with an account, free or paid, are called members.",
      sources: ["editor", "pricing"],
    },
    daily: {
      text: "One publish menu lets you put a post on your site, send it as a newsletter, or both, now or later. You can preview it as a visitor, a free member or a paying one. Paid subscriptions need the Publisher plan or higher.",
      sources: ["publishing", "pricing"],
    },
    phone: {
      text: "Ghost's own Android app stopped working with current versions, and we found no app from Ghost that replaces it. You work in a web browser. The preview shows a post in both a computer and a phone layout.",
      sources: ["android", "publishing"],
    },
    accessibility: {
      text: "We found no accessibility statement or public report on Ghost's product and help pages. Its guide to the editor covers the mouse and a few keyboard shortcuts, and says nothing about screen readers.",
      sources: ["editor"],
    },
  },
  sources: {
    trial: {
      name: "Ghost Help: What happens when my Ghost(Pro) trial ends?",
      url: "https://ghost.org/help/what-happens-when-my-ghost-pro-trial-ends/",
    },
    pricing: { name: "Ghost: Ghost(Pro) plans and pricing", url: "https://ghost.org/pricing" },
    editor: { name: "Ghost Help: Intro to the editor", url: "https://ghost.org/help/using-the-editor/" },
    publishing: { name: "Ghost Help: Publishing and scheduling", url: "https://ghost.org/help/publishing-content/" },
    android: { name: "Ghost: Ghost Android (changelog)", url: "https://ghost.org/changelog/android/" },
  },
  checkedOn: "2026-12-29",
};
