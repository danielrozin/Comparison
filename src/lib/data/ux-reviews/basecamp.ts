import type { UxProfile } from "./types";

/**
 * We found no page where Basecamp offers pictures of its product for publication
 * (31 December 2026). So this uses our own drawing.
 *
 * The notes are about Basecamp 5, the version released in 2026.
 */
export const BASECAMP_UX: UxProfile = {
  slug: "basecamp",
  name: "Basecamp",
  feel: "Simple on purpose: each project is one page that holds only the tools you add to it.",
  media: {
    kind: "drawing",
    drawing: "project-tool-cards",
    alt: "Simple drawing of a project page with a title at the top and cards for messages, to-dos, files, a calendar, a chat and a card table below it",
    caption: "Our drawing of a project page. The real screens are on Basecamp's own page about version 5.",
    credit: { name: "Basecamp: Basecamp 5", url: "https://basecamp.com/5" },
  },
  notes: {
    setup: {
      text: "A new account opens with a tour of about three minutes, a list of first to-dos and a sample project. When you create a project of your own, it starts empty and you add the tools you want.",
      sources: ["owner", "project"],
    },
    learning: {
      text: "The tools are easy to name: a message board, to-dos, docs and files, a calendar, a chat, and a card table, which is a board with columns. A setup you like can be saved as a template.",
      sources: ["project"],
    },
    daily: {
      text: "Your home screen shows recent projects and activity, and a sidebar collects notifications and private messages. The free plan has one project, three people and 1 GB of storage. Time tracking starts at Pro Plus.",
      sources: ["five", "pricing", "project"],
    },
    phone: {
      text: "iPhone, iPad and Android. Basecamp says the apps have the same features as the browser. They need an internet connection while you use them.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Basecamp says it aims to meet WCAG 2.2 AA and tests that everything works with a keyboard. It recommends its desktop app with a screen reader, VoiceOver on iPhone and TalkBack on Android. It publishes no report, but you can ask for a copy of its latest accessibility review.",
      sources: ["accessibility"],
    },
  },
  sources: {
    owner: {
      name: "Basecamp Help: Getting started as an owner",
      url: "https://5.basecamp-help.com/article/1062-getting-started-as-an-owner",
    },
    project: {
      name: "Basecamp Help: Creating and setting up a project",
      url: "https://5.basecamp-help.com/article/1176-creating-and-setting-up-a-project",
    },
    five: { name: "Basecamp: Basecamp 5", url: "https://basecamp.com/5" },
    pricing: { name: "Basecamp: Pricing", url: "https://basecamp.com/pricing" },
    mobile: {
      name: "Basecamp Help: Basecamp on mobile",
      url: "https://5.basecamp-help.com/article/1146-basecamp-on-mobile",
    },
    accessibility: { name: "Basecamp: Accessibility", url: "https://basecamp.com/accessibility" },
  },
  checkedOn: "2026-12-31",
};
