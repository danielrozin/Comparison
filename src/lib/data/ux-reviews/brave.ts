import type { UxProfile } from "./types";

/**
 * We found no Brave page that clears its screenshots for publication, and could not
 * confirm a video on its own channel (YouTube did not open for our reader). So this is
 * our own drawing, with a link to the page where Brave shows its Shields panel.
 */
export const BRAVE_UX: UxProfile = {
  slug: "brave",
  aliases: ["brave-browser"],
  name: "Brave",
  feel: "Familiar if you know Chrome, with the ad blocker already on and some extras you can ignore.",
  media: {
    kind: "drawing",
    drawing: "browser-blocker-panel",
    alt: "Simple drawing of a browser window with tabs on top, one web page, and a small open panel under a shield button in the address bar that shows a count and a switch",
    caption: "Our drawing of the layout. The real Shields panel is on Brave's own page.",
    credit: { name: "Brave: Shields", url: "https://brave.com/shields/" },
  },
  notes: {
    setup: {
      text: "Import Bookmarks and Settings, in the Bookmarks menu, brings in what you had in another browser on the same computer. Passwords from Chrome have to be saved to a file there and then loaded into Brave.",
      sources: ["import"],
    },
    learning: {
      text: "The one idea to learn is Shields: it blocks third-party ads and trackers on every site from the start. If a page looks broken, you can turn Shields off for that site alone. Extensions come from the Chrome Web Store.",
      sources: ["shields", "extensions"],
    },
    daily: {
      text: "Tabs can sit along the top or down the side, in groups, or two at a time in a split view. The Leo assistant is free without an account, within limits. The crypto wallet and paid ads are optional; the VPN costs extra.",
      sources: ["compare", "features", "whatsNew", "leo", "premium"],
    },
    phone: {
      text: "Free apps for iPhone and Android, with Shields built in. Sync carries bookmarks, passwords and tabs between your devices. Brave's help page on extensions covers only the computer version.",
      sources: ["shields", "features", "extensions"],
    },
    accessibility: {
      text: "We found no public accessibility report on Brave's site or in its help. The browser has a night mode, and Speedreader, which strips clutter from a page so you can focus on reading.",
      sources: ["compare", "features"],
    },
  },
  sources: {
    import: { name: "Brave Help: Import or export browsing data", url: "https://support.brave.app/hc/en-us/articles/360019782291-How-do-I-import-or-export-browsing-data" },
    shields: { name: "Brave: Shields", url: "https://brave.com/shields/" },
    extensions: { name: "Brave Help: Add extensions", url: "https://support.brave.app/hc/en-us/articles/360017909112-How-can-I-add-extensions-to-Brave" },
    compare: { name: "Brave: Feature list, next to the DuckDuckGo browser", url: "https://brave.com/compare/duckduckgo-browser-vs-brave/" },
    features: { name: "Brave: Browser features", url: "https://brave.com/features/" },
    whatsNew: { name: "Brave: What's new on desktop", url: "https://brave.com/whats-new/desktop/" },
    leo: { name: "Brave Help: Leo's AI models", url: "https://support.brave.app/hc/en-us/articles/26727364100493-What-are-the-differences-between-Leo-s-AI-Models" },
    premium: { name: "Brave: Premium products and prices", url: "https://brave.com/premium/" },
  },
  checkedOn: "2026-12-30",
};
