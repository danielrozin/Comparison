import type { UxProfile } from "./types";

/**
 * Microsoft's press pages we could read don't clear Edge screenshots for publication,
 * and we could not confirm a video on Microsoft's own channel (YouTube did not open for
 * our reader). So this is our own drawing, with a link to the page where Microsoft shows
 * Edge with its tabs down the side.
 */
export const MICROSOFT_EDGE_UX: UxProfile = {
  slug: "microsoft-edge",
  name: "Microsoft Edge",
  feel: "A familiar browser with Copilot at hand and tabs you can move from the top to the side.",
  media: {
    kind: "drawing",
    drawing: "browser-side-tabs",
    alt: "Simple drawing of a browser window with the open tabs listed down the left edge, an address bar on top and one web page filling the rest",
    caption: "Our drawing of the layout with vertical tabs turned on. The real screen is on Microsoft's own page.",
    credit: { name: "Microsoft Edge: Vertical tabs", url: "https://explore.microsoft.com/en-us/edge/features/vertical-tabs?form=MT0160" },
  },
  notes: {
    setup: {
      text: "Import browser data, in the Profiles part of the settings, brings in favorites, passwords and more from Google Chrome, or from an exported file. Signing in keeps favorites, passwords, history and open tabs the same on your computer and phone.",
      sources: ["import", "sync"],
    },
    learning: {
      text: "It is built on the same base as Google Chrome, so most of it looks familiar. What's new to learn is Copilot, which can summarize a page, answer questions about it and compare your open tabs.",
      sources: ["chromium", "features", "may2026"],
    },
    daily: {
      text: "Tabs can sit along the top or in a pane on the left, and one shortcut switches between the two. You can group tabs, view two sites side by side, and keep sets of tabs apart in Workspaces. Some Copilot features have usage limits.",
      sources: ["verticalTabs", "features", "workspaces", "may2026"],
    },
    phone: {
      text: "The apps for iPhone and Android open your tabs, favorites and passwords once you sign in, and Copilot is built in. You can add some extensions there too, but the ones on your computer don't sync to your phone. Workspaces are for Windows and Mac only.",
      sources: ["mobile", "appStore", "sync", "workspaces"],
    },
    accessibility: {
      text: "Edge can be used with a keyboard alone, and screen readers can read out image descriptions in five languages. Microsoft assesses its products against WCAG levels A and AA, but its reports are in a search tool that we couldn't open.",
      sources: ["accessibility", "conformance"],
    },
  },
  sources: {
    import: { name: "Microsoft Support: What's imported to Microsoft Edge", url: "https://support.microsoft.com/en-us/microsoft-edge/what-s-imported-to-microsoft-edge-ab7d9fa1-4586-23ce-8116-e46f44987ac2" },
    appStore: { name: "App Store: Microsoft Edge", url: "https://apps.apple.com/us/app/microsoft-edge-web-browser/id1288723196" },
    sync: { name: "Microsoft Support: Sign in to sync Microsoft Edge", url: "https://support.microsoft.com/en-us/edge/sign-in-to-sync-microsoft-edge-across-devices" },
    chromium: { name: "Microsoft Edge: What is Chromium", url: "https://www.microsoft.com/en-us/edge/learning-center/what-is-chromium-how-does-it-enhance-your-browser" },
    features: { name: "Microsoft Edge: Features", url: "https://explore.microsoft.com/en-us/edge/features?form=MT0160" },
    may2026: { name: "Microsoft Edge Blog: Updates to Edge, May 2026", url: "https://blogs.windows.com/msedgedev/2026/05/13/new-updates-to-edge-across-desktop-and-mobile/" },
    verticalTabs: { name: "Microsoft Edge: Vertical tabs", url: "https://explore.microsoft.com/en-us/edge/features/vertical-tabs?form=MT0160" },
    workspaces: { name: "Microsoft Support: Edge Workspaces", url: "https://support.microsoft.com/en-us/edge/getting-started-with-microsoft-edge-workspaces" },
    mobile: { name: "Microsoft Edge: Mobile app", url: "https://explore.microsoft.com/en-us/edge/mobile" },
    accessibility: { name: "Microsoft Support: Accessibility features in Microsoft Edge", url: "https://support.microsoft.com/en-us/accessibility/edge/accessibility-features-in-microsoft-edge" },
    conformance: { name: "Microsoft: Accessibility conformance reports", url: "https://www.microsoft.com/en-us/accessibility/conformance-reports" },
  },
  checkedOn: "2026-10-21",
};
