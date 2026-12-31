// Figma vs Sketch vs Adobe XD (/compare/figma-vs-sketch-vs-adobe-xd), checked Dec 31, 2026.
// Three products, in the order Figma, Sketch, Adobe XD.
//
// The page recommended Adobe XD to Creative Cloud users in the short answer and called it
// discontinued further down. Adobe says it is in maintenance mode: fixes only, no new
// features, and no longer sold on its own. The page also said the Figma deal was "blocked
// in January 2023" (the two companies ended it on December 18, 2023), that Sketch has no
// smart animate, no live editing by several people and an "AI beta" (it has the first two,
// and an MCP server instead of the third), and gave old prices for all three.
//
// THIS PAGE NEEDS A CODE CHANGE FIRST. Its stored key differences have the old three-way shape
// ({ attribute, values: { slug: text } }) and no `label`, so applyCompareContentOverride
// throws on them as soon as an override exists for the page. See the note to the reviewer in
// figma-vs-sketch-vs-adobe-xd.code.md. With that change, the names below drop all ten.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const XD_STATUS = "https://helpx.adobe.com/au/xd/desktop/introduction/faq.html";
const XD_NOT_SOLD =
  "https://community.adobe.com/t5/adobe-xd-discussions/what-is-future-of-xd-no-way-to-download-anymore/m-p/14912248";
const CC_INCLUDED =
  "https://www.adobe.com/hk_en/creativecloud/whats-included/plans/cci-all-apps-whats-included.html";
const CC_PRICES = "https://helpx.adobe.com/creative-cloud/policy-pricing/plan-details-worldwide.html";
const XD_SYSTEMS = "https://helpx.adobe.com/xd/system-requirements.html";
const XD_COEDIT = "https://helpx.adobe.com/se/xd/help/collaborate-coedit-designs.html";
const XD_OVERVIEW = "https://helpx.adobe.com/xd/help/adobe-xd-overview.html";
const ADOBE_FIGMA =
  "https://news.adobe.com/news/news-details/2023/adobe-and-figma-mutually-agree-to-terminate-merger-agreement";
const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_ORGANIZATION = "https://www.figma.com/organization/";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_REQUIREMENTS =
  "https://help.figma.com/hc/en-us/articles/360039827194-What-are-the-system-requirements-for-Figma";
const FIGMA_FILE_LIMIT =
  "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_OFFLINE = "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma";
const FIGMA_DEV_MODE = "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma";
const FIGMA_CODE = "https://help.figma.com/hc/en-us/articles/15023202277399-Use-code-snippets-in-Dev-Mode";
const FIGMA_COMPARE = "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features";
const FIGMA_AI = "https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work";
const FIGMA_IMPORT = "https://help.figma.com/hc/en-us/articles/360041003114";
const FIGMA_IMAGE = "https://help.figma.com/hc/en-us/articles/360041098433-Adjust-the-properties-of-an-image";
const SKETCH_PRICING = "https://www.sketch.com/pricing/";
const SKETCH_WHAT_IS = "https://www.sketch.com/docs/getting-started/what-is-sketch/";
const SKETCH_COLLAB = "https://www.sketch.com/docs/sharing-and-collaborating/real-time-collaboration/";
const SKETCH_FEATURES = "https://www.sketch.com/features/#apps";
const SKETCH_LIBRARIES = "https://www.sketch.com/docs/designing/libraries/";
const SKETCH_EXTENSIONS = "https://sketch.com/extensions";
const SKETCH_AI = "https://www.sketch.com/ai/";
const SKETCH_ABOUT = "https://www.sketch.com/about-us/";

const FIGMA_PRICE = "Free Starter plan. Professional: $16 per Full seat a month billed yearly, or $20 billed monthly";
const SKETCH_PRICE =
  "Standard: $12 per editor a month billed yearly. Mac-only license: $120 per seat, paid once, with a year of updates";
const XD_PRICE =
  "Not sold on its own; comes with Creative Cloud Pro, $69.99 a month on a yearly contract or $104.99 month to month";

export const FIGMA_VS_SKETCH_VS_ADOBE_XD: Record<string, CompareContentOverride> = {
  "figma-vs-sketch-vs-adobe-xd": {
    checkedOn: "2026-12-31",
    metaTitle: "Figma vs Sketch vs Adobe XD 2026: Which to Choose",
    replacesStoredSources: true,
    metaDescription:
      "Adobe XD gets no new features and isn't sold on its own any more. That leaves Figma and Sketch: compare price, teamwork, systems and offline use.",
    shortAnswer:
      "Adobe XD is in maintenance mode: Adobe adds no new features and no longer sells it on its own, so for new work the choice is between Figma and Sketch. Choose Figma if you work in a team, use Windows, or want to start on a free plan. Choose Sketch if everyone who designs has a Mac and you want an app that works offline.",
    verdict:
      "Choose Figma if you work in a team, if anyone uses Windows, or if you want a free plan to start with. Choose Sketch if every designer has a Mac and you want files on your own computer, or a license that you pay for once. Don't start anything new in Adobe XD: it gets fixes but no new features, it comes only with Creative Cloud Pro, and Adobe will end its support at a date it hasn't set yet. If you still have XD files, plan the move now. Adobe XD files are not on Figma's list of files it can import, so expect to rebuild part of the work by hand.",

    // These ten have the old three-way shape. What still holds is in the table and the text.
    dropKeyDifferences: [
      "Real-time collaboration",
      "Prototyping",
      "Design systems / components",
      "Developer handoff",
      "Performance on large files",
      "Price (solo designer)",
      "Platform availability",
      "Plugin ecosystem",
      "AI features (2026)",
      "Offline capability",
    ],

    keepAttributeSlugs: [
      "monthly-subscription-standard-plan-",
      "platform-availability",
      "real-time-collaboration",
      "design-system-tools",
      "developer-handoff-tools",
      "ai-assisted-features",
    ],
    attributeNames: {
      "monthly-subscription-standard-plan-": "Price",
    },
    attributeUnits: { "monthly-subscription-standard-plan-": null, "ai-assisted-features": null },
    attributes: {
      "monthly-subscription-standard-plan-": {
        Figma: { valueText: FIGMA_PRICE, valueNumber: null, winner: false },
        Sketch: { valueText: SKETCH_PRICE, valueNumber: null, winner: false },
        "Adobe XD": { valueText: XD_PRICE, valueNumber: null, winner: false },
      },
      "platform-availability": {
        Figma: { valueText: "Any modern browser on Windows, Mac, Linux or ChromeOS, plus apps for Mac and Windows", valueNumber: null, winner: true },
        Sketch: { valueText: "Mac app to design; any browser to view and comment", valueNumber: null, winner: false },
        "Adobe XD": { valueText: "App for Windows 10 and 11, and macOS 13 or later", valueNumber: null, winner: false },
      },
      "real-time-collaboration": {
        Figma: { valueText: "In the browser and desktop apps, with up to 200 people editing one file", valueNumber: null, winner: true },
        Sketch: { valueText: "In the Mac app, with a subscription; not with the Mac-only license", valueNumber: null, winner: false },
        "Adobe XD": { valueText: "Several people can edit a cloud document at once, in the app", valueNumber: null, winner: false },
      },
      "design-system-tools": {
        Figma: { valueText: "Components and variables, with team libraries from Professional", valueNumber: null, winner: false },
        Sketch: { valueText: "Components, and libraries that tell you when something has changed", valueNumber: null, winner: false },
        "Adobe XD": { valueText: "Components with states, shared through Creative Cloud Libraries", valueNumber: null, winner: false },
      },
      "developer-handoff-tools": {
        Figma: { valueText: "Dev Mode on paid plans, with code for the web, iOS and Android", valueNumber: null, winner: false },
        Sketch: { valueText: "Anyone with access can inspect a document in the web app", valueNumber: null, winner: false },
        "Adobe XD": { valueText: "Design specs, shared with a link", valueNumber: null, winner: false },
      },
      "ai-assisted-features": {
        Figma: { valueText: "Figma Make, an agent and image tools, paid with monthly credits (500 on Starter)", valueNumber: null, winner: true },
        Sketch: { valueText: "Connects your own AI tool to your documents, on your Mac", valueNumber: null, winner: false },
        "Adobe XD": { valueText: "No new features of any kind are being added", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Figma: {
        shortDesc: "Design tool that runs in a web browser, where several people can edit and prototype in the same file.",
        bestFor: "Best for teams and mixed computers",
      },
      Sketch: {
        shortDesc: "Mac app for interface design, prototypes and design systems, with a web app for viewing and comments",
        bestFor: "Best for designers who all use a Mac",
      },
      "Adobe XD": {
        shortDesc: "Adobe's app for designing screens. In maintenance mode, and no longer sold on its own.",
        bestFor: "Only for finishing existing XD work",
      },
    },
    prosCons: {
      Figma: {
        "You need cross-platform (Windows colleagues, Linux devs)": "Some of you use Windows, Linux or ChromeOS",
        "You value prototyping and developer handoff": "Developers need to read code values from your designs",
        "You want the largest plugin ecosystem": "You want to start on a free plan",
      },
      Sketch: {
        "You're a solo Mac designer": "Everyone who designs has a Mac",
        "You work with very large design files": "You want to keep files on your own computer",
        "You need reliable offline editing": "You need to design without a connection",
        "You're on a tight budget": "You prefer to pay for a license once, at $120 per seat with a year of updates",
      },
      "Adobe XD": {
        "You're already paying for Adobe Creative Cloud": "You already have Creative Cloud Pro, so XD costs nothing extra",
        "You use Firefly/Photoshop/Illustrator in your workflow": "You have existing XD files to open or finish",
        "Windows design is a primary requirement": "You can live without new features, and are ready to move before support ends",
      },
    },

    faqAnswers: {
      "Is Adobe XD discontinued?":
        "Not yet, but Adobe has stopped developing it. Adobe says XD is in maintenance mode: it gets fixes for bugs, security and privacy, and no new features. Adobe will choose a date for the end of support and announce it well in advance. XD is no longer sold on its own and comes with Creative Cloud Pro. For new projects, choose Figma, or Sketch if every designer has a Mac.",
      "Is Figma free?":
        "Figma has a free Starter plan with three Design and Sites files in total, plus unlimited drafts. Team libraries and Dev Mode start with Professional, at $16 per Full seat a month billed yearly or $20 billed monthly. A Full seat costs $55 a month on Organization and $90 on Enterprise, both billed yearly. People who only view files are free.",
      "Why did designers switch from Sketch to Figma?":
        "The usual reasons follow from how the two work. Figma runs in a web browser on Windows, Mac, Linux and ChromeOS, so everyone on a team can open and edit the same file. Designing in Sketch needs a Mac. Figma also has a free plan, while Sketch is paid after a 30-day trial. Sketch has since added editing by several people at once, in its Mac app and with a subscription.",
      "Which design tool is best for beginners?":
        "Figma is the easiest of the three to try. It has a free plan, runs in a web browser, and offers UI kits and templates to start from. Sketch needs a Mac and is paid after 30 days, though it is free for education. Adobe XD isn't a good tool to learn now, because it gets no new features and Adobe plans to end its support.",
      "Can Figma replace Photoshop?":
        "For app and website screens, yes: Figma is made for designing interfaces, prototypes and shared components. For photo work, no. Figma can adjust a photo's exposure, contrast and color, and has a few AI image tools, but retouching, painting and combining photos layer by layer is what Photoshop is for.",
    },

    expertAnalysisReplacements: {
      "Figma, Sketch, and Adobe XD are the three most prominent UI/UX design tools — but by 2026, the competitive landscape has shifted decisively. Adobe XD has been discontinued as a standalone product (existing files accessible via Creative Cloud), Sketch has repositioned as a Mac-native professional tool, and Figma has become the industry standard for collaborative product design at almost every level from solo freelancer to enterprise.":
        "Figma, Sketch and Adobe XD were made for the same job: designing the screens of apps and websites. In 2026 only two of them are still being developed. Adobe XD is in maintenance mode and is no longer sold on its own, so for new work the choice is between Figma and Sketch.",
      "Figma (founded 2012, San Francisco; acquired by Adobe was blocked by regulators in January 2023 — Figma remains independent): Figma is browser-based and runs on any operating system (Mac, Windows, Linux, web), which was a radical departure from native Mac-only design tools when it launched. By 2026, Figma is the dominant UI/UX design tool — used by the vast majority of product design teams at technology companies, startups, and agencies. Figma's core advantages are: (1) Real-time multiplayer collaboration — multiple designers can edit the same file simultaneously, equivalent to Google Docs for design; (2) Browser-based access — no software installation required, files accessible anywhere; (3) Dev Mode — a dedicated interface for engineers to inspect designs, extract CSS/iOS/Android values, and access design tokens without disturbing the designer's working environment; (4) Variables and design tokens — enabling systematic theming and token-based design systems; (5) Auto Layout for responsive component design; and (6) FigJam (an integrated whiteboard for brainstorming). Pricing: Free (up to 3 Figma files, 3 FigJam files, unlimited collaborators as viewers); Professional $20/user/month; Organization $45/user/month; Enterprise $75/user/month. A 10-person design team runs approximately $3,600/year on the Professional plan.":
        "Figma (founded in 2012, San Francisco) runs in a web browser on Windows, Mac, Linux and ChromeOS, and has apps for Mac and Windows. Adobe agreed to buy it in September 2022, and the two companies ended the deal on December 18, 2023, because they saw no clear path to approval from the European Commission and the UK regulator. Its main strengths are editing together, with up to 200 people in one file, and Dev Mode, where developers read code for the web, iOS and Android. It also has variables, auto layout and a whiteboard called FigJam. Pricing in December 2026: Starter is free, with three Design and Sites files in total plus unlimited drafts. A Full seat is $16 a month on Professional billed yearly ($20 billed monthly), $55 on Organization and $90 on Enterprise, both billed yearly. Ten Full seats on Professional cost $1,920 a year.",
      "Sketch (originally by Bohemian Coding, founded 2010, Netherlands; Mac-only): Sketch was the dominant Mac UI design tool before Figma's rise and pioneered the concept of Symbols (reusable component instances) that all design tools now include. By 2026, Sketch has repositioned as a Mac-native professional tool at approximately $10/user/month with a dedicated desktop experience and strong performance for large, complex files. Sketch's strengths remain: excellent Mac-native performance, a mature plugin ecosystem, and a loyal professional user base. The weakness is platform exclusivity — Sketch is Mac-only, limiting organizations with Windows developers or cross-platform teams. Web viewer access allows non-Mac collaborators to view and comment but not edit. A 10-person team costs approximately $1,200/year — making Sketch the most cost-effective option for Mac-only teams.":
        "Sketch (since 2010) is a native Mac app that works online or offline, and lets you save files on your own Mac. People without a Mac can view, inspect and comment in a browser, but not design. With a subscription, several people can edit a document at once, each in the Mac app. It has hundreds of plugins and integrations, and an MCP server that lets an AI tool of your choice read and change your documents. Pricing in December 2026, per editor a month billed yearly: Standard $12, Professional $24 and Enterprise $44. The Mac-only license is $120 per seat, paid once, with a year of updates, but without the web app or collaboration. Ten editors on Standard cost $1,440 a year.",
      "Adobe XD (Adobe, discontinued as standalone — integrated into Creative Cloud): Adobe XD was Adobe's response to Figma and Sketch, launched in 2016. After Adobe's attempted acquisition of Figma was blocked by UK and European regulators in 2023, Adobe discontinued XD as a standalone product. Existing XD files remain accessible via Creative Cloud, and Adobe has redirected design workflow investment toward Creative Cloud integration. For organizations with active Adobe Creative Cloud subscriptions, XD is technically available but not recommended for new projects.":
        "Adobe XD is Adobe's app for the same work, for Windows and Mac. Adobe says it is in maintenance mode: it fixes bugs and security and privacy problems, and adds no new features. An Adobe employee wrote in January 2024 that XD is no longer sold as a single app. It still comes with Creative Cloud Pro, at $69.99 a month on a yearly contract or $104.99 month to month. Adobe will choose a date for the end of support and announce it well in advance. XD still works for people who have it, and several people can edit a cloud document at once, but it isn't a tool to start a new project in.",
      "Key differences: Figma wins on collaboration, cross-platform access, developer handoff, and the breadth of its design system capabilities. Sketch wins on Mac-native performance and cost (ideal for Mac-only teams). Adobe XD is not recommended for new work. The industry has effectively consolidated on Figma as the collaborative design standard.":
        "Key differences: Figma is ahead on the systems it runs on, on working together in a browser and on having a free plan. Sketch is ahead on working offline, on keeping files on your own computer and on price per designer. Adobe XD stands still while the other two add features. Moving away from it takes some work: Adobe XD files are not on Figma's list of files it can import, though Sketch files are.",
      "The 2026 verdict: For any team with more than one designer, or any team where designers collaborate with developers, Figma is the clear choice. Sketch is viable for Mac-only solo designers or small teams where the lower cost and native performance matter more than collaboration features.":
        "The 2026 verdict: Figma fits most teams, above all those with people who are not on a Mac. Sketch is a good choice for designers who all work on a Mac and want to pay less per person or work offline. Keep Adobe XD only for finishing what you already have in it.",
    },

    sources: [
      { claim: "Adobe XD: in maintenance mode, only bug, security and privacy fixes, end of support to be announced", url: XD_STATUS },
      { claim: "Adobe XD: no longer sold as a single app (Adobe employee, January 3, 2024)", url: XD_NOT_SOLD },
      { claim: "Creative Cloud Pro: Adobe XD is on the list of apps", url: CC_INCLUDED },
      { claim: "Creative Cloud Pro: $69.99 a month on a yearly contract, $104.99 month to month", url: CC_PRICES },
      { claim: "Adobe XD: Windows and macOS versions", url: XD_SYSTEMS },
      { claim: "Adobe XD: several people editing a cloud document", url: XD_COEDIT },
      { claim: "Adobe XD: design specs", url: XD_OVERVIEW },
      { claim: "Figma and Adobe ended their deal on December 18, 2023", url: ADOBE_FIGMA },
      { claim: "Figma: Professional Full seat $16 a month", url: FIGMA_PROFESSIONAL },
      { claim: "Figma: the $16 is billed yearly, and $20 is billed monthly (Figma staff, September 2026)", url: FIGMA_BILLING },
      { claim: "Figma: Full seat $55 a month on Organization and $90 on Enterprise, billed yearly", url: FIGMA_ORGANIZATION },
      { claim: "Figma: free Starter plan with 3 Design and Sites files in total and unlimited drafts", url: FIGMA_STARTER },
      { claim: "Figma: works in browsers on Windows, Mac, Linux and ChromeOS", url: FIGMA_REQUIREMENTS },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_FILE_LIMIT },
      { claim: "Figma: what works offline", url: FIGMA_OFFLINE },
      { claim: "Figma: Dev Mode on paid plans", url: FIGMA_DEV_MODE },
      { claim: "Figma: code for the web, iOS and Android in Dev Mode", url: FIGMA_CODE },
      { claim: "Figma: team libraries and variables by plan", url: FIGMA_COMPARE },
      { claim: "Figma: AI features and monthly credits", url: FIGMA_AI },
      { claim: "Figma: file types it can import", url: FIGMA_IMPORT },
      { claim: "Figma: exposure, contrast and other image settings", url: FIGMA_IMAGE },
      { claim: "Figma: founded in 2012", url: "https://www.figma.com/newsroom/" },
      {
        claim:
          "Sketch: Standard $12, Professional $24 and Enterprise $44 per editor a month billed yearly; Mac-only license $120 per seat with a year of updates; 30-day trial; free for education",
        url: SKETCH_PRICING,
      },
      { claim: "Sketch: designing needs a Mac; the web app is for viewing, inspecting and commenting", url: SKETCH_WHAT_IS },
      { claim: "Sketch: real-time collaboration in the Mac app with a subscription", url: SKETCH_COLLAB },
      { claim: "Sketch: native Mac app, online or offline", url: SKETCH_FEATURES },
      { claim: "Sketch: libraries tell you about updates", url: SKETCH_LIBRARIES },
      { claim: "Sketch: hundreds of plugins and integrations", url: SKETCH_EXTENSIONS },
      { claim: "Sketch: the MCP server connects your own AI tool and runs on your Mac", url: SKETCH_AI },
      { claim: "Sketch: here since 2010", url: SKETCH_ABOUT },
    ],
    retiredClaims: [
      "$9.99",
      "$12/month",
      "$10/user/month",
      "$20/user/month",
      "$45/user/month",
      "$75/user/month",
      "$3,600",
      "$1,200/year",
      "4M+",
      "3,000+",
      "January 2023",
      "blocked by",
      "NASDAQ",
      "Up to 5 concurrent",
      "Firefly",
      "4.6/5",
      "$192/month",
      "Adobe XD wins",
    ],
  },
};
