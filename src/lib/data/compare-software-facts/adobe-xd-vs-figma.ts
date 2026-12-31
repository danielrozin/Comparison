// Adobe XD vs Figma (/compare/adobe-xd-vs-figma), checked Dec 31, 2026.
//
// The page didn't say that Adobe XD is in maintenance mode (no new features, only fixes)
// and is no longer sold on its own. It gave a Creative Cloud price as the price of XD,
// said XD can't be edited by several people at once (it can), and stated shares of design
// teams with no source. Figma's price and free plan were out of date.
//
// Adobe promises to announce the end of support "with a significant notice period", so
// look at its XD questions page again at each recheck.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const XD_STATUS = "https://helpx.adobe.com/au/xd/desktop/introduction/faq.html";
const XD_HOME = "https://www.adobe.com/products/xd.html";
const XD_NOT_SOLD =
  "https://community.adobe.com/t5/adobe-xd-discussions/what-is-future-of-xd-no-way-to-download-anymore/m-p/14912248";
const CC_INCLUDED =
  "https://www.adobe.com/hk_en/creativecloud/whats-included/plans/cci-all-apps-whats-included.html";
const CC_PRICES = "https://helpx.adobe.com/creative-cloud/policy-pricing/plan-details-worldwide.html";
const XD_SYSTEMS = "https://helpx.adobe.com/xd/system-requirements.html";
const XD_COEDIT = "https://helpx.adobe.com/se/xd/help/collaborate-coedit-designs.html";
const XD_OVERVIEW = "https://helpx.adobe.com/xd/help/adobe-xd-overview.html";
const XD_WORKSPACE = "https://helpx.adobe.com/xd/desktop/introduction/workspace-basics.html";
const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_REQUIREMENTS =
  "https://help.figma.com/hc/en-us/articles/360039827194-What-are-the-system-requirements-for-Figma";
const FIGMA_FILE_LIMIT =
  "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_OFFLINE = "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma";
const FIGMA_COMPARE = "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features";
const FIGMA_CODE = "https://help.figma.com/hc/en-us/articles/15023202277399-Use-code-snippets-in-Dev-Mode";
const FIGMA_TO_EXPRESS =
  "https://helpx.adobe.com/id_id/express/web/add-ons-and-integrations/import-figma-designs-into-adobe-express.html";
const FIGMA_IMPORT = "https://help.figma.com/hc/en-us/articles/360041003114";
const G2 = "https://www.g2.com/compare/adobe-xd-vs-figma";

const XD_PRICE =
  "Not sold on its own; comes with Creative Cloud Pro, $69.99 a month on a yearly contract or $104.99 month to month";
const FIGMA_PRICE = "Free Starter plan. Professional: $16 per Full seat a month billed yearly, or $20 billed monthly";
const XD_TOGETHER = "Several people can edit a cloud document at once";
const FIGMA_TOGETHER = "In the browser and desktop apps, with up to 200 people editing one file";
const XD_OFFLINE = "Cloud documents saved for offline use, but not ones you share with other editors";
const FIGMA_OFFLINE_TEXT = "Pages already loaded and one new file; no team libraries";
const XD_COMPONENTS = "Components with states, shared through Creative Cloud Libraries";
const FIGMA_COMPONENTS = "Components and variables, with team libraries from Professional";

export const ADOBE_XD_VS_FIGMA: Record<string, CompareContentOverride> = {
  "adobe-xd-vs-figma": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Adobe XD vs Figma 2026: XD Gets No New Features",
    metaDescription:
      "Adobe XD is in maintenance mode and no longer sold on its own. How it compares with Figma on price, teamwork and offline use, and how to move.",
    shortAnswer:
      "Adobe XD is in maintenance mode: Adobe adds no new features, only fixes bugs and security problems, and no longer sells XD on its own. It still comes with Creative Cloud Pro. Figma is still being developed, has a free Starter plan and works in a web browser, and Professional costs $16 per Full seat a month billed yearly, or $20 billed monthly. For new work, Figma is the safer choice of the two.",
    verdict:
      "Choose Figma for any new project: Adobe XD gets no new features, can't be bought on its own, and will lose support at a date that Adobe hasn't set yet. Keep XD only if you already have it with Creative Cloud Pro and need to open or finish existing work. Adobe says it will give a long notice before support ends, so there is time to move. Plan that move now, because Adobe XD files are not on Figma's list of files it can import.",
    quickAnswerTldr:
      "Adobe XD is in maintenance mode: it gets fixes but no new features, and is no longer sold on its own. Figma is still being developed and has a free plan, so it is the better choice for new work.",
    quickAnswerKeyFact:
      "Adobe's own page about XD, updated in September 2026, says it \"continues to be in maintenance mode\". Adobe will choose an end date for support and announce it well in advance.",
    // The answer names Figma in words; a stored winner would draw a made-up score out of 10.
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Figma is still being developed and has a free plan, while Adobe XD gets no new features and is no longer sold on its own.",

    // Neither maker publishes a share of design teams. Learning is covered by the user experience section.
    dropKeyDifferences: ["Market Share Among Design Teams (2025)"],
    keyDifferences: {
      "Deployment Model": {
        label: "Status Today",
        entityAValue: "In maintenance mode: fixes only, no new features",
        entityBValue: "Still being developed",
        winner: "b",
      },
      "Real-Time Collaboration": { entityAValue: XD_TOGETHER, entityBValue: FIGMA_TOGETHER, winner: "tie" },
      "Creative Cloud Integration": {
        label: "Work With Adobe Apps",
        entityAValue: "Copy designs in from Photoshop, Illustrator and After Effects, and share assets in libraries",
        entityBValue: "Takes image files; Adobe Express has an add-on that brings Figma designs in",
        winner: "a",
      },
      "Free Plan Availability": {
        label: "Price",
        entityAValue: XD_PRICE,
        entityBValue: FIGMA_PRICE,
        winner: "b",
      },
      "Learning Curve for Adobe Users": {
        label: "How You Work",
        entityAValue: "Separate tabs to design, link and share screens",
        entityBValue: "One canvas with frames, components and auto layout",
        winner: "tie",
      },
      "Offline Functionality": { label: "Offline Use", entityAValue: XD_OFFLINE, entityBValue: FIGMA_OFFLINE_TEXT, winner: "a" },
    },

    keepAttributeSlugs: [
      "monthly-subscription-cost-individual-",
      "free-tier-editable-files",
      "real-time-simultaneous-editors",
      "supported-operating-systems",
      "design-system-component-version-control",
    ],
    attributeNames: {
      "design-system-component-version-control": "Components and Libraries",
    },
    attributeUnits: {
      "monthly-subscription-cost-individual-": null,
      "free-tier-editable-files": null,
      "real-time-simultaneous-editors": null,
      "supported-operating-systems": null,
      "design-system-component-version-control": null,
    },
    attributes: {
      "monthly-subscription-cost-individual-": {
        "Adobe XD": { valueText: XD_PRICE, valueNumber: null, winner: false },
        Figma: { valueText: "$16 per Full seat a month billed yearly, or $20 billed monthly", valueNumber: null, winner: true },
      },
      "free-tier-editable-files": {
        "Adobe XD": { valueText: "None; needs Creative Cloud Pro", valueNumber: null, winner: false },
        Figma: { valueText: "Three Design and Sites files in total, plus unlimited drafts", valueNumber: null, winner: true },
      },
      "real-time-simultaneous-editors": {
        "Adobe XD": { valueText: "Several; Adobe's guide gives no maximum", valueNumber: null, winner: false },
        Figma: { valueText: "Up to 200 people in one file", valueNumber: null, winner: false },
      },
      "supported-operating-systems": {
        "Adobe XD": { valueText: "Windows 10 and 11, and macOS 13 or later", valueNumber: null, winner: false },
        Figma: { valueText: "Any modern browser on Windows, Mac, Linux or ChromeOS, plus apps for Mac and Windows", valueNumber: null, winner: true },
      },
      "design-system-component-version-control": {
        "Adobe XD": { valueText: XD_COMPONENTS, valueNumber: null, winner: false },
        Figma: { valueText: FIGMA_COMPONENTS, valueNumber: null, winner: true },
      },
    },

    entityText: {
      "Adobe XD": {
        shortDesc: "Adobe's app for designing app and website screens. It is in maintenance mode and no longer sold on its own.",
        bestFor: "People who have it with Creative Cloud Pro and need to open or finish existing XD work",
      },
      Figma: {
        shortDesc: "Design tool that runs in a web browser, where several people can edit and prototype in the same file.",
        bestFor: "New projects, teams on different computers, and people moving away from Adobe XD",
      },
    },
    prosCons: {
      "Adobe XD": {
        "Seamless integration with Photoshop, Illustrator, and After Effects for asset handoff":
          "Takes designs copied from Photoshop, Illustrator, Sketch and After Effects",
        "Powerful vector editing tools inherited from Adobe's design heritage":
          "Costs nothing extra if you already pay for Creative Cloud Pro",
        "Full offline support with automatic cloud sync when reconnected":
          "Your own cloud documents work offline and sync when you are back online",
        "Familiar interface for existing Creative Cloud subscribers":
          "Adobe still fixes bugs, security and privacy problems",
        "Built-in repeat grid and responsive resize for rapid UI design":
          "Repeat Grid copies an element, such as a row in a list, as many times as you need",
        "Expensive; requires Creative Cloud subscription (~$84.49/month as of 2025)":
          "No longer sold on its own: you need Creative Cloud Pro, at $69.99 a month on a yearly contract",
        "Limited native real-time collaboration compared to Figma; file-based sharing is cumbersome for large teams":
          "In maintenance mode: no new features, and support will end at a date Adobe hasn't set yet",
        "Desktop-only primary experience; web version is minimal":
          "Designing needs the Windows or Mac app; a browser only shows shared prototypes and specs",
      },
      Figma: {
        "Industry-leading real-time collaboration; multiple team members edit the same file simultaneously with live cursors":
          "Up to 200 people can edit the same file at once",
        "Zero installation required; runs in any modern browser on Windows, macOS, or Linux":
          "Nothing to install: it runs in a modern browser on Windows, Mac, Linux and ChromeOS",
        "Generous free tier (3 editable files, unlimited viewers) suitable for freelancers and small teams":
          "Free Starter plan with three Design and Sites files in total, plus unlimited drafts",
        "Extensive plugin ecosystem and REST API for custom integrations":
          "Dev Mode shows developers code for the web, iOS and Android, on paid plans",
        "Superior design system features (components, variables, tokens) vs Adobe XD":
          "Components, variables and, on paid plans, team libraries",
        "Requires consistent internet connection; offline mode is limited compared to XD":
          "Offline, you can only edit pages already loaded or one new file",
        "No native integration with Adobe apps; requires manual export/import workflows":
          "Adobe XD files are not on the list of files it can import",
        "Learning curve for designers accustomed to desktop design software paradigms":
          "Frames, components and auto layout take some learning at the start",
      },
    },

    fanoutFaqs: [
      {
        question: "Is Adobe XD discontinued?",
        answer:
          "Not yet, but Adobe has stopped developing it. Adobe says XD is in maintenance mode: it gets fixes for bugs, security and privacy, and no new features. Adobe will choose a date for the end of support and announce it well in advance. XD is no longer sold on its own; an Adobe employee confirmed that in January 2024.",
      },
      {
        question: "How do I move from Adobe XD to Figma?",
        answer:
          "Plan for some work by hand, because Adobe XD files are not on Figma's list of files it can import. You can export objects from XD as PNG or SVG files and bring them into a Figma design file, then rebuild the components and links that you still need. Start with work that is still in use, and keep XD installed for the rest while Adobe supports it.",
      },
    ],
    faqAnswers: {
      "Can I use Figma offline?":
        "Only in part. Without a connection you can keep editing pages that are already loaded and create one new file, but you can't open other files or use team libraries. In Adobe XD you can work offline on your own cloud documents, but a document you share with other editors is paused until you reconnect.",
      "Is Adobe XD free?":
        "No. Adobe no longer sells XD on its own, and it comes with Creative Cloud Pro, at $69.99 a month on a yearly contract or $104.99 month to month. Figma has a free Starter plan with three Design and Sites files in total, plus unlimited drafts.",
      "Which tool is better for team collaboration?":
        "Figma, mainly because it is still being developed and everyone can join from a browser. Up to 200 people can edit one file. Adobe XD also lets several people edit a cloud document at once, but each of them needs the desktop app.",
      "Can I export my Figma designs to Adobe Creative Cloud?":
        "Yes, in two ways. Adobe Express has a Figma add-on that brings in a page, a frame or a layer, either to edit or as a flat picture. For Photoshop or Illustrator, export the design from Figma as an image or vector file and open that. Adobe XD works the other way round: you copy designs from Photoshop, Illustrator or After Effects and paste them in.",
      "Which tool has better design system features?":
        "Figma. It has components and variables, and paid plans add team libraries. Adobe XD has components with states and can share them through Creative Cloud Libraries, but it gets no new features.",
    },

    sources: [
      { claim: "Adobe XD: in maintenance mode, only bug, security and privacy fixes, end of support to be announced", url: XD_STATUS },
      { claim: "Adobe XD: \"currently in maintenance mode\", on its product page (September 2026)", url: XD_HOME },
      { claim: "Adobe XD: no longer sold as a single app (Adobe employee, January 3, 2024)", url: XD_NOT_SOLD },
      { claim: "Creative Cloud Pro: Adobe XD is on the list of apps", url: CC_INCLUDED },
      { claim: "Creative Cloud Pro: $69.99 a month on a yearly contract, $104.99 month to month", url: CC_PRICES },
      { claim: "Adobe XD: Windows and macOS versions, and what a browser shows", url: XD_SYSTEMS },
      { claim: "Adobe XD: several people editing, and what happens offline", url: XD_COEDIT },
      { claim: "Adobe XD: Repeat Grid, designs copied from other apps, and design specs", url: XD_OVERVIEW },
      { claim: "Adobe XD: the Design, Prototype and Share tabs", url: XD_WORKSPACE },
      { claim: "Figma: Professional Full seat $16 a month", url: FIGMA_PROFESSIONAL },
      { claim: "Figma: the $16 is billed yearly, and $20 is billed monthly (Figma staff, September 2026)", url: FIGMA_BILLING },
      { claim: "Figma: free Starter plan with 3 Design and Sites files in total and unlimited drafts", url: FIGMA_STARTER },
      { claim: "Figma: works in browsers on Windows, Mac, Linux and ChromeOS", url: FIGMA_REQUIREMENTS },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_FILE_LIMIT },
      { claim: "Figma: what works offline", url: FIGMA_OFFLINE },
      { claim: "Figma: team libraries, variables and Dev Mode by plan", url: FIGMA_COMPARE },
      { claim: "Figma: code for the web, iOS and Android in Dev Mode", url: FIGMA_CODE },
      { claim: "Adobe Express: the add-on that brings in Figma designs", url: FIGMA_TO_EXPRESS },
      { claim: "Figma: file types it can import", url: FIGMA_IMPORT },
      { claim: "G2 reviewers: Figma slightly higher than Adobe XD for ease of use, setup and administration", url: G2 },
    ],
    retiredClaims: [
      "$84.49",
      "$12/month",
      "$12 vs",
      "55%",
      "25% ",
      "7x lower",
      "86%",
      "file-based sharing",
      "Single App",
      "3 editable files",
      "macOS 10.13",
      "XD is superior",
    ],
  },
};
