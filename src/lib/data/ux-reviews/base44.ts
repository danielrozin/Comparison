import type { UxProfile } from "./types";

/**
 * We found no press kit that clears pictures of the product. So this uses our own
 * drawing plus Base44's own video.
 *
 * The video is in the "Base44 How-tos" list on the maker's own channel, "Base44" (@Base44App).
 *
 * The accessibility statement speaks of "the website" and doesn't mention the app
 * editor or the apps people build.
 */

export const BASE44_UX: UxProfile = {
  slug: "base44",
  name: "Base44",
  feel: "A chat that builds the app, with a dashboard behind it for everything the app needs to run.",
  media: {
    kind: "drawing-video",
    drawing: "chat-and-dashboard",
    youtubeId: "Dc2Pe5Kp-So",
    videoTitle: "Base44 | Credits",
    alt: "Simple drawing of an app builder with a chat on the left and, on the right, the app's dashboard with its own list of sections",
    caption:
      "Our drawing of the layout. Press play for Base44's own short video on credits and its two chat modes, from January 2026. Some buttons may look different now.",
    credit: { name: "Video: Base44 on YouTube", url: "https://www.youtube.com/watch?v=Dc2Pe5Kp-So" },
  },
  notes: {
    setup: {
      text: "Describe the app you want in your own words, and sign up so that your work is saved. You can also start from a website you own or a Figma design, or have the AI plan with you first.",
      sources: ["quickStart"],
    },
    learning: {
      text: "The chat is on the left and your app on the right. In Build mode the AI changes the app. In Discuss mode it answers and plans, and changes nothing until you approve. The Dashboard button opens what runs behind the app.",
      sources: ["editor"],
    },
    daily: {
      text: "Besides chatting, you can press Edit and click anything in the app to change its text, colors, fonts or spacing. On the free plan the chat stops after 5 message credits a day or 25 a month.",
      sources: ["editor", "credits"],
    },
    phone: {
      text: "There are apps for iPhone, Android and Mac, and it also works in a phone's browser. You can build, edit and manage apps there. Some things need a computer, such as connecting a domain.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Base44 aims to follow WCAG 2.2 AA \"as closely as possible\" and says parts of its website need work (October 2025). The statement doesn't mention the screen you build in, or the apps you make.",
      sources: ["accessibility"],
    },
  },
  sources: {
    quickStart: { name: "Base44 Docs: Building an app", url: "https://docs.base44.com/Getting-Started/Quick-start-guide" },
    editor: {
      name: "Base44 Docs: Getting to know the app editor",
      url: "https://docs.base44.com/Getting-Started/app-editor-overview",
    },
    credits: { name: "Base44 Docs: Credits", url: "https://docs.base44.com/Account-and-billing/Credits" },
    mobile: {
      name: "Base44 Docs: Building on your phone or Mac",
      url: "https://docs.base44.com/Building-your-app/Mobile-experience",
    },
    accessibility: { name: "Base44: Accessibility statement", url: "https://base44.com/accessibility-statement" },
  },
  checkedOn: "2026-10-22",
};
