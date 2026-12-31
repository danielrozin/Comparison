import type { UxProfile } from "./types";

/** Our own drawing, with a link to Medium's own guide to writing a first story. */
export const MEDIUM_UX: UxProfile = {
  slug: "medium",
  name: "Medium",
  feel: "Bare and calm: one blank page to write on, with very little to set up around it.",
  media: {
    kind: "drawing",
    drawing: "story-page",
    alt: "Simple drawing of an almost empty writing page with a large title line, some text, a plus button at the left of a new line and a publish button at the top right",
    caption: "Our drawing of the layout. Medium describes the real screen in its own guide to writing a first story.",
    credit: {
      name: "Medium Help: Writing and publishing your first story",
      url: "https://help.medium.com/hc/en-us/articles/225168768-Writing-and-publishing-your-first-story",
    },
  },
  notes: {
    setup: {
      text: "Click Write on the home page and a draft opens. There is no site to design first. To earn money you also need a paid Medium plan, one published story and a bank account in an eligible country.",
      sources: ["firstStory", "eligibility"],
    },
    learning: {
      text: "Highlight words and a small toolbar appears. A plus button on a new line adds pictures and other items. The rest is choosing topics, and whether a story is free or behind the paywall that members can read past.",
      sources: ["firstStory", "images"],
    },
    daily: {
      text: "Drafts save as you write, and you can schedule a story. Medium can show it to followers and may match it to other readers by topic. People who subscribe by email get a short preview, and you don't see their addresses.",
      sources: ["firstStory", "distribution", "email"],
    },
    phone: {
      text: "iPhone and Android, for reading and writing. You need the app to write, because writing doesn't work in a phone's browser. Paying members can also save stories to read without a connection and listen to them.",
      sources: ["firstStory", "plans"],
    },
    accessibility: {
      text: "You can add alt text to pictures, a short description for readers who can't see them, and members can listen to stories. We found no accessibility statement or public report in Medium's help center.",
      sources: ["images", "plans"],
    },
  },
  sources: {
    firstStory: {
      name: "Medium Help: Writing and publishing your first story",
      url: "https://help.medium.com/hc/en-us/articles/225168768-Writing-and-publishing-your-first-story",
    },
    eligibility: {
      name: "Medium Help: Partner Program eligibility",
      url: "https://help.medium.com/hc/en-us/articles/39121627791639-Medium-Partner-Program-eligibility",
    },
    images: { name: "Medium Help: Using images", url: "https://help.medium.com/hc/en-us/articles/215679797-Using-images" },
    distribution: {
      name: "Medium Help: Distribution guidelines",
      url: "https://help.medium.com/hc/en-us/articles/360006362473",
    },
    email: {
      name: "Medium Help: Email your stories to your subscribers",
      url: "https://help.medium.com/hc/en-us/articles/360059837393-Email-notifications",
    },
    plans: { name: "Medium Help: Medium plans", url: "https://help.medium.com/hc/en-us/articles/115004545567-Medium-plans" },
  },
  checkedOn: "2026-10-25",
};
