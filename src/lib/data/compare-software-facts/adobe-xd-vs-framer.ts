// Adobe XD vs Framer (/compare/adobe-xd-vs-framer), checked Dec 31, 2026.
//
// The page called Framer a code-first prototyping tool that exports React components and
// needs JavaScript. Framer is a website builder with hosting: you design on a canvas, and
// it says it offers no HTML export for self-hosting. The page also didn't say that Adobe XD
// is in maintenance mode and no longer sold on its own ("$9.99 single app"). Its "72% of
// design teams" and "78%" had no source, and Framer's price was wrong.
//
// Adobe promises to announce the end of support "with a significant notice period", so
// look at its XD questions page again at each recheck.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const XD_STATUS = "https://helpx.adobe.com/au/xd/desktop/introduction/faq.html";
const XD_NOT_SOLD =
  "https://community.adobe.com/t5/adobe-xd-discussions/what-is-future-of-xd-no-way-to-download-anymore/m-p/14912248";
const CC_INCLUDED =
  "https://www.adobe.com/hk_en/creativecloud/whats-included/plans/cci-all-apps-whats-included.html";
const CC_PRICES = "https://helpx.adobe.com/creative-cloud/policy-pricing/plan-details-worldwide.html";
const XD_COEDIT = "https://helpx.adobe.com/se/xd/help/collaborate-coedit-designs.html";
const XD_OVERVIEW = "https://helpx.adobe.com/xd/help/adobe-xd-overview.html";
const XD_WORKSPACE = "https://helpx.adobe.com/xd/desktop/introduction/workspace-basics.html";
const XD_SYSTEMS = "https://helpx.adobe.com/xd/system-requirements.html";
const FRAMER_PRICING = "https://www.framer.com/pricing";
const FRAMER_PLANS = "https://www.framer.com/help/articles/best-use-cases-for-each-framer-plan/";
const FRAMER_HOSTING = "https://www.framer.com/hosting/";
const FRAMER_REQUIREMENTS = "https://www.framer.com/help/articles/requirements/";
const FRAMER_EXPORT = "https://www.framer.com/help/articles/can-i-export-my-website-to-html-and-self-host-it/";
const FRAMER_ANIMATION = "https://www.framer.com/help/articles/how-animations-and-effects-work-in-framer/";
const FRAMER_FIRST_SITE = "https://www.framer.com/academy/lessons/build-your-first-site";
const G2 = "https://www.g2.com/compare/adobe-xd-vs-framer";

const XD_PRICE =
  "Not sold on its own; comes with Creative Cloud Pro, $69.99 a month on a yearly contract or $104.99 month to month";
const FRAMER_PRICE = "Free for non-commercial use; Basic $10 and Pro $30 a month, billed yearly";
const XD_RESULT = "Prototypes and design specs that developers build from";
const FRAMER_RESULT = "A finished website, hosted by Framer";
const XD_ANIMATION = "Auto-animate, drag gestures, voice and timed transitions between screens";
const FRAMER_ANIMATION_TEXT = "Effects for appearing, tapping, dragging and hovering, on the live site";
const XD_COMPONENTS = "Components with states, shared through Creative Cloud Libraries";

export const ADOBE_XD_VS_FRAMER: Record<string, CompareContentOverride> = {
  "adobe-xd-vs-framer": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Adobe XD vs Framer 2026: XD Gets No New Features",
    metaDescription:
      "Adobe XD is in maintenance mode and no longer sold on its own. Framer builds live websites. Compare prices, results and animation before you move.",
    shortAnswer:
      "Adobe XD is in maintenance mode: Adobe adds no new features, only fixes bugs and security problems, and no longer sells XD on its own. It still comes with Creative Cloud Pro. Framer is still being developed, but it does another job: it builds and hosts finished websites, while XD makes prototypes of apps and sites. Framer has a free plan, and Basic costs $10 a month billed yearly.",
    verdict:
      "Choose Framer if you want a finished website that you design on a canvas, without code. Keep Adobe XD only if you already have it with Creative Cloud Pro and need to open or finish existing work, since it gets no new features and Adobe will end its support at a date it hasn't set yet. If you used XD to design app screens and prototypes, Framer isn't the closest replacement: look at Figma, Sketch or Penpot, which do the same job as XD.",
    quickAnswerTldr:
      "Adobe XD is in maintenance mode: it gets fixes but no new features, and is no longer sold on its own. Framer is still being developed and suits people who want a finished website, not a prototype.",
    quickAnswerKeyFact:
      "Adobe's own page about XD, updated in September 2026, says it \"continues to be in maintenance mode\". Framer Basic costs $10 a month billed yearly, with hosting included.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They do different jobs: Framer builds live websites, and Adobe XD makes prototypes but gets no new features.",

    // Team size and versioning claims had no source on either side.
    dropKeyDifferences: ["Collaboration Features"],
    keyDifferences: {
      "Primary Use Case": {
        label: "Status Today",
        entityAValue: "In maintenance mode: fixes only, no new features",
        entityBValue: "Still being developed",
        winner: "b",
      },
      "Learning Curve for Non-Developers": {
        label: "Do You Need Code?",
        entityAValue: "No",
        entityBValue: "No; you can add your own React components",
        winner: "tie",
      },
      "Animation Capabilities": { entityAValue: XD_ANIMATION, entityBValue: FRAMER_ANIMATION_TEXT, winner: "tie" },
      "Design System Management": {
        label: "Where You Work",
        entityAValue: "An app for Windows and Mac",
        entityBValue: "A web browser, or an app for Windows and Mac",
        winner: "b",
      },
      "Pricing Model (Base Plan)": { label: "Price", entityAValue: XD_PRICE, entityBValue: FRAMER_PRICE, winner: "b" },
      "Design-to-Development Handoff": {
        label: "What You End Up With",
        entityAValue: XD_RESULT,
        entityBValue: FRAMER_RESULT,
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["base-monthly-cost", "code-export", "minimum-design-experience-required"],
    attributeUnits: { "base-monthly-cost": null, "code-export": null, "minimum-design-experience-required": null },
    attributes: {
      "base-monthly-cost": {
        "Adobe XD": { valueText: XD_PRICE, valueNumber: null, winner: false },
        Framer: { valueText: FRAMER_PRICE, valueNumber: null, winner: true },
      },
      "code-export": {
        "Adobe XD": { valueText: "No website export; design specs show developers what to build", valueNumber: null, winner: false },
        Framer: { valueText: "No HTML export for self-hosting; CMS content can be exported with plugins", valueNumber: null, winner: false },
      },
      "minimum-design-experience-required": {
        "Adobe XD": { valueText: "Artboards, components and links between screens; no code", valueNumber: null, winner: false },
        Framer: { valueText: "Frames, stacks and breakpoints; no code, and an AI agent can make a first version", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Adobe XD": {
        shortDesc: "Adobe's app for designing app and website screens. It is in maintenance mode and no longer sold on its own.",
        bestFor: "People who have it with Creative Cloud Pro and need to open or finish existing XD work",
      },
      Framer: {
        shortDesc: "Website builder with an open canvas, detailed animation and hosting, for designing a site without code.",
        bestFor: "Designers who want to publish a company site, portfolio or landing page themselves",
      },
    },
    prosCons: {
      "Adobe XD": {
        "Intuitive visual interface designed for designers with no coding experience":
          "Separate tabs to design screens, link them into a prototype and share a link",
        "Seamless integration with other Creative Cloud apps (Photoshop, Illustrator, After Effects)":
          "Takes designs copied from Photoshop, Illustrator, Sketch and After Effects",
        "Robust component and symbol systems for design consistency": XD_COMPONENTS,
        "Extensive plugin ecosystem and third-party integrations":
          "Several people can edit a cloud document at once",
        "Built-in repeat grid feature for efficient layout design":
          "Repeat Grid copies an element, such as a row in a list, as many times as you need",
        "Limited animation capabilities compared to code-first tools; timeline-based animations feel dated":
          "In maintenance mode: no new features, and support will end at a date Adobe hasn't set yet",
        "Expensive when purchased standalone or via full Creative Cloud subscription ($54.99/month)":
          "No longer sold on its own: you need Creative Cloud Pro, at $69.99 a month on a yearly contract",
      },
      Framer: {
        "Powerful motion and animation engine with physics-based interactions out of the box":
          "Animation effects without code, and they run on the finished site",
        "Export fully functional React components ready for production use":
          "Hosts the site for you, with a secure connection on every plan",
        "Generous free plan with unlimited projects and collaborators":
          "Free plan to try it, meant for non-commercial sites",
        "Built-in component versioning and design system management with live code sync":
          "An AI agent can build a first version from your description",
        "Direct integration with development workflows; reduces design-to-code gap significantly":
          "Developers can add their own React components",
        "Steep learning curve for non-technical designers; JavaScript/React proficiency needed for advanced features":
          "Made for websites, so it doesn't replace XD for app screens",
        "Smaller ecosystem and fewer third-party integrations compared to Adobe's established marketplace":
          "No HTML export for hosting the site yourself; CMS content can be exported with plugins",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Adobe XD discontinued?",
        answer:
          "Not yet, but Adobe has stopped developing it. Adobe says XD is in maintenance mode: it gets fixes for bugs, security and privacy, and no new features. Adobe will choose a date for the end of support and announce it well in advance. XD is no longer sold on its own; an Adobe employee confirmed that in January 2024.",
      },
      {
        question: "Is Framer a replacement for Adobe XD?",
        answer:
          "Only if you used XD to design websites. Framer turns the design into a live site and hosts it, so nobody has to build it again. For app screens and prototypes, tools such as Figma, Sketch and Penpot are closer to XD.",
      },
    ],
    faqAnswers: {
      "Can I export production-ready code from Adobe XD and Framer?":
        "Not in the way people often hope. Adobe XD shares design specs that show developers what to build. Framer publishes the finished site itself, and says that it offers no HTML export for hosting the site elsewhere. You can add your own React components to a Framer site.",
      "Which tool is better for design teams without development experience?":
        "Both work without code. Framer is the better start today, because it is still being developed and gives you a finished website. Adobe XD gets no new features and is no longer sold on its own. Reviewers on G2 rate XD slightly higher for ease of use, and Framer slightly higher for setup and higher for administration.",
      "What are the animation differences between Adobe XD and Framer?":
        "Adobe XD animates a prototype: auto-animate, drag gestures, voice and timed transitions show how screens should behave. In Framer the effects are part of the live website, such as elements that appear, or react when you tap, drag or hover over them.",
      "Can both tools handle design system management?":
        "Adobe XD has components with states and can share them through Creative Cloud Libraries, but it gets no new features. Framer has components for use inside a website, including ones a developer writes in React. For a design system that covers apps as well as websites, a design tool such as Figma fits better.",
      "Which platform is more cost-effective?":
        "Framer costs less if you only need one of the two. It is free for non-commercial sites, and Basic is $10 a month billed yearly, with hosting included. Adobe XD comes only with Creative Cloud Pro, at $69.99 a month on a yearly contract or $104.99 month to month. If you already pay for that plan, XD costs nothing extra.",
    },

    sources: [
      { claim: "Adobe XD: in maintenance mode, only bug, security and privacy fixes, end of support to be announced", url: XD_STATUS },
      { claim: "Adobe XD: no longer sold as a single app (Adobe employee, January 3, 2024)", url: XD_NOT_SOLD },
      { claim: "Creative Cloud Pro: Adobe XD is on the list of apps", url: CC_INCLUDED },
      { claim: "Creative Cloud Pro: $69.99 a month on a yearly contract, $104.99 month to month", url: CC_PRICES },
      { claim: "Adobe XD: several people editing a cloud document", url: XD_COEDIT },
      { claim: "Adobe XD: Repeat Grid, auto-animate, designs copied from other apps, and design specs", url: XD_OVERVIEW },
      { claim: "Adobe XD: the Design, Prototype and Share tabs", url: XD_WORKSPACE },
      { claim: "Adobe XD: app for Windows and macOS", url: XD_SYSTEMS },
      { claim: "Framer: Free, Basic $10 and Pro $30 a month billed yearly; the free plan is for non-commercial use", url: FRAMER_PRICING },
      { claim: "Framer: what each plan is for", url: FRAMER_PLANS },
      { claim: "Framer: hosting and a secure connection on every plan", url: FRAMER_HOSTING },
      { claim: "Framer: works in a browser, or in the Mac and Windows app", url: FRAMER_REQUIREMENTS },
      { claim: "Framer: no HTML export for self-hosting", url: FRAMER_EXPORT },
      { claim: "Framer: animation effects", url: FRAMER_ANIMATION },
      { claim: "Framer: the AI agent can build a first version", url: FRAMER_FIRST_SITE },
      { claim: "G2 reviewers: Adobe XD slightly higher for ease of use, Framer higher for setup and administration", url: G2 },
    ],
    retiredClaims: [
      "$9.99",
      "$54.99",
      "$12/month",
      "72%",
      "78%",
      "code-first",
      "JavaScript",
      "production-ready components",
      "unlimited projects",
      "unlimited collaborators",
    ],
  },
};
