import type { UxProfile } from "./types";

/**
 * Adobe lets others print its product screens only under terms: the whole
 * screen, unaltered, nothing disparaging, and "You may not use the screenshot in
 * a comparative advertisement" (adobe.com/legal/permissions/images-user-guides.html,
 * copy of 29 December 2026). So this uses our own drawing plus Adobe's own video.
 *
 * Adobe's pages disagree on whether Photoshop on the web can be used for free,
 * so the notes leave that out.
 */
export const PHOTOSHOP_UX: UxProfile = {
  slug: "photoshop",
  aliases: ["adobe-photoshop-2026"],
  name: "Adobe Photoshop",
  feel: "A full workshop: tools on one side, panels on the other, and an image built up from layers in between.",
  media: {
    kind: "drawing-video",
    drawing: "photo-editor",
    youtubeId: "EGbeHB6iUXk",
    videoTitle: "Get to Know Layers in Adobe Photoshop | Adobe Photoshop",
    alt: "Simple drawing of a photo editor with a column of tools on the left, a strip of tool settings on top, a picture in the middle and a list of layers on the right",
    caption:
      "Our drawing of the layout. Press play for the real screen in Adobe's own video about layers from December 2022. Some buttons may look different now.",
    credit: { name: "Video: Adobe Photoshop on YouTube", url: "https://www.youtube.com/watch?v=EGbeHB6iUXk" },
  },
  notes: {
    setup: {
      text: "Download the desktop app, press New File, and pick a canvas size and resolution. The full desktop app comes with a paid plan, and there is a free trial.",
      sources: ["howToUse", "product"],
    },
    learning: {
      text: "The main idea is layers. Adobe compares them to panes of glass stacked on top of each other, each with its own content. You select a layer first, and your edits then change only that one.",
      sources: ["layers"],
    },
    daily: {
      text: "On a computer, tools sit on the left, settings for the chosen tool above the image, and panels such as Layers and Properties on the right. A browser version exists, without some desktop tools, such as Pen and Magic Wand.",
      sources: ["workspace", "webCompare"],
    },
    phone: {
      text: "iPhone and Android, with a separate iPad app. The phone app is free to install, and some features need a subscription. Layers work on both phones. Curves is on iPhone but not on Android.",
      sources: ["mobileApp", "mobileCompare"],
    },
    accessibility: {
      text: "The latest reports we found for Windows and Mac are from October 2023 and cover version 21.1.2. Both say that most complete functions can't be operated with a keyboard alone.",
      sources: ["windowsReport", "macReport"],
    },
  },
  sources: {
    howToUse: {
      name: "Adobe: How to use Photoshop",
      url: "https://www.adobe.com/products/photoshop/how-to-use.html",
    },
    product: { name: "Adobe: Photoshop", url: "https://www.adobe.com/products/photoshop.html" },
    layers: {
      name: "Adobe Learn: Work with layers",
      url: "https://www.adobe.com/learn/photoshop/web/ps-layers-basics",
    },
    workspace: {
      name: "Adobe Learn: Photoshop workspace basics",
      url: "https://www.adobe.com/learn/photoshop/web/ps-basics-fundamentals",
    },
    webCompare: {
      name: "Adobe Help: Photoshop on the web and desktop compared",
      url: "https://helpx.adobe.com/photoshop/web/get-set-up/learn-the-basics/compare-photoshop-web-and-desktop-features.html",
    },
    mobileApp: { name: "Adobe: Photoshop mobile app", url: "https://www.adobe.com/products/photoshop/app.html" },
    mobileCompare: {
      name: "Adobe Help: Photoshop on iPhone and Android compared",
      url: "https://helpx.adobe.com/photoshop/mobile/get-set-up/learn-the-basics/compare-photoshop-iphone-and-android-features.html",
    },
    windowsReport: {
      name: "Adobe: Accessibility report for Photoshop on Windows",
      url: "https://www.adobe.com/accessibility/compliance/adobe-photoshop-win-acr.html",
    },
    macReport: {
      name: "Adobe: Accessibility report for Photoshop on Mac",
      url: "https://www.adobe.com/accessibility/compliance/adobe-photoshop-macos-acr.html",
    },
  },
  checkedOn: "2026-11-27",
};
