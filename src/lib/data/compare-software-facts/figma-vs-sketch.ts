// Figma vs Sketch (/compare/figma-vs-sketch), checked Dec 31, 2026.
// Stored order: Figma first, Sketch second.
//
// The page gave no real Sketch price (only "$9/mo is not listed"), four old
// Figma prices, "3 projects" on Figma's free plan (it is 3 Design and Sites
// files in total), NASDAQ for Figma (it is NYSE), an Adobe deal "blocked by the
// FTC" (the two companies ended it), a "Sketch AI with OpenAI" that Sketch does
// not describe, and market shares and user counts with no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_ORGANIZATION = "https://www.figma.com/organization/";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_REQUIREMENTS =
  "https://help.figma.com/hc/en-us/articles/360039827194-What-are-the-system-requirements-for-Figma";
const FIGMA_OFFLINE = "https://help.figma.com/hc/en-us/articles/360040328553-What-can-I-do-offline-in-Figma";
const FIGMA_FILE_LIMIT =
  "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_DEV_MODE = "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma";
const FIGMA_AI = "https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work";
const ADOBE_FIGMA =
  "https://news.adobe.com/news/news-details/2023/adobe-and-figma-mutually-agree-to-terminate-merger-agreement";
const SKETCH_PRICING = "https://www.sketch.com/pricing/";
const SKETCH_WHAT_IS = "https://www.sketch.com/docs/getting-started/what-is-sketch/";
const SKETCH_SETUP = "https://www.sketch.com/docs/getting-started/setting-up-sketch/";
const SKETCH_COLLAB = "https://www.sketch.com/docs/sharing-and-collaborating/real-time-collaboration/";
const SKETCH_FEATURES = "https://www.sketch.com/features/#apps";
const SKETCH_SAVING = "https://www.sketch.com/docs/getting-started/saving-and-managing-documents/";
const SKETCH_EXTENSIONS = "https://sketch.com/extensions";
const SKETCH_AI = "https://www.sketch.com/ai/";
const SKETCH_MCP = "https://www.sketch.com/changelog/mcp/";
const SKETCH_ABOUT = "https://www.sketch.com/about-us/";

const FIGMA_PRICE = "Free Starter plan. Professional: $16 per Full seat a month billed yearly, or $20 billed monthly";
const SKETCH_PRICE =
  "Standard: $12 per editor a month billed yearly. Mac-only license: $120 per seat, paid once, with a year of updates";
const FIGMA_COLLAB = "In the browser and desktop apps, with up to 200 people editing one file";
const SKETCH_COLLAB_VALUE = "In the Mac app, with a subscription; not with the Mac-only license";

export const FIGMA_VS_SKETCH: Record<string, CompareContentOverride> = {
  "figma-vs-sketch": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Figma and Sketch: plan prices, free plan limits, working together, offline use and Windows support, and which one fits your team.",
    shortAnswer:
      "Figma runs in a web browser on Windows, Mac, Linux and ChromeOS, and has a free Starter plan. Sketch needs a Mac to design, works offline and is paid after a 30-day trial. Figma Professional is $16 per Full seat a month billed yearly, and Sketch Standard is $12 per editor a month billed yearly. Choose Figma if anyone on the team uses Windows, and Sketch if everyone designs on a Mac.",
    verdict:
      "Choose Figma if your team mixes Windows and Mac, if several people edit the same file, or if you want to start on a free plan. Choose Sketch if every designer has a Mac and you want a native app, files saved on your own computer, or a license you pay for once. Sketch's paid plans cost less per designer, and people who only view files are free in both.",
    quickAnswerTldr:
      "Figma runs in a web browser on Windows, Mac, Linux and ChromeOS, and has a free Starter plan. Sketch needs a Mac to design and is paid after a 30-day trial. Figma suits mixed teams that edit together, and Sketch suits designers who all work on a Mac.",
    quickAnswerKeyFact:
      "Figma Professional is $16 per Full seat a month billed yearly. Sketch Standard is $12 per editor a month billed yearly, and Sketch also sells a Mac-only license for $120 per seat, paid once.",
    quickAnswerWinnerReason:
      "It depends on your computers: Figma works in any modern desktop browser, and designing in Sketch needs a Mac.",

    // Neither maker publishes a share of designers.
    dropKeyDifferences: ["Market Share"],
    keyDifferences: {
      Price: { entityAValue: FIGMA_PRICE, entityBValue: SKETCH_PRICE, winner: "tie" },
      Platform: {
        entityAValue: "Any modern desktop browser, plus apps for Mac and Windows",
        entityBValue: "Mac app to design; any browser to view and comment",
        winner: "a",
      },
      "Real-time Collaboration": { entityAValue: FIGMA_COLLAB, entityBValue: SKETCH_COLLAB_VALUE, winner: "a" },
      "Offline Use": {
        entityAValue: "Pages already loaded and one new file; no team libraries",
        entityBValue: "Design offline and save files on your Mac",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "team-collaboration",
      "design-system-tools",
      "developer-handoff-tools",
      "price",
      "self-hosting-option",
      "open-source",
    ],
    attributes: {
      "team-collaboration": {
        Figma: { valueText: "In the browser and desktop apps, with up to 200 people editing one file", valueNumber: null, winner: true },
        Sketch: { valueText: "In the Mac app, with a subscription; not with the Mac-only license", valueNumber: null, winner: false },
      },
      "design-system-tools": {
        Figma: { valueText: "Components and variables, with shared team libraries from Professional", valueNumber: null, winner: false },
        Sketch: { valueText: "Libraries of components and styles, with updates you review and accept", valueNumber: null, winner: false },
      },
      "developer-handoff-tools": {
        Figma: { valueText: "Dev Mode, from Professional", valueNumber: null, winner: false },
        Sketch: { valueText: "Anyone you share with can inspect designs in a browser", valueNumber: null, winner: false },
      },
      price: {
        Figma: { valueText: FIGMA_PRICE, winner: false },
        Sketch: { valueText: SKETCH_PRICE, winner: false },
      },
      "self-hosting-option": {
        Figma: { valueText: "No, files are kept in Figma's cloud" },
        Sketch: { valueText: "No, but files can be saved on your own Mac" },
      },
    },

    entityText: {
      Figma: {
        shortDesc: "Design tool that runs in a web browser, where several people can edit and prototype in the same file.",
        bestFor: "Design teams that edit together or use both Windows and Mac",
      },
      Sketch: {
        shortDesc: "Mac app for interface design, prototypes and design systems, with a web app for viewing and comments",
        bestFor: "Designers and teams who all work on a Mac",
      },
    },
    prosCons: {
      Figma: {
        "Free tier available": "Free Starter plan with unlimited drafts",
        "Industry standard for UX teams": "Team libraries, Dev Mode and unlimited version history from Professional",
        "Requires internet connection": "Offline, you can only edit pages already loaded or one new file",
        "Can be slow with very large files": "Dev Mode and team libraries are not on the free plan",
        "Adobe acquisition concerns (deal blocked)":
          "The free plan stops at three Design and Sites files in total, besides drafts",
      },
      Sketch: {
        "Native Mac performance": "Native Mac app",
        "Offline capable": "Works offline, and files can be saved on your Mac",
        "Mature plugin ecosystem": "Hundreds of plugins and integrations in its directory",
        "One-time license option": "Mac-only license for $120 per seat, paid once, with a year of updates",
        "Mac only": "Designing needs a Mac; there is no Windows or Linux app",
        "No real-time collaboration (limited)": "Editing together needs a subscription, and everyone editing needs the Mac app",
        "Losing market share to Figma": "No free plan for designing after the 30-day trial, except for education",
        "$9/month or $99/year": "The license leaves out the web app, collaboration and the phone app",
      },
    },

    faqAnswers: {
      "Which is better, Figma or Sketch?":
        "Figma is better for teams that mix Windows and Mac or edit the same file together, because it runs in a web browser. Sketch is better for designers who all use a Mac and want a native app that works offline. Figma Professional is $16 per Full seat a month billed yearly, and Sketch Standard is $12 per editor a month billed yearly.",
      "Does Figma work on Windows, and does Sketch?":
        "Figma works on Windows, in a web browser or its Windows app. Designing in Sketch needs a Mac, and Sketch says the app is not supported in virtual machines. People on Windows can still view, inspect and comment on Sketch documents in a browser.",
      "Is Figma free?":
        "Figma has a free Starter plan with unlimited drafts and three Design and Sites files in total. Team libraries and Dev Mode start with Professional, at $16 per Full seat a month billed yearly or $20 billed monthly. Sketch has a 30-day free trial. After that you need a subscription or a license to design, and viewing stays free.",
    },

    expertAnalysisReplacements: {
      "Figma and Sketch defined the modern UI/UX design tool era — and by 2026, Figma has largely won the professional web design market, while Sketch has repositioned itself as a Mac-native, AI-enhanced tool with a loyal user base. The comparison is now less about feature parity (both are mature, capable tools) and more about collaboration philosophy, ecosystem, and platform strategy.":
        "Figma and Sketch are both mature tools for interface design. The choice is less about single features and more about which computers your team uses, how you work together, and where your files are kept.",
      "Figma (founded 2012, San Francisco; acquired by Adobe for $20 billion — acquisition blocked by FTC and EU regulators in December 2022/2023; Figma remains independent): Figma is the dominant browser-based design tool for product teams, with approximately 4 million active users and dominance among tech companies and design agencies. Its defining innovation was real-time multiplayer collaboration — the \"Google Docs for design\" model that allowed teams to work simultaneously on designs without file versioning conflicts. By 2026, Figma has evolved into a platform beyond design: FigJam (collaborative whiteboard), Figma Slides (presentation creation), Dev Mode (developer handoff with code snippets), and Figma AI (auto-layout suggestions, component generation, design variations). Figma's pricing: Free (3 projects, unlimited editors); Professional $12/editor/month; Organization $45/editor/month; Enterprise $75/editor/month. Figma's plugins ecosystem has 1,500+ community plugins. The browser-first model means Figma runs on Windows, Mac, Linux, and Chromebooks — a significant accessibility advantage over Mac-only tools. Figma's Variables and Tokens system (design tokens implemented in Figma as structured data) is the most advanced native design-to-code handoff system available.":
        "Figma (founded in 2012, San Francisco): Adobe agreed to buy Figma in September 2022, and the two companies ended the deal in December 2023 because they saw no clear path to approval from the European Commission and the UK regulator. Figma is now a public company, listed on the New York Stock Exchange as FIG. Its main strength is that people can design in the same file at the same time, in a browser, with up to 200 of them editing. Around the design tool it has FigJam (whiteboard), Figma Slides (presentations), Figma Sites (websites), Dev Mode (developer handoff) and AI features such as Figma Make and image editing. Figma's pricing in December 2026: Starter is free, with three Design and Sites files in total plus unlimited drafts. A Full seat is $16 a month on Professional billed yearly ($20 billed monthly), $55 on Organization and $90 on Enterprise, both billed yearly. Viewing is free. Because it runs in the browser, Figma works on Windows, Mac, Linux and ChromeOS.",
      "Sketch (founded 2010, Amsterdam, by Bohemian Coding; Mac-only): Sketch pioneered the modern vector design tool paradigm that Figma then extended to the browser. By 2026, Sketch has approximately 1 million active users and has repositioned around three strengths: Mac-native performance (lighter than Figma's browser-based model on macOS), AI features (Sketch AI launched 2024 provides generative UI components, layout suggestions, and content generation via OpenAI integration), and offline-first design (designers who prefer not to work in a browser or require air-gap security). Sketch moved to a subscription model in 2020: $12/month per editor (individual) or $20/editor/month (teams, includes Sketch for Teams cloud collaboration). Sketch now offers real-time multiplayer collaboration via Sketch for Teams — addressing its most significant historical disadvantage vs Figma. Sketch's integration with developer tools (Zeplin, Abstract, Plant) remains strong. The app is Mac-only — a hard stop for Windows and Linux users.":
        "Sketch (since 2010): You design in a native Mac app, online or offline, and can save files on your own Mac. A web app lets everyone else view, inspect and comment from any browser, and an iPhone and iPad app previews designs. For AI, Sketch added an MCP server in October 2025. It lets an AI tool of your choice, such as Claude or Cursor, read and change the documents you allow, and it runs on your own Mac. Sketch's pricing in December 2026, per editor a month billed yearly: Standard $12, Professional $24 and Enterprise $44. The Mac-only license is $120 per seat, paid once, with a year of updates, but without the web app or collaboration. Every subscription includes real-time collaboration, and each person editing needs the Mac app. There is no Windows or Linux app, which rules Sketch out for designers on those systems.",
      "Key differences: Figma wins on platform reach (cross-platform vs Mac-only), collaboration UX (browser-first multiplayer), ecosystem size (1,500+ plugins vs Sketch's 400+), and adoption in the current generation of tech companies. Sketch wins on Mac-native performance, offline reliability, AI-assisted design (Sketch AI with OpenAI integration), and the preference of designers who want a desktop-native tool that isn't browser-dependent. For teams with Windows users, Figma is the only choice.":
        "Key differences: Figma is ahead on the systems it runs on, on working together in a browser and on having a free plan. Sketch is ahead on working offline, on keeping files on your own computer and on price per designer, and it is the only one of the two with a license you pay for once. If any of your designers use Windows, Figma is the choice of these two.",
      "The 2026 verdict: Figma is the default choice for most product design teams — especially cross-functional teams including non-Mac users, teams in tech companies, and anyone prioritizing real-time collaboration. Sketch remains a strong choice for Mac-only studios, freelancers who prefer desktop-native tools, and designers working with sensitive materials requiring offline workflows.":
        "The 2026 verdict: Figma fits most mixed product teams, above all those with people who are not on a Mac or who edit together. Sketch remains a good choice for studios that only use Macs, for freelancers who prefer a desktop app, and for designers whose files have to stay on their own computer.",
    },

    sources: [
      { claim: "Figma: Professional Full seat $16 a month", url: FIGMA_PROFESSIONAL },
      { claim: "Figma: the $16 is billed yearly, and $20 is billed monthly (Figma staff, September 2026)", url: FIGMA_BILLING },
      { claim: "Figma: Full seat $55 a month on Organization and $90 on Enterprise, billed yearly", url: FIGMA_ORGANIZATION },
      {
        claim: "Figma: free Starter plan with 3 Design and Sites files in total, unlimited drafts, no team libraries and no Dev Mode",
        url: FIGMA_STARTER,
      },
      { claim: "Figma: works in browsers on Windows, Mac, Linux and ChromeOS", url: FIGMA_REQUIREMENTS },
      { claim: "Figma: what works offline", url: FIGMA_OFFLINE },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_FILE_LIMIT },
      { claim: "Figma: Dev Mode on paid plans", url: FIGMA_DEV_MODE },
      { claim: "Figma: AI features", url: FIGMA_AI },
      { claim: "Figma and Adobe ended their deal on December 18, 2023", url: ADOBE_FIGMA },
      {
        claim: "Figma: listed on the New York Stock Exchange as FIG",
        url: "https://www.sec.gov/Archives/edgar/data/0001579878/000162828026070133/q326pressrelease.htm",
      },
      {
        claim: "Figma: files are hosted on AWS data centers",
        url: "https://help.figma.com/hc/en-us/articles/15643274574871-Enable-localized-file-hosting",
      },
      { claim: "Figma: founded in 2012", url: "https://www.figma.com/newsroom/" },
      {
        claim:
          "Sketch: Standard $12, Professional $24 and Enterprise $44 per editor a month billed yearly; Mac-only license $120 per seat with a year of updates; 30-day trial; free viewers; free for education",
        url: SKETCH_PRICING,
      },
      { claim: "Sketch: designing needs a Mac; the web app works on any major system", url: SKETCH_WHAT_IS },
      { claim: "Sketch: macOS only, and not supported in virtual machines", url: SKETCH_SETUP },
      { claim: "Sketch: real-time collaboration in the Mac app with a subscription", url: SKETCH_COLLAB },
      { claim: "Sketch: native Mac app, online or offline", url: SKETCH_FEATURES },
      { claim: "Sketch: saving files on your Mac", url: SKETCH_SAVING },
      { claim: "Sketch: hundreds of plugins and integrations", url: SKETCH_EXTENSIONS },
      { claim: "Sketch: the MCP server connects your own AI tool and runs on your Mac", url: SKETCH_AI },
      { claim: "Sketch: MCP server released on October 17, 2025", url: SKETCH_MCP },
      { claim: "Sketch: here since 2010", url: SKETCH_ABOUT },
    ],
    retiredClaims: [
      "~80%",
      "~15%",
      "4M+",
      "4 million active users",
      "$9/mo",
      "$99/y",
      "$12/editor/month",
      "$45/editor/month",
      "$75/editor/month",
      "$20/editor/month",
      "$192/month",
      "$30-$150",
      "3 projects",
      "NASDAQ",
      "blocked by FTC",
      "deal blocked",
      "OpenAI integration",
      "1,500+",
      "4.6/5",
    ],
  },
};
