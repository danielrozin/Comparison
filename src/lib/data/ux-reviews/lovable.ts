import type { UxProfile } from "./types";

/**
 * Lovable's press page (lovable.dev/brand, copy of 30 December 2026) says
 * "Founder portraits and company photography. Free to use in press and editorial
 * coverage." It says nothing about pictures of the product. So this uses our own
 * drawing plus Lovable's own video. The video is embedded on
 * lovable.dev/video/build-your-own-business-booking-system, and Lovable's video
 * list dates it December 22, 2026.
 *
 * The accessibility statement is about the website lovable.dev. It doesn't
 * mention the screen you build in.
 */
export const LOVABLE_UX: UxProfile = {
  slug: "lovable",
  name: "Lovable",
  feel: "Conversation first: you describe the app in a chat and watch it change beside you.",
  media: {
    kind: "drawing-video",
    drawing: "chat-and-preview",
    youtubeId: "0AAU96RcXNA",
    videoTitle: "Build Your Own Business Booking System",
    alt: "Simple drawing of an app builder with a chat on the left and the app being built, shown running, on the right",
    caption: "Our drawing of the layout. Press play for the real screen in Lovable's own tutorial from December 2026.",
    credit: { name: "Video: Lovable on YouTube", url: "https://www.youtube.com/watch?v=0AAU96RcXNA" },
  },
  notes: {
    setup: {
      text: "Create an account, which comes with a free workspace, then describe the app you want in plain words, in any language. The first version takes a few minutes.",
      sources: ["quickStart"],
    },
    learning: {
      text: "The chat is on the left and your running app on the right. Tabs switch from the preview to files, code and other tools. Your app goes online when you publish it, and later changes need publishing again.",
      sources: ["editor", "publish"],
    },
    daily: {
      text: "You ask for changes in the chat, or select something in the preview and describe the change. Both use credits, and the free plan gives 5 a day, up to 30 a month. Text can be edited by hand without credits, within a daily limit.",
      sources: ["previewEdits", "plans"],
    },
    phone: {
      text: "iPhone, iPad and Android. You can start projects, chat, dictate and see the preview. On a small screen you can't select or edit things in the preview, and you create your account on the website first.",
      sources: ["mobileApp"],
    },
    accessibility: {
      text: "An outside test of lovable.dev in 2026 against WCAG 2.2 AA found gaps in keyboard use, zoom and menus (statement updated August 2026). It covers the website and doesn't mention the screen you build in.",
      sources: ["accessibility"],
    },
  },
  sources: {
    quickStart: { name: "Lovable Docs: Quick start", url: "https://docs.lovable.dev/introduction/getting-started" },
    editor: { name: "Lovable Docs: The editor", url: "https://docs.lovable.dev/features/projects/editor" },
    publish: { name: "Lovable Docs: Publish your project", url: "https://docs.lovable.dev/features/publish" },
    previewEdits: { name: "Lovable Docs: Edit from the preview", url: "https://docs.lovable.dev/features/design" },
    plans: {
      name: "Lovable Docs: Subscription plans",
      url: "https://docs.lovable.dev/introduction/subscription-plans",
    },
    mobileApp: {
      name: "Lovable Docs: Lovable mobile app",
      url: "https://docs.lovable.dev/integrations/lovable-mobile-app",
    },
    accessibility: { name: "Lovable: Accessibility", url: "https://lovable.dev/accessibility" },
  },
  checkedOn: "2026-10-26",
};
