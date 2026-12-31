import type { UxProfile } from "./types";

/**
 * Adobe lets others print its product screens only under terms: the whole
 * screen, unaltered, nothing disparaging, and "You may not use the screenshot in
 * a comparative advertisement" (adobe.com/legal/permissions/images-user-guides.html,
 * copy of 29 December 2026). So this uses our own drawing plus Adobe's own video.
 *
 * Adobe's pages give different numbers of free templates, so the notes give none.
 */
export const ADOBE_EXPRESS_UX: UxProfile = {
  slug: "adobe-express",
  name: "Adobe Express",
  feel: "Quick to start: pick a template or upload your own file, then add to it from a panel on the left.",
  media: {
    kind: "drawing-video",
    drawing: "design-two-panels",
    youtubeId: "XARgZbXY7QY",
    videoTitle: "How to Use Adobe Express | Tutorial for Beginners in Under 5 Minutes | Adobe Express",
    alt: "Simple drawing of a design tool with a panel of text, graphics and icons on the left, one page in the middle and a list of layers on the right",
    caption:
      "Our drawing of the layout. Press play for the real screen in Adobe's own video from June 2023. Some buttons may look different now.",
    credit: { name: "Video: Adobe Express on YouTube", url: "https://www.youtube.com/watch?v=XARgZbXY7QY" },
  },
  notes: {
    setup: {
      text: "On the web, choose Templates in the left panel of the homepage, then search or filter for one that fits. You can also start by uploading your own file, such as a video or a PowerPoint presentation.",
      sources: ["templates", "videos", "presentations"],
    },
    learning: {
      text: "Text, graphics and icons come from the panel on the left. What you place sits in layers, which decide what is in front, and a Layers panel on the right lets you change that.",
      sources: ["videos", "layers"],
    },
    daily: {
      text: "The free plan includes templates, standard photo, video and document tools, 5 GB of storage and ten days of version history. Resizing a finished design for another format needs a Premium plan.",
      sources: ["freePlan", "resize"],
    },
    phone: {
      text: "iPhone and Android phones, plus tablets. You open a template and press the plus icon to add media, text and elements. You can try the app without an account and export once before signing in.",
      sources: ["requirements", "mobileTemplates", "mobileFaq"],
    },
    accessibility: {
      text: "Adobe's February 2025 report says most functions of the web version can't be operated with a keyboard. On the iPad, most work with a keyboard or another input method, with some exceptions. Separate reports from the same month cover the iPhone and Android apps.",
      sources: ["webReport", "iosReport", "androidReport"],
    },
  },
  sources: {
    templates: {
      name: "Adobe Express Help: Templates",
      url: "https://helpx.adobe.com/express/web/create-with-templates/templates-in-adobe-express.html",
    },
    videos: {
      name: "Adobe Express Help: Create videos",
      url: "https://helpx.adobe.com/express/web/video-creation-and-editing/create-videos/video.html",
    },
    presentations: {
      name: "Adobe Express Help: Presentations",
      url: "https://helpx.adobe.com/express/web/documents-and-presentations/manage-pages.html",
    },
    layers: {
      name: "Adobe Express Help: Work with layers",
      url: "https://helpx.adobe.com/express/web/arrange-layers-and-pages/layers.html",
    },
    freePlan: {
      name: "Adobe Express Help: The free plan",
      url: "https://helpx.adobe.com/express/web/adobe-express-subscription/free.html",
    },
    resize: {
      name: "Adobe Express Help: Resize a page",
      url: "https://helpx.adobe.com/express/web/arrange-layers-and-pages/change-page-size.html",
    },
    requirements: {
      name: "Adobe Express Help: Mobile requirements",
      url: "https://helpx.adobe.com/express/web/get-started/device-eligibility.html",
    },
    mobileTemplates: {
      name: "Adobe Express Help: Templates on mobile",
      url: "https://helpx.adobe.com/express/mobile/create-with-templates/explore-templates.html",
    },
    mobileFaq: {
      name: "Adobe Express Help: Mobile FAQ",
      url: "https://helpx.adobe.com/express/web/adobe-express-on-mobile/get-set-up/mobile-basics-faq.html",
    },
    webReport: {
      name: "Adobe: Accessibility report for Express on the web and iPad",
      url: "https://www.adobe.com/accessibility/compliance/adobe-express-desktop-ipad-2025-acr.html",
    },
    iosReport: {
      name: "Adobe: Accessibility report for Express on iPhone",
      url: "https://www.adobe.com/accessibility/compliance/adobe-express-ios-2025-acr.html",
    },
    androidReport: {
      name: "Adobe: Accessibility report for Express on Android",
      url: "https://www.adobe.com/accessibility/compliance/adobe-express-android-2025-acr.html",
    },
  },
  checkedOn: "2026-11-26",
};
