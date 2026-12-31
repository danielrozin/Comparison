import type { UxProfile } from "./types";

/**
 * In maintenance mode, and still usable: "Adobe XD continues to be in maintenance mode", with
 * fixes for bugs, security and privacy, and an end of support to be announced "with a significant
 * notice period" (Adobe's XD questions page, updated September 11, 2026). An Adobe employee wrote on
 * January 3, 2024 that it "is no longer available for purchase as a single application". Adobe's
 * list of what Creative Cloud Pro includes still has it. Look at the status again before each recheck.
 *
 * Adobe's own videos on the XD interface are files on adobe.com, not on YouTube, so this uses our own
 * drawing with a link to Adobe's help page that shows the real screen.
 */
export const ADOBE_XD_UX: UxProfile = {
  slug: "adobe-xd",
  name: "Adobe XD",
  feel: "Three tabs for three steps: draw the screens, link them into a prototype, then share a link for feedback.",
  media: {
    kind: "drawing",
    drawing: "canvas-mode-tabs",
    alt: "Simple drawing of a design window with three tabs at the top, a narrow strip of tools on the left, two linked phone screens in the middle and a panel of settings on the right",
    caption: "Our drawing of the layout. The real screen is in Adobe's own help.",
    credit: {
      name: "Adobe Help: XD workspace basics",
      url: "https://helpx.adobe.com/xd/desktop/introduction/workspace-basics.html",
    },
  },
  notes: {
    setup: {
      text: "You install it from the Creative Cloud app on Windows 10 or 11, or on macOS 13 or later. Adobe no longer sells XD on its own. Its list of apps in the Creative Cloud Pro plan still includes it.",
      sources: ["questions", "requirements", "singleApp", "included"],
    },
    learning: {
      text: "Each screen is an artboard. You draw it in the Design tab, link screens together in Prototype, and make a link for feedback or for developers in Share. Repeat Grid copies an element, such as a row in a list, as many times as you need.",
      sources: ["workspace", "overview"],
    },
    daily: {
      text: "Tools, layers and assets are on the left, and the settings of what you select are on the right. Several people can edit a cloud document at once. Adobe adds no new features, and only fixes bugs and security or privacy problems.",
      sources: ["workspace", "coedit", "questions"],
    },
    phone: {
      text: "iPhone, iPad and Android. The app is for previewing your designs and trying out prototypes. Designing happens on the computer.",
      sources: ["questions", "requirements"],
    },
    accessibility: {
      text: "The latest report for Windows that we found is from November 2021. It says that some functions can't be reached with the keyboard, and that most controls don't tell a screen reader what they are.",
      sources: ["report"],
    },
  },
  sources: {
    questions: {
      name: "Adobe Help: Common questions about XD",
      url: "https://helpx.adobe.com/au/xd/desktop/introduction/faq.html",
    },
    requirements: { name: "Adobe Help: XD system requirements", url: "https://helpx.adobe.com/xd/system-requirements.html" },
    singleApp: {
      name: "Adobe Community: reply by an Adobe employee, January 2024",
      url: "https://community.adobe.com/t5/adobe-xd-discussions/what-is-future-of-xd-no-way-to-download-anymore/m-p/14912248",
    },
    included: {
      name: "Adobe: What's included with Creative Cloud Pro",
      url: "https://www.adobe.com/hk_en/creativecloud/whats-included/plans/cci-all-apps-whats-included.html",
    },
    workspace: {
      name: "Adobe Help: XD workspace basics",
      url: "https://helpx.adobe.com/xd/desktop/introduction/workspace-basics.html",
    },
    overview: { name: "Adobe Help: XD overview", url: "https://helpx.adobe.com/xd/help/adobe-xd-overview.html" },
    coedit: {
      name: "Adobe Help: Collaborate and coedit designs",
      url: "https://helpx.adobe.com/se/xd/help/collaborate-coedit-designs.html",
    },
    report: {
      name: "Adobe: XD (Windows) accessibility report, November 2021",
      url: "https://www.adobe.com/accessibility/compliance/adobe-xd-cc-2021-win-acr.html",
    },
  },
  checkedOn: "2026-10-02",
};
