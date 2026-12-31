// Chrome vs Firefox, checked Dec 31, 2026.
//
// Speed, memory, start-up and market share figures had no source and disagreed with each other
// (380, 420, 440 and 450 MB for the same thing), so they are dropped. The page said Chrome blocks
// third-party cookies (only in Incognito mode by default), that Chrome has no AI assistant (Gemini in
// Chrome), that Firefox has none (a sidebar chatbot, optional) and that Privacy Sandbox replaces
// cookies (Google kept the cookies and removed those tools). Mozilla does earn money from ads.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const CHROME_VS_FIREFOX: Record<string, CompareContentOverride> = {
  "chrome-vs-firefox": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    // The answer depends on the reader, so nobody is crowned; a winner would draw a made-up score out of 10.
    quickAnswerWinnerName: null,
    metaTitle: "Chrome vs Firefox 2026: Privacy, Extensions & AI",
    metaDescription: "Chrome works best with a Google Account. Firefox blocks trackers by default and takes extensions on Android. Compare privacy, extensions, tabs and AI.",
    shortAnswer: "Google Chrome is the easier choice if you use a Google Account, which carries your bookmarks and passwords between devices, and it has the Gemini assistant built in. Firefox blocks tracking cookies and fingerprinters by default, takes extensions on Android as well as on computers, and is made by a company that a nonprofit owns. Both are free and run on Windows, Mac, Linux, Android and iPhone.",
    verdict: "Choose Chrome if you live in Google's services, want Gemini in the browser, or need an extension that exists only in the Chrome Web Store. Choose Firefox if you want tracker blocking without changing a setting, full ad blocker extensions such as uBlock Origin, or extensions on an Android phone.",
    dropKeyDifferences: [
      "Memory Usage (Idle)",
      "JavaScript Execution Speed",
      "Startup Time",
    ],
    keyDifferences: {
      "Market Share": {
        label: "Platforms",
        entityAValue: "Windows, Mac, Linux, ChromeOS, Android and iPhone",
        entityBValue: "Windows, Mac, Linux, Android and iPhone",
        winner: "tie",
      },
      "Tracking Protection": {
        entityAValue: "Blocks third-party cookies by default only in Incognito mode",
        entityBValue: "Blocks tracking cookies, fingerprinters and cryptominers by default",
        winner: "b",
      },
      "Data Sharing with Company": {
        label: "Maker",
        entityAValue: "Google",
        entityBValue: "Mozilla Corporation, owned by the nonprofit Mozilla Foundation",
        winner: "tie",
      },
      "Extension Ecosystem Size": {
        label: "Extensions",
        entityAValue: "Chrome Web Store, on computers only",
        entityBValue: "Over 30,000 extensions, on computers and Android",
        winner: "tie",
      },
    },
    keepAttributeSlugs: [
      "google-services-integration",
      "native-ad-blocking",
      "built-in-ai-features",
      "tab-management-system",
    ],
    attributes: {
      "google-services-integration": {
        "Google Chrome": { valueText: "One Google Account for sync, saved passwords and Gemini", winner: true },
        "Mozilla Firefox": { valueText: "None built in; sync uses a Mozilla account", winner: false },
      },
      "native-ad-blocking": {
        "Google Chrome": { valueText: "Only on sites with intrusive ads, such as flashing or autoplaying ones", winner: false },
        "Mozilla Firefox": {
          valueText: "No general ad blocker; trackers are blocked by default and ad blockers come as extensions",
          winner: false,
        },
      },
      "built-in-ai-features": {
        "Google Chrome": { valueText: "Gemini in Chrome, when signed in and in supported countries", winner: false },
        "Mozilla Firefox": { valueText: "Optional: a chatbot you choose in the sidebar, and Smart Window, a beta in some countries", winner: false },
      },
      "tab-management-system": {
        "Google Chrome": { valueText: "Tabs on top or down the side, groups that sync, and Tab Search", winner: false },
        "Mozilla Firefox": { valueText: "Tabs on top or down the side in the sidebar, and tab groups", winner: false },
      },
    },
    entityText: {
      "Google Chrome": {
        shortDesc: "Google's browser, with sync through a Google Account, the Chrome Web Store and the Gemini assistant.",
        bestFor: "People who use Google's services every day or need extensions from the Chrome Web Store",
      },
      "Mozilla Firefox": {
        shortDesc: "Open-source browser with tracker blocking on by default, made by a company that the nonprofit Mozilla Foundation owns.",
        bestFor: "People who want tracker blocking without setting it up, or extensions on an Android phone",
      },
    },
    prosCons: {
      "Google Chrome": {
        "Fastest JavaScript execution (26% faster than Firefox)": "Memory Saver puts tabs you aren't using to sleep, which frees memory",
        "Largest extension ecosystem with 188,000+ add-ons": "Extensions from the Chrome Web Store on a computer",
        "Seamless integration with Google Workspace, Gmail, and YouTube": "Gemini can answer questions about your open tabs, in the countries where Google offers it",
        "Fastest startup time at 2.1 seconds": "Runs on Windows, Mac, Linux, ChromeOS, Android and iPhone",
        "Excellent sync across devices with Google Account": "Your Google Account carries bookmarks, passwords and, if you turn it on, tabs and history between devices",
        "High memory consumption (380 MB idle, 40% more than Firefox)": "No extensions in the phone apps",
        "Extensive data collection for ad targeting and profiling": "Third-party cookies, which can follow you across sites, are blocked by default only in Incognito mode",
        "Proprietary codebase limits user control": "Older extensions built on Manifest V2, such as the original uBlock Origin, no longer work",
      },
      "Mozilla Firefox": {
        "Enhanced tracking protection blocks fingerprinting and 3rd-party tracking": "Blocks tracking cookies, fingerprinters and cryptominers by default",
        "40% lower memory usage (220 MB idle) for resource-constrained devices": "Extensions work on Android phones as well as on computers",
        "100% open-source with transparent privacy practices": "Open source, so anyone can read its code",
        "Mozilla collects minimal data; no ad-tech business model": "Made by a company that a nonprofit, the Mozilla Foundation, owns",
        "Strong privacy by default without manual configuration": "Free built-in VPN for browsing, in the countries where Mozilla offers it",
        "Significantly slower JavaScript performance (21% slower than Chrome)": "No extensions in the iPhone app",
        "Much smaller extension library (12,500 vs 188,000 extensions)": "Extensions and settings sync only between computers, not to phones",
        "Slower startup time (2.8 seconds vs Chrome's 2.1 seconds)": "The Strict tracking protection setting can break some sites",
      },
    },
    faqAnswers: {
      "Is Firefox faster than Chrome?": "There is no answer that holds for every computer, so we don't name a winner. Speed depends on your device, the sites you open and your extensions. Both are free, so the best test is to open your usual sites in each for a day. If Chrome feels heavy with many tabs, turn on Memory Saver in its performance settings, which puts tabs you aren't using to sleep.",
      "Is Firefox more private than Chrome?": "Out of the box, yes, when it comes to tracking by other companies. Firefox's Standard protection blocks tracking cookies, fingerprinters and cryptominers from the first day, and keeps every site's cookies apart. Chrome blocks third-party cookies by default only in Incognito mode, and in normal windows you decide in the settings. Google planned to remove those cookies, but said in April 2025 that it would keep the choice as it is.",
      "Can Chrome extensions work in Firefox?": "Not directly. Firefox has its own store, addons.mozilla.org, with over 30,000 extensions, and many popular ones are offered in both stores. When you import your data from Chrome, Firefox can also add the extensions that have a matching Firefox version. One difference matters for ad blocking: Firefox still runs the older Manifest V2 extensions, such as the original uBlock Origin, and Chrome stopped in July 2025.",
      "Should I switch from Chrome to Firefox?": "Switch if you want tracker blocking without setting it up, a stronger ad blocker, or extensions on an Android phone. Firefox can import your bookmarks from Chrome, and your history too. On Windows, passwords have to be saved to a file in Chrome first. Stay with Chrome if you rely on your Google Account to carry everything between devices, want Gemini in the browser, or use an extension that Firefox doesn't have. You can keep both installed while you decide.",
    },
    sources: [
      {
        claim: "Chrome: third-party cookies blocked by default in Incognito mode, a choice in normal windows",
        url: "https://support.google.com/chrome/answer/95647",
      },
      {
        claim: "Google keeps third-party cookies and its current choice in Chrome (April 22, 2025); Privacy Sandbox tools for Chrome removed",
        url: "https://privacysandbox.google.com/blog/privacy-sandbox-next-steps",
      },
      {
        claim: "Chrome: vertical tabs, tab groups that sync, Tab Search",
        url: "https://support.google.com/chrome/answer/2391819?hl=en&co=GENIE.Platform%3DDesktop",
      },
      { claim: "Chrome on Windows, ChromeOS, Linux, Mac and phones", url: "https://www.google.com/chrome/tips/" },
      {
        claim: "Chrome sync through a Google Account; history and tabs are a separate switch",
        url: "https://support.google.com/chrome/answer/165139?hl=en-GB&co=GENIE.Platform%3DiOS",
      },
      {
        claim: "Chrome extensions install on a computer; a phone can only send one to it",
        url: "https://support.google.com/chrome_webstore/answer/2664769?hl=en",
      },
      {
        claim: "Manifest V2 extensions disabled everywhere on July 24, 2025",
        url: "https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline",
      },
      {
        claim: "Gemini in Chrome: sign-in, supported regions, shared tabs",
        url: "https://support.google.com/gemini/answer/16283624",
      },
      {
        claim: "Memory Saver deactivates tabs you aren't using",
        url: "https://support.google.com/chrome/answer/12929150?hl=en",
      },
      {
        claim: "Chrome removes ads on sites with intrusive ads",
        url: "https://support.google.com/chrome/answer/7632919?hl=en&co=GENIE.Platform%3DDesktop",
      },
      {
        claim: "Firefox: Windows, macOS, Linux, iOS and Android; over 30,000 extensions; nonprofit-backed; optional AI; free VPN",
        url: "https://www.firefox.com/en-US/",
      },
      {
        claim: "Firefox Standard protection blocks tracking cookies, fingerprinters and cryptominers by default; Strict may break sites",
        url: "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
      },
      {
        claim: "Firefox vertical tabs and AI chatbot in the sidebar",
        url: "https://support.mozilla.org/en-US/kb/use-sidebar-access-tools-and-vertical-tabs",
      },
      { claim: "Firefox tab groups", url: "https://support.mozilla.org/en-US/kb/tab-groups" },
      {
        claim: "Smart Window, an optional AI browsing window",
        url: "https://blog.mozilla.org/en/firefox/firefox-roadmap-152",
      },
      {
        claim: "Firefox built-in VPN: free, Mozilla account, selected regions",
        url: "https://support.mozilla.org/en-US/kb/built-in-vpn",
      },
      {
        claim: "Firefox on Android installs extensions",
        url: "https://support.mozilla.org/en-US/kb/find-and-install-add-ons-firefox-android",
      },
      { claim: "Firefox on iOS has no add-ons", url: "https://support.mozilla.org/ig/kb/add-ons-firefox-ios" },
      {
        claim: "Firefox Sync: extensions and settings only between computers",
        url: "https://support.mozilla.org/en-US/kb/sync",
      },
      {
        claim: "Firefox imports bookmarks and, from some browsers, passwords, history and matching Chrome extensions",
        url: "https://support.mozilla.org/en-US/kb/import-data-another-browser",
      },
      {
        claim: "Firefox keeps Manifest V2 extensions such as uBlock Origin (February 25, 2025)",
        url: "https://blog.mozilla.org/en/firefox/firefox-manifest-v3-adblockers/",
      },
      {
        claim: "Mozilla Foundation owns the Mozilla Corporation; income mainly from search deals, plus advertising",
        url: "https://www.mozilla.org/en-US/foundation/annualreport/2024/article/financing-an-open-internet-mozillas-path-forward/",
      },
    ],
    retiredClaims: [
      "65%",
      "380 MB",
      "220 MB",
      "1,240",
      "980 ops",
      "188,000",
      "200,000+",
      "12,500",
      "2.1 seconds",
      "2.8 seconds",
      "26% faster",
      "4-8GB",
      "no native assistant",
      "doesn't profit from ads",
      "Chrome 115",
      "StatCounter",
    ],
    expertAnalysisReplacements: {
      "Google Chrome and Mozilla Firefox are the two most significant browsers in the history of the web, representing two fundamentally different philosophies: Chrome built by a data-driven advertising company; Firefox built by a non-profit committed to web openness and user privacy.": "Google Chrome and Mozilla Firefox do the same job and look much alike, so the choice comes down to who makes them and what they do before you change a setting. Chrome is Google's browser and works best with a Google Account. Firefox is made by the Mozilla Corporation, which the nonprofit Mozilla Foundation owns, and blocks trackers from the start.",
      "Google Chrome (launched 2008, Google/Alphabet): Chrome has dominated browser market share since overtaking Internet Explorer in 2012. Current global share: ~65% across all devices (StatCounter 2026). Chrome's strengths are well-established: seamless Google account sync (bookmarks, passwords, extensions, open tabs across devices), deepest integration with Google services (Gmail, Drive, Meet, Search), excellent developer tools (DevTools remain the industry benchmark), and the largest extension ecosystem. Chrome's V8 JavaScript engine performance is consistently top-tier in benchmarks. Chrome's multi-process architecture provides stability (one crash doesn't take down the whole browser). Google's regular security patches are rapid and comprehensive. Chrome's weakness is resource consumption — it remains a significant RAM user, though improvements in Chrome 115+ (Efficient Mode, Memory Saver) have reduced this. Chrome's fundamental conflict: it is made by the world's largest digital advertising company, and Chrome's approach to privacy (deprecating third-party cookies via Privacy Sandbox, introduced in 2024) reflects that tension — Privacy Sandbox has been criticized by privacy advocates as replacing one tracking mechanism with another.": "Google Chrome is built on the open-source Chromium project. Sign in with a Google Account and your bookmarks and passwords appear on your other devices, with tabs and history as a separate switch. Extensions come from the Chrome Web Store and work on computers, not in the phone apps. Tabs can run along the top or down the side, and tab groups are saved and synced. Gemini, Google's AI assistant, can answer questions about your open tabs, in the countries where Google offers it. Memory Saver puts tabs you aren't using to sleep. On privacy, Chrome blocks third-party cookies by default only in Incognito mode. Google had planned to remove those cookies altogether, but in April 2025 it decided to keep them, and it has since removed the Privacy Sandbox tools that were meant to replace them.",
      "Mozilla Firefox (launched 2004, Mozilla Foundation): Firefox is the only major browser made by a non-profit. Current global share: ~3% (desktop ~8%, mobile <1%). Firefox's strengths are its privacy defaults: Enhanced Tracking Protection (blocks third-party trackers, cross-site cookies, cryptominers, and fingerprinters by default in Strict mode), Total Cookie Protection (container isolation prevents cross-site cookie tracking), and Strict mode for maximum blocking with minimal site breakage. Firefox's Firefox Multi-Account Containers extension isolates different web sessions (work, personal, shopping) so they cannot share cookies or track each other — a unique capability. Firefox's extensions ecosystem, while smaller than Chrome's, includes uBlock Origin, which works fully and without restriction in Firefox (Google's Manifest V3 changes in Chrome have limited ad-blocker effectiveness; Firefox continues to support the more powerful Manifest V2 standard). Firefox's memory usage is typically lower than Chrome's in real-world multitab scenarios. Firefox's developer tools are excellent, if less commonly the first choice. Firefox Sync provides cross-device syncing for Firefox users.": "Mozilla Firefox turns on Enhanced Tracking Protection from the first day. The Standard setting blocks tracking cookies, fingerprinters and cryptominers, and Total Cookie Protection keeps each site's cookies apart. Strict blocks more, but can break some sites. Firefox lists over 30,000 extensions, and they work on Android too, though not on iPhone. It still runs the older Manifest V2 kind, which gives ad blockers such as uBlock Origin more control, while Chrome has switched those off. The sidebar holds bookmarks, history, vertical tabs and, if you want one, an AI chatbot. A free VPN covers browsing in Firefox, in the countries where it is offered. Mozilla isn't free of commercial interests: most of its income has come from deals with search engines, and it also sells advertising.",
      "The 2026 verdict: Chrome wins on raw performance, Google ecosystem integration, developer tooling, and extension breadth — and for users fully invested in Google's services ecosystem, switching browsers creates real friction with marginal gains. Firefox wins on user privacy by default, anti-tracking architecture, Total Cookie Protection, uBlock Origin's full ad-blocking power, and the principle that a non-profit browser is structurally less conflicted about user data than Google's browser. For privacy-conscious users who want the most tracking protection available in a mainstream browser: Firefox with uBlock Origin in Strict mode. For users who live in Google Workspace, have dozens of Chrome extensions, or need the widest web compatibility: Chrome.": "The 2026 verdict: Chrome is the smoother choice if you already use Gmail, Google Docs and an Android phone, because one account ties them together. Firefox is the better choice if you want tracking blocked without any setup, or the full version of an ad blocker such as uBlock Origin. We leave out speed and memory figures, because they change with every version and depend on your computer. Both are free, so try your own sites in each.",
    },
  },
};
