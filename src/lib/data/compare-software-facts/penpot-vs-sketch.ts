// Penpot vs Sketch (/compare/penpot-vs-sketch), checked Dec 31, 2026.
// Stored order: Penpot first, Sketch second.
//
// The page sold Sketch as a "$120/year subscription" (the subscription is $12
// per editor a month billed yearly, and $120 buys a Mac-only license once), ran
// it on Windows through Parallels (not supported), called it cloud-only (files
// can be saved on your Mac), gave Penpot an MIT license (it is MPL 2.0) and
// about 50 plugins (143 are listed). The lag figures had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const PENPOT_PRICING = "https://penpot.app/pricing";
const PENPOT_GITHUB = "https://github.com/penpot/penpot";
const PENPOT_PLUGINS = "https://penpot.app/penpothub/plugins";
const PENPOT_TOOL = "https://penpot.app/design/design-tool";
const PENPOT_LIBRARIES = "https://help.penpot.app/user-guide/design-systems/libraries/";
const PENPOT_SELFHOST = "https://help.penpot.app/user-guide/first-steps/cloud-selfhost/";
const PENPOT_WEBGL = "https://help.penpot.app/user-guide/first-steps/troubleshooting-webgl/";
const PENPOT_SECURITY = "https://penpot.app/security-whitepaper";
const SKETCH_PRICING = "https://www.sketch.com/pricing/";
const SKETCH_WHAT_IS = "https://www.sketch.com/docs/getting-started/what-is-sketch/";
const SKETCH_SETUP = "https://www.sketch.com/docs/getting-started/setting-up-sketch/";
const SKETCH_COLLAB = "https://www.sketch.com/docs/sharing-and-collaborating/real-time-collaboration/";
const SKETCH_LIBRARIES = "https://www.sketch.com/docs/designing/libraries/";
const SKETCH_FEATURES = "https://www.sketch.com/features/#apps";
const SKETCH_SAVING = "https://www.sketch.com/docs/getting-started/saving-and-managing-documents/";
const SKETCH_EXTENSIONS = "https://sketch.com/extensions";

const PENPOT_COLLAB = "In the browser, on the free plan too";
const SKETCH_COLLAB_VALUE = "In the Mac app, with a subscription; not with the Mac-only license";
const PENPOT_PLUGIN_COUNT = "More than 140 plugins in its directory";
const SKETCH_PLUGIN_COUNT = "Hundreds of plugins and integrations in its directory";
const PENPOT_LIBRARY = "Components, variants and design tokens, in libraries shared within a team";
const SKETCH_LIBRARY = "Libraries of components and styles, with updates you review and accept";

export const PENPOT_VS_SKETCH: Record<string, CompareContentOverride> = {
  "penpot-vs-sketch": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Penpot and Sketch: plan prices, free plan limits, plugins, self-hosting and Windows support, and which one fits your team.",
    shortAnswer:
      "Penpot is an open-source design tool that runs in a web browser, is free for teams of up to eight people and can run on your own server. Sketch is a closed-source Mac app that works offline. After a 30-day trial, Sketch costs $12 per editor a month billed yearly, or $120 per seat once for a license without collaboration.",
    verdict:
      "Choose Penpot if you want a free plan, have people on Windows or Linux, or need to keep designs on your own server. Choose Sketch if everyone who designs has a Mac and you want a native app that works offline and has more plugins. Penpot is the easier one to try, because it opens in a browser and costs nothing for a small team.",
    quickAnswerTldr:
      "Penpot suits teams that want a free, open-source tool in the browser or on their own server. Sketch suits designers on a Mac who want a native app that works offline.",
    quickAnswerKeyFact:
      "Penpot is free for up to eight team members. Sketch costs $12 per editor a month billed yearly after a 30-day trial, and designing in it needs a Mac.",
    quickAnswerWinnerReason:
      "Penpot: free for up to eight people, any system with a browser, and self-hosting. Sketch: a native Mac app, offline work and more plugins.",

    // Lag times: neither maker publishes any.
    dropKeyDifferences: ["Performance on Large Files (50+ artboards)"],
    keyDifferences: {
      "Platform Availability": {
        entityAValue: "Web browser, on Windows, Mac or Linux",
        entityBValue: "Mac app to design; any browser to view and comment",
        winner: "a",
      },
      "Pricing Model (2026)": {
        entityAValue: "Free for up to 8 team members; Unlimited is $7 per editor a month, at most $175 a month",
        entityBValue:
          "Standard: $12 per editor a month billed yearly. Mac-only license: $120 per seat, paid once, with a year of updates",
        winner: "a",
      },
      "Source Code": { entityAValue: "Open source (Mozilla Public License 2.0)", entityBValue: "Closed source", winner: "a" },
      "Plugin Ecosystem Size (2026)": {
        entityAValue: PENPOT_PLUGIN_COUNT,
        entityBValue: SKETCH_PLUGIN_COUNT,
        winner: "b",
      },
      "Real-time Collaboration": { entityAValue: PENPOT_COLLAB, entityBValue: SKETCH_COLLAB_VALUE, winner: "a" },
      "Design System/Component Versioning": {
        entityAValue: PENPOT_LIBRARY,
        entityBValue: SKETCH_LIBRARY,
        winner: "tie",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "annual-cost-per-seat-2026-",
      "supported-operating-systems",
      "plugin-count-2026-",
      "source-code-access",
      "self-hosting-option",
      "design-system-component-library-features",
    ],
    attributeUnits: {
      "plugin-count-2026-": null,
    },
    attributes: {
      "annual-cost-per-seat-2026-": {
        Penpot: { valueText: "$0 for up to 8 team members", valueNumber: 0, winner: true },
        Sketch: { valueText: "$144 per editor on Standard ($12 a month billed yearly)", valueNumber: 144, winner: false },
      },
      "supported-operating-systems": {
        Penpot: { valueText: "Windows, macOS and Linux, in a browser", winner: true },
        Sketch: { valueText: "macOS to design; any system with a browser to view", winner: false },
      },
      "plugin-count-2026-": {
        Penpot: { valueText: PENPOT_PLUGIN_COUNT, valueNumber: 143, winner: false },
        Sketch: { valueText: SKETCH_PLUGIN_COUNT, valueNumber: null, winner: true },
      },
      "source-code-access": {
        Penpot: { valueText: "Open source (Mozilla Public License 2.0)", winner: true },
        Sketch: { valueText: "Closed source", winner: false },
      },
      "self-hosting-option": {
        Penpot: { valueText: "Yes, free on your own server", winner: true },
        Sketch: { valueText: "No, but files can be saved on your own Mac", winner: false },
      },
      "design-system-component-library-features": {
        Penpot: { valueText: PENPOT_LIBRARY, winner: false },
        Sketch: { valueText: SKETCH_LIBRARY, winner: false },
      },
    },

    entityText: {
      Penpot: {
        shortDesc: "Open-source design tool that runs in a browser or on your own server, with real-time collaboration",
        bestFor: "Teams that want a free plan, work on different systems, or need designs on their own server",
      },
      Sketch: {
        shortDesc: "Mac app for interface design, prototypes and design systems, with a web app for viewing and comments",
        bestFor: "Designers and teams who all work on a Mac",
      },
    },
    prosCons: {
      Penpot: {
        "Free to use with no subscription required": "Free for up to eight team members, with 10 GB of storage",
        "Built-in real-time collaboration at no extra cost": "Real-time collaboration on the free plan",
        "Open-source code available on GitHub for customization and security audits":
          "Open-source code on GitHub that you can inspect and change",
        "Self-hosting option for data privacy and infrastructure control":
          "Can run on your own server, so your data stays with you",
        "Significantly smaller plugin ecosystem (~50 vs Sketch's 2,500+)":
          "Fewer plugins than Sketch: a little over 140 in its directory",
        "Performance degradation on complex files with 50+ artboards; 2-4 second interaction lag":
          "Older accounts have to switch on the faster canvas for complex files themselves",
      },
      Sketch: {
        "Optimized performance on files with 50+ artboards (<500ms lag)": "Native Mac app that works online or offline",
        "2,500+ third-party plugins and integrations (Figma, Zeplin, Abstract, etc.)": SKETCH_PLUGIN_COUNT,
        "Advanced design system features including Shared Libraries with component versioning":
          "Libraries of components and styles that you can share with teams",
        "Industry standard in design agencies; strongest job market demand":
          "Viewers can comment and inspect for free in any browser",
        "Native macOS integration with Spotlight search and system fonts": "Files can be saved on your own Mac",
        "$120/year subscription cost per seat (teams cost more)":
          "No free plan for designing after the 30-day trial, except for education",
        "macOS-exclusive; Windows users require Parallels Desktop or virtualization":
          "Designing needs a Mac; there is no Windows or Linux app",
      },
    },

    faqAnswers: {
      "Can I use Penpot or Sketch on Windows?":
        "Penpot works on Windows in a web browser. Designing in Sketch needs a Mac, and Sketch says the app is not supported in virtual machines. People on Windows can still view, inspect and comment on Sketch documents in a browser. For teams with both systems, Penpot is the practical choice.",
      "Which tool has better real-time collaboration?":
        "Penpot, if you count who can join: people work together in the browser, on any system, and the free plan covers up to eight team members. Sketch includes real-time collaboration in every subscription, from $12 per editor a month billed yearly, and each person editing needs the Mac app. Sketch's Mac-only license doesn't include it.",
      "How do the plugin ecosystems compare?":
        "Sketch has more. It describes its directory as hundreds of plugins and integrations, and adds that it does not check each one. Penpot listed 143 plugins at the end of December 2026. If your work depends on one certain plugin, look for it in both directories before you choose.",
      "What about performance on complex design files?":
        "Neither maker publishes speed figures, so test with a file of your own. Sketch is a native Mac app. Penpot runs in the browser and has a newer way of drawing the canvas, called WebGL rendering, which it describes as faster for complex files. It is on for new accounts since version 2.20 in December 2026, and older accounts can turn it on in their settings.",
      "Is Penpot or Sketch better for data privacy?":
        "Penpot, if you need full control, because you can run it on your own server for free. On Penpot's free cloud plan, data is hosted in Europe. Sketch has no version for your own server, but you can save files on your Mac instead of in its cloud, and the Mac-only license works only with local files. Sketch's cloud is hosted on Amazon's servers in the United States, and its Private Cloud plan offers a choice of locations in the US or EU.",
    },

    sources: [
      {
        claim:
          "Penpot: Professional free for up to 8 team members with 10 GB; Unlimited $7 per editor a month, capped at $175 a month",
        url: PENPOT_PRICING,
      },
      { claim: "Penpot: Mozilla Public License 2.0, components, variants and design tokens", url: PENPOT_GITHUB },
      { claim: "Penpot: 143 plugins listed (December 30, 2026)", url: PENPOT_PLUGINS },
      { claim: "Penpot: free real-time collaboration in the browser", url: PENPOT_TOOL },
      { claim: "Penpot: shared libraries within a team", url: PENPOT_LIBRARIES },
      { claim: "Penpot: cloud or your own server", url: PENPOT_SELFHOST },
      { claim: "Penpot: running it on your own server is free", url: "https://penpot.app/blog/sketch-alternatives/" },
      { claim: "Penpot: WebGL rendering, a faster canvas for complex files, on for new accounts since 2.20", url: PENPOT_WEBGL },
      { claim: "Penpot: the free cloud plan is hosted in Europe", url: PENPOT_SECURITY },
      {
        claim:
          "Sketch: Standard $12 per editor a month billed yearly; Mac-only license $120 per seat with a year of updates; 30-day trial; free viewers; hosting on AWS in the US; Private Cloud in the US or EU",
        url: SKETCH_PRICING,
      },
      { claim: "Sketch: designing needs a Mac; the web app works on any major system", url: SKETCH_WHAT_IS },
      { claim: "Sketch: macOS only, and not supported in virtual machines", url: SKETCH_SETUP },
      { claim: "Sketch: real-time collaboration in the Mac app with a subscription", url: SKETCH_COLLAB },
      { claim: "Sketch: Libraries and their updates", url: SKETCH_LIBRARIES },
      { claim: "Sketch: native Mac app, online or offline", url: SKETCH_FEATURES },
      { claim: "Sketch: saving files on your Mac", url: SKETCH_SAVING },
      { claim: "Sketch: hundreds of plugins and integrations", url: SKETCH_EXTENSIONS },
    ],
    retiredClaims: [
      "$120/year",
      "Parallels",
      "Boot Camp",
      "2,500",
      "~50",
      "50x",
      "500ms",
      "2-4",
      "4,000ms",
      "MIT license",
      "cloud-only",
      "Teams plan",
      "job market",
    ],
  },
};
