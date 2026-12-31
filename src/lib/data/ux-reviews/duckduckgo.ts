import type { UxProfile } from "./types";

/**
 * DuckDuckGo is a search engine you can use in any browser and a free browser of its
 * own for Mac, Windows, iPhone and Android. These notes are about the browser, which
 * has the search engine built in; the first note says so.
 *
 * We found no page that clears its screenshots for publication, and could not confirm a
 * video on its own channel (YouTube did not open for our reader). So this is our own
 * drawing, with a link to DuckDuckGo's own page of product updates.
 */
export const DUCKDUCKGO_UX: UxProfile = {
  slug: "duckduckgo",
  aliases: ["duckduckgo-search-engine"],
  name: "DuckDuckGo",
  feel: "Pared down: private search in the middle, blocking already on, and one button that clears your tracks.",
  media: {
    kind: "drawing",
    drawing: "browser-search-home",
    alt: "Simple drawing of a browser window whose new tab shows one large search box in the middle, with a round clear button in the toolbar",
    caption: "Our drawing of the layout. DuckDuckGo shows its browser and search on its own updates page.",
    credit: { name: "DuckDuckGo: What's new", url: "https://duckduckgo.com/updates" },
  },
  notes: {
    setup: {
      text: "You can set DuckDuckGo as the search engine in the browser you have, or install its own free browser for Mac, Windows, iPhone or Android. These notes are about that browser. On a computer or Android phone it can import your saved passwords.",
      sources: ["browser", "passwords"],
    },
    learning: {
      text: "The new idea is the Fire Button, which clears cookies and other traces of the sites you visited, in one tab or all of them. Marking a site as fireproof keeps you signed in there. Bookmarks and downloads stay.",
      sources: ["fire"],
    },
    daily: {
      text: "It blocks trackers, most ads and most YouTube video ads. On a computer, the only extensions it takes are a few password managers. The Duck.ai assistant is free up to a daily limit, and one switch turns the AI off.",
      sources: ["browser", "adBlocking", "extensions", "limits", "updates"],
    },
    phone: {
      text: "The iPhone and Android apps have the Fire Button and block ads too. Sync & Backup carries bookmarks, passwords and Duck.ai chats between devices. Only the Android app can also block trackers inside your other apps.",
      sources: ["fire", "adBlocking", "sync", "appTracking"],
    },
    accessibility: {
      text: "We found no public accessibility report or statement on DuckDuckGo's site or in its help pages, whose list of topics has no page on accessibility.",
      sources: ["help"],
    },
  },
  sources: {
    browser: { name: "DuckDuckGo Help: Does DuckDuckGo make a browser?", url: "https://duckduckgo.com/duckduckgo-help-pages/get-duckduckgo/does-duckduckgo-make-a-browser" },
    passwords: { name: "DuckDuckGo Help: Importing passwords", url: "https://duckduckgo.com/duckduckgo-help-pages/sync-and-backup/importing-passwords" },
    fire: { name: "DuckDuckGo Help: The Fire Button, Fire Windows and Fire Tabs", url: "https://duckduckgo.com/duckduckgo-help-pages/privacy/fire-tabs" },
    adBlocking: { name: "DuckDuckGo Help: Ad blocking", url: "https://duckduckgo.com/duckduckgo-help-pages/ad-blocking" },
    extensions: { name: "DuckDuckGo Help: Adding third-party extensions", url: "https://duckduckgo.com/duckduckgo-help-pages/passwords-autofill/adding-third-party-extensions" },
    limits: { name: "DuckDuckGo Help: Duck.ai usage limits", url: "https://duckduckgo.com/duckduckgo-help-pages/duckai/usage-limits" },
    updates: { name: "DuckDuckGo: What's new", url: "https://duckduckgo.com/updates" },
    sync: { name: "DuckDuckGo Help: Sync & Backup", url: "https://duckduckgo.com/duckduckgo-help-pages/sync-and-backup" },
    appTracking: { name: "DuckDuckGo Help: App Tracking Protection", url: "https://duckduckgo.com/duckduckgo-help-pages/p-app-tracking-protection/what-is-app-tracking-protection" },
    help: { name: "DuckDuckGo Help Pages", url: "https://duckduckgo.com/duckduckgo-help-pages/" },
  },
  checkedOn: "2026-12-30",
};
