// Figma vs InVision (/compare/figma-vs-invision), checked Dec 31, 2026.
//
// The page treated InVision as a product on sale for $25 a month with 3 million users.
// InVision closed its design services at the end of 2024 (its own notice of January 4,
// 2024). It also said Figma has no keyframes: Figma Motion added a timeline with
// keyframes in June 2026. User counts, plugin counts and InVision's prices had no source.
//
// The page's <title> comes from a list in src/pages/compare/[slug].tsx ("InVision vs
// Figma 2026: Prototyping & Price"), which wins over metaTitle here.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const INVISION_NOTICE = "https://invisionapp.com/inside-design/invision-design-collaboration-services-shutdown";
const INVISION_SUPPORT = "https://support.invisionapp.com/";
const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_COMPARE = "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features";
const FIGMA_FILE_LIMIT =
  "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_DEV_MODE = "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma";
const FIGMA_CODE = "https://help.figma.com/hc/en-us/articles/15023202277399-Use-code-snippets-in-Dev-Mode";
const FIGMA_MOTION = "https://www.figma.com/blog/introducing-figma-motion/";
const FIGMA_IMPORT = "https://help.figma.com/hc/en-us/articles/360041003114";
const FIGMA_OFFLINE = "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma";

const FIGMA_PRICE = "Free Starter plan. Professional: $16 per Full seat a month billed yearly, or $20 billed monthly";
const FIGMA_SYSTEMS = "Components and variables, with team libraries from Professional";
const FIGMA_HANDOFF = "Dev Mode on paid plans, with code for the web, iOS and Android";
const FIGMA_ANIMATION = "Linked prototypes, plus Figma Motion: a timeline with keyframes, in open beta";

export const FIGMA_VS_INVISION: Record<string, CompareContentOverride> = {
  "figma-vs-invision": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Figma vs InVision: InVision Closed, What to Use Now",
    metaDescription:
      "InVision closed at the end of 2024 and can't be used any more. What happened to its files and Freehand, and what Figma offers in its place.",
    shortAnswer:
      "InVision is closed. Its prototypes, design system manager and other design services ended on December 31, 2024, and you can no longer sign up or open files there. Figma is still sold and covers the same work: design, prototypes, shared components and handoff to developers. It has a free Starter plan, and Professional costs $16 per Full seat a month billed yearly, or $20 billed monthly.",
    verdict:
      "Choose Figma: InVision closed on December 31, 2024, so it is the only one of the two you can use. If you are replacing InVision, start on Figma's free Starter plan. Bring in the screens you saved as PNG or JPG files, or the original Sketch files if you have them, and link them into a prototype again. If you miss Freehand, InVision's whiteboard, it went to Miro, and Figma has a whiteboard of its own called FigJam.",
    quickAnswerTldr:
      "InVision closed on December 31, 2024, so Figma is the only one of the two you can still use. Figma has a free plan and covers design, prototypes, shared components and handoff to developers.",
    quickAnswerKeyFact:
      "InVision announced on January 4, 2024 that it would end its design services, including prototypes and its design system manager, at the end of that year.",
    // The answer names Figma in words; a stored winner would draw a made-up score out of 10.
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "InVision closed at the end of 2024, while Figma is still sold and has a free plan.",

    // Neither maker gives a user number, and InVision has no users left.
    dropKeyDifferences: ["Market Share (2025)"],
    keyDifferences: {
      "Primary Use Case Focus": {
        label: "Can You Still Use It?",
        entityAValue: "Yes, with a free Starter plan",
        entityBValue: "No, closed on December 31, 2024",
        winner: "a",
      },
      "Real-Time Multiplayer Editing": {
        label: "Working Together",
        entityAValue: "Up to 200 people can edit one file at the same time",
        entityBValue: "Closed, together with the documents people shared there",
        winner: "a",
      },
      "Animation & Interaction Capabilities": {
        label: "Prototypes and Animation",
        entityAValue: FIGMA_ANIMATION,
        entityBValue: "Prototypes ended with the service",
        winner: "a",
      },
      "Pricing Model Entry Point (USD/month)": {
        label: "Price",
        entityAValue: FIGMA_PRICE,
        entityBValue: "Nothing is sold any more",
        winner: "a",
      },
      "Design System Management": {
        entityAValue: FIGMA_SYSTEMS,
        entityBValue: "Its Design System Manager (DSM) closed too",
        winner: "a",
      },
      "Developer Handoff Experience": {
        entityAValue: FIGMA_HANDOFF,
        entityBValue: "Closed",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "professional-plan-starting-price-usd-",
      "free-tier-project-limit",
      "animation-keyframing-support",
      "design-system-component-variants",
    ],
    attributeUnits: {
      "professional-plan-starting-price-usd-": null,
      "free-tier-project-limit": null,
      "animation-keyframing-support": null,
      "design-system-component-variants": null,
    },
    attributes: {
      "professional-plan-starting-price-usd-": {
        Figma: { valueText: "$16 per Full seat a month billed yearly, or $20 billed monthly", valueNumber: null, winner: true },
        InVision: { valueText: "No longer sold", valueNumber: null, winner: false },
      },
      "free-tier-project-limit": {
        Figma: { valueText: "Three Design and Sites files in total, plus unlimited drafts", valueNumber: null, winner: true },
        InVision: { valueText: "None, closed on December 31, 2024", valueNumber: null, winner: false },
      },
      "animation-keyframing-support": {
        Figma: { valueText: "Yes, in Figma Motion (open beta since June 2026)", valueNumber: null, winner: true },
        InVision: { valueText: "No longer available", valueNumber: null, winner: false },
      },
      "design-system-component-variants": {
        Figma: { valueText: FIGMA_SYSTEMS, valueNumber: null, winner: true },
        InVision: { valueText: "No longer available", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Figma: {
        shortDesc: "Design tool that runs in a web browser, where several people can edit and prototype in the same file.",
        bestFor: "Design teams, including those who used InVision for prototypes, shared components and handoff",
      },
      InVision: {
        shortDesc: "Former service for prototypes, design systems and design feedback. It closed on December 31, 2024.",
        bestFor: "No new users, since the service is closed; people who used it need another tool",
      },
    },
    prosCons: {
      Figma: {
        "Native real-time multiplayer editing with live cursors and presence indicators":
          "Up to 200 people can edit the same file at once",
        "Comprehensive design system tools including components with variants and design tokens":
          "Components and variables, with team libraries on paid plans",
        "Native developer handoff with code inspection, measurements, and API access":
          "Dev Mode shows developers code for the web, iOS and Android, on paid plans",
        "Lower entry price at $12/month and strong free tier with 3 projects":
          "Free Starter plan with three Design and Sites files in total, plus unlimited drafts",
        "Active plugins ecosystem (2,000+ community and official plugins as of 2025)":
          "Takes PNG, JPG and Sketch files, which helps when you move old screens over",
        "Prototyping interactions are basic; lacks advanced animation keyframing":
          "Variables and conditional logic in prototypes need a paid plan",
        "Performance can degrade with very large files (100+ artboards on older machines)":
          "Offline, you can only edit pages already loaded or one new file",
      },
      InVision: {
        "Advanced animation editor with keyframe support, easing curves, and motion libraries":
          "Customers had almost a year to leave: the end was announced in January 2024",
        "Detailed redline and spec tools for precise developer handoff":
          "Screens that people exported before the closing date can be used in other tools",
        "Strong prototyping interactions with scroll, drag, and multi-step triggers":
          "Its whiteboard, Freehand, was bought by Miro",
        "InVision Design System Manager (DSM) for centralized style and component management":
          "Customers who paid by the month could keep using it until the end of 2024",
        "No native real-time multiplayer editing; requires separate collaboration tools":
          "Closed on December 31, 2024: no new accounts and no plans on sale",
        "Higher entry price at $25/month with weaker free tier (1 project only)":
          "Documents left in an account could be opened only until that day",
        "Smaller user community and fewer third-party integrations compared to Figma":
          "Freehand documents didn't move to Miro by themselves",
      },
    },

    fanoutFaqs: [
      {
        question: "What happened to InVision?",
        answer:
          "InVision closed its design services on December 31, 2024. It announced the decision on January 4, 2024, and it covered prototypes, the Design System Manager (DSM) and its other design tools. Its whiteboard, Freehand, was bought by Miro.",
      },
      {
        question: "Can I still get my files from InVision?",
        answer:
          "Not from InVision itself. It said that documents would be available in your account until December 31, 2024, and that it couldn't extend access beyond that day. Look for exports that you or a teammate saved, or for the original design files, for example in Sketch.",
      },
      {
        question: "How do I move from InVision to Figma?",
        answer:
          "Figma's list of files it can import doesn't include InVision documents. Bring in your saved screens as PNG or JPG files, or the original Sketch files, then link the screens into a prototype again. You can start on Figma's free Starter plan, which has three Design and Sites files in total plus unlimited drafts.",
      },
    ],
    faqAnswers: {
      "Can teams use Figma and InVision together?":
        "No, not any more. InVision closed on December 31, 2024. Teams that designed in one tool and made prototypes in InVision can now do both in Figma, which has design, prototypes and comments in the same file.",
      "Which is better for design systems?":
        "Figma, because InVision's Design System Manager closed with the rest of the service at the end of 2024. Figma has components and variables, and team libraries start with Professional, at $16 per Full seat a month billed yearly or $20 billed monthly.",
      "Does InVision have better animation tools than Figma?":
        "InVision's tools can no longer be used. In June 2026 Figma added Figma Motion, a timeline on the design canvas where you set keyframes for position, scale, rotation and opacity. It is in open beta. Every plan can try it, with limited exports on the free Starter plan.",
      "What's Figma's biggest weakness compared to InVision?":
        "The comparison no longer matters for a choice, since InVision is closed. Figma's own limits are worth knowing, though: the free plan stops at three Design and Sites files in total besides drafts, team libraries and Dev Mode need a paid plan, and offline you can only edit pages already loaded or one new file.",
      "Is Figma replacing InVision in the market?":
        "InVision is gone, so its former customers have had to choose another tool. Figma does the same jobs, with design, prototypes, shared components and handoff in one place. For Freehand, InVision's whiteboard, Miro is the direct follow-up, because it bought the product.",
    },

    sources: [
      { claim: "InVision: design services, including prototypes and DSM, end at the end of 2024 (notice of January 4, 2024)", url: INVISION_NOTICE },
      { claim: "InVision: documents available until December 31, 2024, no extension, and Freehand bought by Miro", url: INVISION_SUPPORT },
      { claim: "Figma: Professional Full seat $16 a month", url: FIGMA_PROFESSIONAL },
      { claim: "Figma: the $16 is billed yearly, and $20 is billed monthly (Figma staff, September 2026)", url: FIGMA_BILLING },
      { claim: "Figma: free Starter plan with 3 Design and Sites files in total and unlimited drafts", url: FIGMA_STARTER },
      { claim: "Figma: team libraries, variables and conditional logic by plan", url: FIGMA_COMPARE },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_FILE_LIMIT },
      { claim: "Figma: Dev Mode on paid plans", url: FIGMA_DEV_MODE },
      { claim: "Figma: code for the web, iOS and Android in Dev Mode", url: FIGMA_CODE },
      { claim: "Figma: Motion, a timeline with keyframes, in open beta since June 24, 2026", url: FIGMA_MOTION },
      { claim: "Figma: file types it can import", url: FIGMA_IMPORT },
      { claim: "Figma: what works offline", url: FIGMA_OFFLINE },
    ],
    retiredClaims: [
      "$12/month",
      "$25/month",
      "12 million",
      "3 million",
      "4x",
      "2,000+",
      "~150 plugins",
      "3 projects",
      "InVision excels",
      "lacks advanced animation",
    ],
  },
};
