import type { UxProfile } from "./types";

/**
 * We could not confirm a video as Microsoft's own on YouTube, so this uses our own drawing,
 * with a link to Microsoft's own lesson, which shows the real screen.
 */
export const MICROSOFT_WORD_UX: UxProfile = {
  slug: "microsoft-word",
  name: "Microsoft Word",
  feel: "Familiar: a page to write on, with tabs of buttons above it.",
  media: {
    kind: "drawing",
    drawing: "document-ribbon",
    alt: "Simple drawing of a word processor with a row of tabs and a wide strip of buttons across the top, and a white page below",
    caption: "Our drawing of the layout. The real screen is in Microsoft's own beginner lesson.",
    credit: {
      name: "Microsoft Support: Create a document in Word",
      url: "https://support.microsoft.com/en-us/word/training/create-a-document-in-word",
    },
  },
  notes: {
    setup: {
      text: "With a free Microsoft account you can use Word in a browser and on a phone, with 5 GB in OneDrive. Word for your computer is paid for: by subscription with Microsoft 365, or once with Office Home 2024.",
      sources: ["free", "plans"],
    },
    learning: {
      text: "You start from a blank document or a template. Commands sit in tabs along the top: File, for example, opens new documents, and Review is where you switch on tracking of changes.",
      sources: ["create", "basics"],
    },
    daily: {
      text: "Word opens on your recent documents. When a file is saved in OneDrive, you can share it and write in it with others at the same time, for free in the browser too.",
      sources: ["basics", "free"],
    },
    phone: {
      text: "iPhone and Android, with free versions of the app. Tracking changes in them needs a Microsoft 365 subscription. On an iPhone, Word can't check grammar, update a table of contents or make your own styles.",
      sources: ["free", "subscription", "iphone"],
    },
    accessibility: {
      text: "Microsoft publishes accessibility reports, which cover WCAG, in a search tool where we couldn't open the one for Word. Its help has guides to using Word with a screen reader and with the keyboard.",
      sources: ["reports", "iphoneHelp"],
    },
  },
  sources: {
    free: {
      name: "Microsoft: Free apps for the web",
      url: "https://www.microsoft.com/en-us/microsoft-365/free-office-online-for-the-web",
    },
    plans: {
      name: "Microsoft 365: Compare plans",
      url: "https://www.microsoft.com/en-us/microsoft-365/buy/compare-all-microsoft-365-products",
    },
    create: {
      name: "Microsoft Support: Create a document in Word",
      url: "https://support.microsoft.com/en-us/word/training/create-a-document-in-word",
    },
    basics: { name: "Microsoft Support: Basic tasks in Word", url: "https://support.microsoft.com/en-us/word/basic-tasks-in-word" },
    subscription: {
      name: "Microsoft Support: When do I need a Microsoft 365 subscription?",
      url: "https://support.microsoft.com/en-us/microsoft-365-activation-licensing/when-do-i-need-a-microsoft-365-subscription",
    },
    iphone: {
      name: "Microsoft Support: Word for iPhone features",
      url: "https://support.microsoft.com/en-us/word/word-for-iphone-features",
    },
    iphoneHelp: { name: "Microsoft Support: Word for iPhone help", url: "https://support.microsoft.com/en-us/word/word-for-iphone-help" },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
  },
  checkedOn: "2026-10-26",
};
