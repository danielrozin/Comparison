import type { UxProfile } from "./types";

/**
 * Microsoft allows screenshots on websites only under conditions (see
 * microsoft-teams.ts), so this uses our own drawing plus Microsoft's own video.
 *
 * This is Microsoft Copilot, not GitHub Copilot. In 2026 Microsoft moved the
 * personal Copilot app and the Microsoft 365 Copilot app into one updated app, and
 * the notes are about that one. One Microsoft page calls signing in optional for
 * the free version, another says the Windows app requires a Microsoft account.
 */
export const MICROSOFT_COPILOT_UX: UxProfile = {
  slug: "microsoft-copilot",
  name: "Microsoft Copilot",
  feel: "An assistant in two places: its own app with one starting page, and inside Word, Excel, PowerPoint and Outlook on paid plans.",
  media: {
    kind: "drawing-video",
    drawing: "assistant-home-modes",
    youtubeId: "OgInADh5Tcs",
    videoTitle: "The new Copilot: where work comes together",
    alt: "Simple drawing of an assistant's home page with a menu on the left, and a large request box with two choices, Chat and Cowork, in the middle",
    caption: "Our drawing of the layout. Press play for Microsoft's own video about the new Copilot, from September 2026.",
    credit: { name: "Video: Microsoft Copilot on YouTube", url: "https://www.youtube.com/watch?v=OgInADh5Tcs" },
  },
  notes: {
    setup: {
      text: "Open it in a browser, or in the app for Windows, Mac, iPhone or Android. Signing in is optional for the free version, but the Windows app needs a Microsoft account. A personal account adds chat history, image creation, voice and longer chats.",
      sources: ["start", "difference"],
    },
    learning: {
      text: "You start on Home, with one box for your request. Chat is for quick answers and drafts. Cowork is for longer jobs with several steps, and on a personal account it needs Microsoft 365 Premium or Pro.",
      sources: ["app", "changes"],
    },
    daily: {
      text: "You ask in the app, or inside Word, Excel, PowerPoint, Outlook and OneNote with a Microsoft 365 plan for individuals. There, only the subscription owner gets Copilot in the desktop apps, and use is limited. Microsoft gives no fixed numbers for the limits.",
      sources: ["difference", "limits"],
    },
    phone: {
      text: "iPhone and Android. You can type or talk to it, search your files and carry on a chat you started on a computer. Which features you get depends on your Microsoft license.",
      sources: ["phone", "onTheGo"],
    },
    accessibility: {
      text: "Microsoft lists guides for using Copilot with a screen reader. Its accessibility reports are in a separate search tool that we couldn't read, so we can't say what a report on Copilot covers.",
      sources: ["screenReader", "reports"],
    },
  },
  sources: {
    start: {
      name: "Microsoft Support: Get started with Microsoft Copilot Chat",
      url: "https://support.microsoft.com/en-us/microsoft-copilot/getting-started-with-microsoft-copilot",
    },
    difference: {
      name: "Microsoft Support: Free Copilot and Copilot in Microsoft 365",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/what-s-the-difference-between-microsoft-copilot-free-and-copilot-in-microsoft-365",
    },
    app: {
      name: "Microsoft Support: Get started with the Microsoft Copilot app",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/what-is-microsoft-copilot-app",
    },
    changes: {
      name: "Microsoft Support: Changes to the Microsoft Copilot app",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/learning/changes-microsoft-copilot-app",
    },
    limits: {
      name: "Microsoft Support: AI usage in Microsoft 365 plans for individuals",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/ai-credits-and-limits-for-microsoft-365-subscriptions",
    },
    phone: {
      name: "Microsoft Support: Get started with the Copilot mobile app",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/get-started-with-the-microsoft-365-copilot-mobile-app",
    },
    onTheGo: {
      name: "Microsoft Support: The Copilot mobile app on the go",
      url: "https://support.microsoft.com/en-us/microsoft-365-copilot/stay-productive-on-the-go-with-the-microsoft-365-copilot-mobile-app",
    },
    screenReader: {
      name: "Microsoft Support: Accessibility tools for Microsoft Copilot",
      url: "https://support.microsoft.com/en-us/accessibility/copilot/accessibility-tools-for-microsoft-copilot",
    },
    reports: {
      name: "Microsoft: Accessibility Conformance Reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
  },
  checkedOn: "2026-12-16",
};
