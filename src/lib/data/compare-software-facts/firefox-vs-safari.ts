// Firefox vs Safari, checked Dec 31, 2026.
//
// Battery hours, memory, speed and "99.8% coverage" figures had no source and contradicted each other
// (Safari 6-7 or 15-17 hours; Firefox 10,000 or 150,000 add-ons), so they are dropped. Apple's own test
// compares Safari with Chrome, not Firefox. Corrected: Firefox has optional AI features and a free VPN,
// "every iPhone browser must use WebKit" (not in the EU), and Safari's "None" for AI.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const FIREFOX_VS_SAFARI: Record<string, CompareContentOverride> = {
  "firefox-vs-safari": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    // The answer depends on the reader, so nobody is crowned; a winner would draw a made-up score out of 10.
    quickAnswerWinnerName: null,
    metaTitle: "Firefox vs Safari 2026: Devices, Privacy & Extensions",
    metaDescription: "Safari comes with Apple devices and syncs through iCloud. Firefox also runs on Windows, Linux and Android. Compare privacy, extensions and AI features.",
    shortAnswer: "Safari comes with every iPhone, iPad and Mac, syncs through iCloud and limits tracking by default, but runs only on Apple devices. Firefox runs on Windows, Mac, Linux, Android and iPhone, blocks trackers by default and has over 30,000 extensions. Choose Safari if everything you own is from Apple, and Firefox if you also use Windows, Linux or Android.",
    verdict: "Choose Firefox if you use more than one kind of device, want many extensions, or prefer open-source software. Choose Safari if you use only Apple devices and want a browser that is already installed, syncs through iCloud and lets you add extensions on the iPhone too.",
    dropKeyDifferences: [
      "Battery Life (macOS)",
      "Latest Version",
      "Memory Usage (Baseline)",
    ],
    keyDifferences: {
      "Platform Availability": { entityAValue: "Windows, macOS, Linux, Android and iPhone", entityBValue: "Apple devices only", winner: "a" },
      "Extension Ecosystem": {
        label: "Extensions",
        entityAValue: "Over 30,000, on computers and Android but not iPhone",
        entityBValue: "From the App Store, on Mac, iPhone and iPad",
        winner: "tie",
      },
      "Privacy Features": {
        entityAValue: "Blocks tracking cookies and fingerprinters by default; free VPN in some countries",
        entityBValue: "Limits cross-site tracking by default and hides your IP address from known trackers",
        winner: "tie",
      },
      Cost: {
        entityAValue: "Free",
        entityBValue: "Free with Apple devices; Private Relay needs iCloud+, from $0.99 a month in the U.S.",
        winner: "tie",
      },
    },
    keepAttributeSlugs: [
      "built-in-vpn-data-limit",
      "cookie-isolation-strategy",
      "engine-base",
      "organization-type",
      "built-in-ai-features",
    ],
    attributeUnits: { "built-in-vpn-data-limit": null, "cookie-isolation-strategy": null, "engine-base": null },
    attributes: {
      "built-in-vpn-data-limit": {
        Firefox: {
          valueText: "50 GB a month, and unlimited through January 2027; not in every country",
          valueNumber: null,
          winner: true,
        },
        Safari: {
          valueText: "No VPN; Private Relay, part of paid iCloud+, protects browsing in Safari",
          valueNumber: null,
          winner: false,
        },
      },
      "cookie-isolation-strategy": {
        Firefox: { valueText: "Total Cookie Protection keeps each site's cookies apart, on by default" },
        Safari: { valueText: "Third-party cookies can't track you by default" },
      },
      "engine-base": {
        Firefox: { valueText: "Gecko, Mozilla's own engine" },
        Safari: { valueText: "WebKit, Apple's own engine" },
      },
      "organization-type": {
        Firefox: { valueText: "Mozilla Corporation, owned by the nonprofit Mozilla Foundation" },
        Safari: { valueText: "Apple" },
      },
      "built-in-ai-features": {
        Firefox: { valueText: "Optional: a chatbot you choose in the sidebar, and Smart Window, a beta in some countries" },
        Safari: { valueText: "Sorts tabs into topics, watches a page for changes and builds extensions you describe (macOS 27 with Apple Intelligence, not in every language or region)" },
      },
    },
    entityText: {
      Firefox: {
        shortDesc: "Open-source browser for Windows, macOS, Linux, Android and iPhone, with tracker blocking on by default.",
        bestFor: "People who use Windows, Linux or Android next to a Mac or iPhone, and anyone who wants many extensions",
      },
      Safari: {
        shortDesc: "Apple's own browser, built into iPhone, iPad and Mac, with tracking prevention on by default.",
        bestFor: "People who use only Apple devices and want tabs, bookmarks and passwords to sync through iCloud",
      },
    },
    prosCons: {
      Firefox: {
        "Available on Windows, macOS, Linux, Android, and iOS": "Runs on Windows, macOS, Linux, Android and iPhone",
        "10,000+ add-ons and extensions for deep customization": "Over 30,000 extensions, which also work on Android",
        "Enhanced Tracking Protection blocks 2,000+ known trackers by default": "Blocks tracking cookies, fingerprinters and cryptominers by default",
        "Open-source code auditable by security researchers": "Open source, so anyone can read its code",
        "Hardware acceleration for faster rendering on supported GPUs": "Free built-in VPN for browsing, in the countries where Mozilla offers it",
        "Uses 150-200 MB more memory than Safari on macOS": "No extensions in the iPhone app",
        "Battery drain 25-30% faster than Safari on MacBook compared to Safari": "Has to be installed, and on a Mac its bookmarks and tabs sync through a Mozilla account, not iCloud",
      },
      Safari: {
        "6-7 hour battery life on MacBook Air—25% longer than Firefox": "Up to 18 hours of video streaming on a MacBook Air, in Apple's own test (August 2026)",
        "Native integration with Apple ecosystem (Keychain, iCloud Sync, AirDrop)": "Bookmarks, history, open tabs and Tab Groups sync through iCloud",
        "Lightweight memory footprint (300-400 MB baseline)": "Already installed on every iPhone, iPad and Mac",
        "44 new features in version 26.4 with Keyboard Lock API support": "Profiles keep work and home browsing apart, and Tab Groups can be shared",
        "Intelligent Tracking Prevention and iCloud Private Relay for privacy": "Limits cross-site tracking by default, and a Privacy Report shows which trackers it stopped",
        "Limited to Apple devices only (macOS, iOS, iPadOS)": "Only for Apple devices: there is no current version for Windows, Linux or Android",
        "Significantly smaller extension library (~1,500 vs Firefox's 10,000+)": "Extensions have to be installed on each device separately",
      },
    },
    faqAnswers: {
      "Is Firefox more private than Safari?": "They are close, and both limit tracking from the start. Firefox blocks tracking cookies, fingerprinters and cryptominers by default, and lets you go further with its Strict setting or with extensions such as uBlock Origin. Safari's Intelligent Tracking Prevention limits cross-site tracking and hides your IP address from known trackers. Hiding it from the sites you visit too takes Private Relay, which comes with the paid iCloud+. Firefox's built-in VPN does that for free, but isn't offered in every country.",
      "Can I use Firefox on iPhone?": "Yes. Firefox for iPhone is free and syncs bookmarks, passwords and open tabs with Firefox on your computer. You can't add extensions to it, because Apple's system for extensions doesn't fit Firefox's. Under the hood it is closer to Safari than on a computer: Apple lets iPhone browsers use an engine other than its own WebKit only in some places, such as the European Union.",
      "Is Safari available on Windows or Android?": "No. Apple makes Safari only for its own devices. It once had a Windows version, but no longer offers updates for it. There is no Android version. If you use iCloud for Windows, your Safari bookmarks can still sync to a Windows computer. To use the same browser everywhere, Firefox runs on Windows, macOS, Linux, Android and iPhone.",
      "Which browser uses less battery — Firefox or Safari?": "We found no test by either maker that compares the two. Apple says Safari gave up to 18 hours of video streaming on a 15-inch MacBook Air, and up to 5 hours more than Chrome, in its own August 2026 test. That test did not include Firefox. If battery life decides it for you, use each browser on your own Mac for a day and compare.",
      "Does Firefox support Chrome extensions?": "Not directly from the Chrome Web Store. Firefox has its own store, addons.mozilla.org, with over 30,000 extensions, and many popular ones are offered in both. When you import your data from Chrome, Firefox can add the extensions that have a matching Firefox version. It runs both the newer Manifest V3 extensions and the older V2 ones that Chrome has switched off. Safari extensions come from the App Store instead.",
    },
    sources: [
      {
        claim: "Firefox: Windows, macOS, Linux, iOS and Android; over 30,000 extensions; optional AI; free VPN with unlimited data through January 2027",
        url: "https://www.firefox.com/en-US/",
      },
      {
        claim: "Firefox built-in VPN: 50 GB a month, free, Mozilla account, selected regions, Firefox traffic only",
        url: "https://support.mozilla.org/en-US/kb/built-in-vpn",
      },
      {
        claim: "Firefox Standard protection and Total Cookie Protection, on by default",
        url: "https://support.mozilla.org/en-US/kb/enhanced-tracking-protection-firefox-desktop",
      },
      {
        claim: "Firefox AI chatbot in the sidebar",
        url: "https://support.mozilla.org/en-US/kb/use-sidebar-access-tools-and-vertical-tabs",
      },
      {
        claim: "Smart Window, an optional AI browsing window",
        url: "https://blog.mozilla.org/en/firefox/firefox-roadmap-152",
      },
      {
        claim: "Firefox on Android installs extensions",
        url: "https://support.mozilla.org/en-US/kb/find-and-install-add-ons-firefox-android",
      },
      { claim: "Firefox on iOS has no add-ons", url: "https://support.mozilla.org/ig/kb/add-ons-firefox-ios" },
      {
        claim: "Firefox Sync: bookmarks, passwords and open tabs through a Mozilla account",
        url: "https://support.mozilla.org/en-US/kb/sync",
      },
      {
        claim: "Firefox imports matching Chrome extensions",
        url: "https://support.mozilla.org/en-US/kb/import-data-another-browser",
      },
      {
        claim: "Firefox supports Manifest V2 next to V3",
        url: "https://blog.mozilla.org/en/firefox/firefox-manifest-v3-adblockers/",
      },
      {
        claim: "Manifest V2 extensions disabled in Chrome on July 24, 2025",
        url: "https://developer.chrome.com/docs/extensions/develop/migrate/mv2-deprecation-timeline",
      },
      {
        claim: "Mozilla Foundation owns the Mozilla Corporation",
        url: "https://www.mozilla.org/en-US/foundation/annualreport/2024/article/financing-an-open-internet-mozillas-path-forward/",
      },
      {
        claim: "Safari: tracking prevention, Privacy Report, IP address hidden from known trackers, profiles, extensions; 18 hours of video and speed benchmarks in Apple's own August 2026 tests",
        url: "https://www.apple.com/safari/",
      },
      { claim: "Safari comes with Apple's systems; no updates for Windows", url: "https://support.apple.com/en-us/102665" },
      {
        claim: "iCloud syncs Safari bookmarks, history, open tabs, Tab Groups and profiles; extensions are installed per device; bookmarks sync to Windows",
        url: "https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-safari-mm9b8da4f328/icloud",
      },
      {
        claim: "Safari extensions on iPhone",
        url: "https://support.apple.com/guide/iphone/get-extensions-iphab0432bf6/ios",
      },
      { claim: "Private Relay is part of iCloud+ and works in Safari", url: "https://support.apple.com/en-us/102602" },
      { claim: "iCloud+ from $0.99 a month in the U.S.", url: "https://support.apple.com/en-us/108047" },
      {
        claim: "Safari on macOS 27: tab topics, Notify Me, Describe an Extension; vertical tabs in 27.3",
        url: "https://support.apple.com/en-us/127257",
      },
      {
        claim: "Browser engines other than WebKit are allowed for iPhone users in the EU",
        url: "https://developer.apple.com/support/alternative-browser-engines/",
      },
    ],
    retiredClaims: [
      "10,000+",
      "1,500",
      "4-5 hours",
      "6-7 hour",
      "15-17 hours",
      "450-550",
      "300-400 MB",
      "149.0",
      "26.4",
      "150,000",
      "99.8%",
      "2,000+",
      "10-30%",
      "215 million",
      "M1/M2",
      "legally required",
      "proprietary",
    ],
    expertAnalysisReplacements: {
      "Firefox and Safari are two of the most privacy-conscious mainstream browsers — but they pursue that goal from fundamentally different architectures and for different user populations. The comparison really only applies to macOS and iOS users, since Safari is unavailable on Windows or Android.": "Firefox and Safari both limit tracking by default, but they are made for different people. Safari is Apple's own browser and runs only on its devices. Firefox is an open-source browser that runs on almost anything. If you use a Mac or an iPhone, you can choose either. On Windows, Linux or Android the choice is made for you, because Safari doesn't run there.",
      "Safari is Apple's integrated browser, built into every iPhone, iPad, and Mac. Its core advantages are performance and energy efficiency on Apple hardware. Safari consistently delivers lower power consumption than competing browsers on Apple Silicon (M-series chips), where it accesses hardware optimization that cross-platform browsers running on the same Electron or Chromium architecture cannot reach. Apple's own tests and third-party battery benchmark reviews (Notebookcheck, The Verge's battery testing protocols) consistently show Safari extending MacBook battery life by 10-30% compared to Chrome and Firefox under equivalent workloads. On iOS, Safari is the only browser with true native rendering; all other iOS browsers (including Chrome and Firefox) are legally required by Apple to use WebKit under the hood, making them essentially Safari skins with different UI.": "Safari is built into every iPhone, iPad and Mac, and is updated along with the device. Bookmarks, history, open tabs, Tab Groups and profiles sync through iCloud. On a Mac, macOS 27.3 added vertical tabs, and macOS 27 brought tabs that sort themselves into topics, alerts when a page changes, and extensions you can describe in words. Apple says Safari gave up to 18 hours of video streaming on a 15-inch MacBook Air in its August 2026 test, up to 5 hours more than Chrome. It published no such figure against Firefox.",
      "Privacy is Safari's strongest overt marketing claim and, to a significant extent, legitimate. Intelligent Tracking Prevention (ITP), Private Browsing with fingerprint protection, and Safari's integration with iCloud Private Relay (paid, part of iCloud+) create meaningful barriers to cross-site tracking. Apple's business model — selling hardware rather than advertising — means Safari genuinely has less financial incentive to collect behavioral data than Google's Chrome.": "On privacy, Safari's Intelligent Tracking Prevention limits tracking across sites and hides your IP address from known trackers. A Privacy Report lists the trackers it stopped, and Private Browsing windows lock when you aren't using them. Private Relay, which hides your IP address from the sites you visit in Safari, is part of iCloud+, from $0.99 a month in the U.S., and isn't available in every country.",
      "Firefox's privacy position is different in origin and emphasis. Mozilla Firefox is the most extensively customizable privacy browser available to regular consumers. Its extension ecosystem — Privacy Badger, uBlock Origin, NoScript, and dozens of others — allows users to build a privacy configuration that exceeds what any browser ships with by default. Firefox also supports WebExtensions, the same standard as Chrome extensions, giving it broad compatibility with the extension ecosystem. Mozilla's open-source model means Firefox's code is publicly auditable — a meaningful transparency advantage over any closed-source browser.": "Firefox blocks tracking cookies, fingerprinters and cryptominers in its Standard setting, and keeps each site's cookies apart. The Strict setting blocks more but can break some sites. You can go further with extensions: Firefox lists over 30,000, and still runs the older Manifest V2 kind that gives ad blockers such as uBlock Origin more control. Its built-in VPN is free with a Mozilla account, covers only browsing in Firefox and is offered in selected countries. The code is open source, so anyone can check how it works.",
      "Cross-platform availability is Firefox's most important structural advantage over Safari. Firefox runs natively on Windows, macOS, Linux, Android, and iOS — with full sync (bookmarks, passwords, open tabs, extensions) across all platforms. A developer or power user working across Windows and Mac can maintain a consistent browsing environment on Firefox; Safari locks them into Apple devices exclusively.": "Firefox runs on Windows, macOS, Linux, Android and iPhone, and a Mozilla account syncs bookmarks, passwords and open tabs across them. Extensions and settings sync only between computers. Extensions work on Android, but not on iPhone, where Safari does have them. So if you rely on an extension on your iPhone, Safari is the one to use there.",
      "Performance on macOS has historically favored Safari, though the gap has narrowed as Firefox's macOS optimization has improved. On Windows and Linux, Firefox is the best privacy-focused alternative to Chrome for users not in the Apple ecosystem.": "On speed, Apple says Safari scored higher on average than Chrome, Edge and Firefox in the benchmarks it ran in August 2026. That is the maker's own test on its own computers, and we have not repeated it. Speed and memory use change with every version, and depend on your device and the sites you open. Both browsers are free, so a day with each on your own computer tells you more.",
      "The choice: Safari for Apple ecosystem users who want the best battery life and seamless Apple device integration; Firefox for cross-platform users who want the most configurable privacy setup, particularly with uBlock Origin.": "The choice: Safari if you use only Apple devices and want something that is already there and syncs through iCloud. Firefox if you also use Windows, Linux or Android, want the widest choice of extensions, or prefer open-source software.",
    },
  },
};
