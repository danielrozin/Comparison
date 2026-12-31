// Adobe Express vs Sketch (/compare/adobe-express-vs-sketch), checked Dec 31, 2026.
// Stored order: Adobe Express first, Sketch second.
//
// The page said Sketch runs on Windows through Parallels (Sketch does not
// support virtual machines), priced Sketch teams at $25 (Professional is $24),
// gave Adobe Express Free 2 GB and "no limits" (it is 5 GB with limits), and
// said only Premium can work together. Template, plugin and interaction counts
// had no source, or Adobe's own pages disagree on them.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const EXPRESS_PRICING = "https://www.adobe.com/express/pricing";
const EXPRESS_FREE = "https://helpx.adobe.com/express/web/adobe-express-subscription/free.html";
const EXPRESS_INVITE = "https://helpx.adobe.com/express/web/invite-collaborate/invite-collaborator.html";
const EXPRESS_ANIMATE = "https://helpx.adobe.com/express/web/audio-and-animation/animate-design.html";
const EXPRESS_RELEASES = "https://helpx.adobe.com/express/web/whats-new/release-notes.html";
const EXPRESS_BRANDS =
  "https://helpx.adobe.com/express/web/brands-libraries-projects/create-manage-brands/create-brand.html";
const EXPRESS_ADDONS = "https://helpx.adobe.com/express/web/add-ons-and-integrations/add-ons-overview.html";
const EXPRESS_DEVICES = "https://helpx.adobe.com/express/web/get-started/device-eligibility.html";
const EXPRESS_HOME = "https://www.adobe.com/express/";
const SKETCH_PRICING = "https://www.sketch.com/pricing/";
const SKETCH_WHAT_IS = "https://www.sketch.com/docs/getting-started/what-is-sketch/";
const SKETCH_SETUP = "https://www.sketch.com/docs/getting-started/setting-up-sketch/";
const SKETCH_COLLAB = "https://www.sketch.com/docs/sharing-and-collaborating/real-time-collaboration/";
const SKETCH_PROTOTYPING = "https://www.sketch.com/docs/prototyping/";
const SKETCH_ANIMATING = "https://www.sketch.com/docs/prototyping/animating/";
const SKETCH_LIBRARIES = "https://www.sketch.com/docs/designing/libraries/";
const SKETCH_FEATURES = "https://www.sketch.com/features/#apps";
const SKETCH_EXTENSIONS = "https://sketch.com/extensions";

const EXPRESS_COLLAB = "Invite people to edit or comment in real time; on a Free plan they can use free features";
const SKETCH_COLLAB_VALUE = "In the Mac app, with a subscription; not with the Mac-only license";
const EXPRESS_PROTOTYPE = "Animations and clickable links, for graphics and presentations";
const SKETCH_PROTOTYPE = "Links, hotspots, overlays, scroll areas and Smart Animate";
const EXPRESS_BRAND = "Brand kits with logos, colors, fonts and graphics, from Premium";
const SKETCH_LIBRARY = "Libraries of components and styles, with updates you review and accept";

export const ADOBE_EXPRESS_VS_SKETCH: Record<string, CompareContentOverride> = {
  "adobe-express-vs-sketch": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Adobe Express and Sketch: plan prices, free plan limits, templates, prototypes and Windows support, and which one fits your work.",
    shortAnswer:
      "Adobe Express is a design tool for social posts, flyers and videos that starts from a template and runs in a browser or on a phone. Sketch is a Mac app for designing app and website screens, with prototypes and shared component libraries. Adobe Express has a free plan, and Premium is $9.99 a month billed monthly. Sketch starts at $12 per editor a month billed yearly, after a 30-day trial.",
    verdict:
      "Choose Adobe Express if you make social media and marketing material, want to start from a template, or need a free plan. Choose Sketch if you design apps or websites on a Mac and need prototypes, reusable components and libraries shared with a team. The two do different jobs, so price should come second.",
    quickAnswerTldr:
      "Adobe Express suits social media and marketing graphics, with templates and a free plan. Sketch suits designers who work on app and website screens on a Mac and need prototypes and design systems.",
    quickAnswerKeyFact:
      "Adobe Express has a free plan with 5 GB of storage and works in a browser. Sketch needs a Mac and costs $12 per editor a month billed yearly after a 30-day trial.",
    quickAnswerWinnerReason:
      "Adobe Express starts from templates and works in a web browser. Sketch has prototypes with overlays and Smart Animate, and libraries of components for interface design.",

    keyDifferences: {
      "Pricing Model": {
        entityAValue: "Free plan; Premium $9.99 a month, billed monthly",
        entityBValue:
          "Standard: $12 per editor a month billed yearly. Mac-only license: $120 per seat, paid once, with a year of updates",
        winner: "a",
      },
      Platform: {
        entityAValue: "Web browser, plus iPhone and Android apps",
        entityBValue: "Mac app to design; any browser to view and comment",
        winner: "a",
      },
      "Learning Curve": {
        entityAValue: "You start from a template and change it",
        entityBValue: "You learn frames, components and layers first",
        winner: "a",
      },
      "Prototyping Capabilities": { entityAValue: EXPRESS_PROTOTYPE, entityBValue: SKETCH_PROTOTYPE, winner: "b" },
      "Design System Support": { entityAValue: EXPRESS_BRAND, entityBValue: SKETCH_LIBRARY, winner: "b" },
      "Collaboration Features": { entityAValue: EXPRESS_COLLAB, entityBValue: SKETCH_COLLAB_VALUE, winner: "tie" },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "monthly-subscription-cost-individual-",
      "team-collaboration-cost-10-users-annual-",
      "real-time-multiplayer-editing",
      "prototyping-interaction-types",
      "template-library",
      "supported-platforms",
      "shared-design-system-libraries",
      "plugin-ecosystem",
    ],
    attributeUnits: {
      "prototyping-interaction-types": null,
      "template-library": null,
      "plugin-ecosystem": null,
    },
    attributes: {
      "monthly-subscription-cost-individual-": {
        "Adobe Express": { valueText: "Free, or Premium at $9.99 a month billed monthly", valueNumber: 0, winner: true },
        Sketch: { valueText: "Standard: $12 per editor a month billed yearly", valueNumber: 12, winner: false },
      },
      "team-collaboration-cost-10-users-annual-": {
        "Adobe Express": {
          valueText: "$799.90 on Teams (10 licenses at $79.99 a year), not counting the first-year discount",
          valueNumber: 799.9,
          winner: true,
        },
        Sketch: {
          valueText: "$1,440 on Standard (10 editors at $12 a month, billed yearly)",
          valueNumber: 1440,
          winner: false,
        },
      },
      "real-time-multiplayer-editing": {
        "Adobe Express": { valueText: EXPRESS_COLLAB, winner: false },
        Sketch: { valueText: SKETCH_COLLAB_VALUE, winner: false },
      },
      "prototyping-interaction-types": {
        "Adobe Express": { valueText: EXPRESS_PROTOTYPE, valueNumber: null, winner: false },
        Sketch: { valueText: SKETCH_PROTOTYPE, valueNumber: null, winner: true },
      },
      "template-library": {
        "Adobe Express": {
          valueText: "Ready-made templates on every plan, with more from Premium",
          valueNumber: null,
          winner: true,
        },
        Sketch: { valueText: "You can turn your own frames into templates", winner: false },
      },
      "supported-platforms": {
        "Adobe Express": { valueText: "Web browser, iPhone and Android", winner: true },
        Sketch: { valueText: "Mac to design; any browser, iPhone or iPad to view", winner: false },
      },
      "shared-design-system-libraries": {
        "Adobe Express": { valueText: EXPRESS_BRAND, winner: false },
        Sketch: { valueText: SKETCH_LIBRARY, winner: true },
      },
      "plugin-ecosystem": {
        "Adobe Express": { valueText: "Add-ons that connect other tools", winner: false },
        Sketch: { valueText: "Hundreds of plugins and integrations in its directory", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Adobe Express": {
        shortDesc: "Design tool with a free plan for social media graphics, videos and marketing content",
      },
      Sketch: {
        shortDesc: "Mac app for interface design, prototypes and design systems, with a web app for viewing and comments",
        bestFor: "Designers and teams on a Mac who make app and website screens, prototypes and design systems",
      },
    },
    prosCons: {
      "Adobe Express": {
        "Free tier with no watermarks or time limits":
          "Free plan with 5 GB of storage and 10 days of version history, and no credit card needed",
        "Accessible from any device via web browser": "Works in a web browser, so you don't need a Mac",
        "50,000+ templates for rapid design creation": "Ready-made templates on every plan",
        "Integrated with Adobe Creative Cloud suite": "Works with Adobe Creative Cloud",
        "Mobile-first interface suitable for beginners": "Apps for iPhone and Android",
        "Limited advanced prototyping and animation capabilities":
          "Made for graphics, video and documents, not for prototypes of app screens",
        "Weak design system and component library management":
          "Brand kits hold logos, colors, fonts and graphics, not interface components",
        "Minimal asset organization for complex projects": "Brand kits and one-click resize need Premium",
      },
      Sketch: {
        "Advanced prototyping with interactive flows and smart components":
          "Prototypes with links, hotspots, overlays, scroll areas and Smart Animate",
        "Industry-standard design system features with shared libraries":
          "Libraries of components and styles that you can share with teams",
        "Real-time multiplayer collaboration on all plans": "Real-time collaboration on every subscription plan",
        "Superior performance with large, complex design files": "Native Mac app that works online or offline",
        "Extensive plugin ecosystem (1000+ integrations)": "Hundreds of plugins and integrations in its directory",
        "macOS-only native support; limited Windows compatibility":
          "Designing needs a Mac; there is no Windows or Linux app",
        "Steeper learning curve requiring design system knowledge":
          "More to learn at the start: frames, components and the Inspector",
        "No free tier; requires paid subscription for all features":
          "No free plan for designing after the 30-day trial, except for education",
      },
    },

    faqAnswers: {
      "Can I use Sketch on Windows?":
        "No, not to design. Sketch runs on macOS only, and Sketch says it is not supported in virtual machines. People on Windows can view, inspect and comment on Sketch documents in a web browser. Adobe Express works on Windows in a browser.",
      "Is Adobe Express truly free, or are there limitations?":
        "Adobe Express has a free plan that needs no credit card, and it has limits. It includes templates, standard photo, video and document tools, 5 GB of storage and 10 days of version history. Premium costs $9.99 a month, billed monthly, and adds premium templates, brand kits, one-click resize and 30 days of version history.",
      "Which tool is better for UI/UX design teams?":
        "Sketch is better for teams that design app and website screens. It has prototypes with overlays and Smart Animate, libraries of components, and real-time collaboration on every subscription plan. Adobe Express is made for marketing and social content.",
      "Can I collaborate with team members in real-time on both tools?":
        "Yes. In Adobe Express you invite people to edit or comment, and someone on a Free plan can use free features and add comments, but not premium features. In Sketch, real-time collaboration comes with every subscription, from $12 per editor a month billed yearly, and each person editing needs the Mac app. Sketch's Mac-only license doesn't include it.",
      "What's the best tool for creating social media graphics?":
        "Adobe Express. It starts from ready-made templates, has a free plan, works on a phone and can schedule posts to one account per social network for free. Sketch is made for designing app and website screens.",
    },

    sources: [
      {
        claim:
          "Adobe Express: Free; Premium $9.99 a month billed monthly, with brand kits, resize and 30 days of version history; free plan with no credit card",
        url: EXPRESS_PRICING,
      },
      {
        claim: "Adobe Express: Teams $79.99 per license a year, paid yearly, after a first-year discount",
        url: "https://www.adobe.com/express/business/teams",
      },
      {
        claim: "Adobe Express: free plan with 5 GB of storage, 10 days of version history and one scheduling account per social network",
        url: EXPRESS_FREE,
      },
      { claim: "Adobe Express: inviting people to edit or comment, and what a Free plan can do", url: EXPRESS_INVITE },
      { claim: "Adobe Express: animations", url: EXPRESS_ANIMATE },
      { claim: "Adobe Express: clickable links", url: EXPRESS_RELEASES },
      { claim: "Adobe Express: what a brand holds", url: EXPRESS_BRANDS },
      { claim: "Adobe Express: add-ons", url: EXPRESS_ADDONS },
      {
        claim: "Adobe Express: works in a browser on Windows, macOS and ChromeOS",
        url: "https://helpx.adobe.com/express/web/get-started/web-technical-requirements.html",
      },
      { claim: "Adobe Express: iPhone and Android apps", url: EXPRESS_DEVICES },
      { claim: "Adobe Express: brand kits from Premium, and work with Creative Cloud", url: EXPRESS_HOME },
      {
        claim:
          "Sketch: Standard $12 per editor a month billed yearly; Mac-only license $120 per seat with a year of updates; 30-day trial; free for education",
        url: SKETCH_PRICING,
      },
      { claim: "Sketch: designing needs a Mac; the web app works on any major system", url: SKETCH_WHAT_IS },
      { claim: "Sketch: macOS only, and not supported in virtual machines", url: SKETCH_SETUP },
      { claim: "Sketch: real-time collaboration in the Mac app with a subscription", url: SKETCH_COLLAB },
      { claim: "Sketch: links, hotspots, overlays and scroll areas in prototypes", url: SKETCH_PROTOTYPING },
      { claim: "Sketch: Smart Animate", url: SKETCH_ANIMATING },
      { claim: "Sketch: Libraries and their updates", url: SKETCH_LIBRARIES },
      { claim: "Sketch: native Mac app, online or offline, and frame templates", url: SKETCH_FEATURES },
      { claim: "Sketch: hundreds of plugins and integrations", url: SKETCH_EXTENSIONS },
    ],
    retiredClaims: [
      "Parallels",
      "$25",
      "$1,200",
      "$3,000",
      "60% less",
      "50,000+",
      "2GB",
      "no watermarks",
      "with no limits",
      "unlimited storage",
      "1000+",
      "15+ interaction",
      "~8 basic",
      "Premium tier only",
      "Adobe XD",
    ],
  },
};
