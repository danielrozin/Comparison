// Canva vs Figma (/compare/canva-vs-figma), checked Dec 31, 2026.
//
// Figma's prices were old: Professional is $16 per Full seat (not $12) and
// Organization $55 (not $45 or $60). The page gave its free plan "3 projects" and
// "unlimited files" (it is three Design and Sites files in total), listed it on
// NASDAQ (it is on the NYSE) and said Canva has no shared editing (it does).
// Canva Pro is $12 billed yearly or $18 monthly, and Canva Teams is closed to new
// customers. Learning hours, growth and company values had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const CANVA_PLANS = "https://www.canva.com/learn/canva-pro-vs-canva-enterprise/";
const CANVA_PLAN_CONTENTS = "https://www.canva.com/learn/everything-about-canvas-new-pricing/";
const CANVA_PRO = "https://www.canva.com/pro/";
const CANVA_DOWNLOADS = "https://www.canva.com/help/download-file-types/";
const CANVA_SHARING = "https://www.canva.com/design-school/resources/sharing-collaborating-and-downloading/";
const CANVA_TIMELINE = "https://www.canva.com/newsroom/news/canva-10-year-timeline/";
const CANVA_AFFINITY = "https://www.canva.com/newsroom/news/affinity-free/";
const CANVA_2024 = "https://www.canva.com/newsroom/news/canva-2024-wrap/";
const CANVA_CODE = "https://www.canva.com/newsroom/news/Canva-Code/";
const CANVA_PROTOTYPES = "https://www.canva.com/prototypes/templates/";
const FIGMA_PROFESSIONAL = "https://www.figma.com/professional/";
const FIGMA_BILLING =
  "https://forum.figma.com/report-a-problem-6/full-seat-offers-at-16-but-i-am-being-charged-20-57530";
const FIGMA_ORGANIZATION = "https://www.figma.com/organization/";
const FIGMA_STARTER = "https://help.figma.com/hc/en-us/articles/13838684089751-Starter-plan-overview";
const FIGMA_PLANS = "https://help.figma.com/hc/en-us/articles/360040328273-Compare-Figma-plans-and-features";
const FIGMA_AI = "https://help.figma.com/hc/en-us/articles/23870272542231-Use-AI-tools-in-Figma-Design";
const FIGMA_CREDITS = "https://help.figma.com/hc/en-us/articles/33459875669015-How-Figma-AI-credits-work";
const FIGMA_PEOPLE = "https://help.figma.com/hc/en-us/articles/1500006775761-How-many-people-can-be-in-a-file-at-once";
const FIGMA_CODE = "https://help.figma.com/hc/en-us/articles/15023202277399-Use-code-snippets-in-Dev-Mode";
const FIGMA_DEV_MODE = "https://help.figma.com/hc/en-us/articles/15023124644247-Guide-to-Dev-Mode-in-Figma";
const FIGMA_FIRST_YEAR = "https://www.figma.com/blog/reflecting-on-figmas-first-year/";
const FIGMA_SLIDES = "https://www.figma.com/blog/introducing-figma-slides/";
const FIGMA_SITES = "https://www.figma.com/blog/introducing-figma-sites/";
const FIGMA_RESULTS = "https://www.sec.gov/Archives/edgar/data/0001579878/000162828026070133/q326pressrelease.htm";
const ADOBE_FIGMA_DEAL = "https://news.adobe.com/news/news-details/2022/adobe-to-acquire-figma";
const ADOBE_FIGMA_END =
  "https://news.adobe.com/news/news-details/2023/adobe-and-figma-mutually-agree-to-terminate-merger-agreement";
const ADOBE_FIGMA_FEE = "https://www.adobe.com/cc-shared/assets/investor-relations/pdfs/adbe-10q-q224-final.pdf";
const FIGMA_MAKE = "https://help.figma.com/hc/en-us/articles/31304412302231-Explore-Figma-Make";
const CANVA_BUSINESS = "https://www.canva.com/newsroom/news/introducing-canva-business/";
const FIGMA_DEV_MODE_2023 = "https://www.figma.com/blog/introducing-dev-mode/";

export const CANVA_VS_FIGMA: Record<string, CompareContentOverride> = {
  "canva-vs-figma": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Canva starts from a template. Figma is for designing app and website screens. Compare prices, free plans, prototypes, AI tools and teamwork.",
    shortAnswer:
      "Canva is a template-based design tool for social posts, presentations and marketing material. Figma is for designing app and website screens, with prototypes and reusable components. Both have a free plan and let several people edit at once. Canva Pro costs $12 a month billed yearly, or $18 billed monthly. Figma Professional costs $16 per Full seat a month billed yearly, or $20 billed monthly.",
    verdict:
      "Choose Canva if you need social media graphics, marketing material or presentations and want to start from a finished template. Reviewers on G2 rate it easier to use than Figma. Choose Figma if you design apps or websites and need prototypes, shared components and a handoff to developers.",
    keyDifferences: {
      "Learning Curve": {
        entityAValue: "You change a ready-made template",
        entityBValue: "You learn frames, components and auto layout first",
        winner: "a",
      },
      "Template Library": { entityAValue: "1.6M+ on Free, 3.6M+ with Pro", entityBValue: "UI kits and templates, including free ones in Figma's Community", winner: "a" },
      "Real-Time Collaboration": { entityAValue: "Several people can edit at once, with view, comment or edit access", entityBValue: "Up to 200 people editing one file, with live cursors", winner: "tie" },
      "Prototyping Capabilities": {
        entityAValue: "Prototype templates, and interactive pages made with Canva Code",
        entityBValue: "Linked screens with interactions; variables and conditional logic on paid plans",
        winner: "b",
      },
      "AI-Powered Features": { entityAValue: "Up to 20 AI uses a month on Free, 10 times more with Pro, which also has Background Remover", entityBValue: "500 credits a month on Starter and 3,000 on Professional, for image tools, Figma Make and more", winner: "tie" },
      "Pricing Model": {
        entityAValue: "Free, or Pro at $12 a month billed yearly",
        entityBValue: "Free, or Professional at $16 per Full seat a month billed yearly",
        winner: "a",
      },
    },

    quickAnswerWinnerName: null,
    keepAttributeSlugs: [
      "monthly-cost",
      "professional-templates",
      "monthly-generative-ai-credits",
      "primary-market-focus",
      "free-tier-availability",
    ],
    attributeUnits: {
      "professional-templates": null,
      "monthly-generative-ai-credits": null,
    },
    attributes: {
      "monthly-cost": {
        Canva: { valueText: "Free, or Pro at $12 a month billed yearly ($18 billed monthly)", valueNumber: 12, winner: true },
        Figma: { valueText: "Free, or Professional at $16 per Full seat a month billed yearly ($20 billed monthly)", valueNumber: 16, winner: false },
      },
      "professional-templates": {
        Canva: { valueText: "1.6M+ on Free, 3.6M+ with Pro", valueNumber: null, winner: true },
        Figma: { valueText: "UI kits and templates, including free ones in Figma's Community", valueNumber: null, winner: false },
      },
      "monthly-generative-ai-credits": {
        Canva: { valueText: "Up to 20 AI uses a month on Free, 10 times more with Pro", valueNumber: null, winner: false },
        Figma: { valueText: "500 credits a month on Starter and 3,000 on Professional", valueNumber: null, winner: false },
      },
      "primary-market-focus": {
        Canva: { valueText: "Marketing teams and people without design training", valueNumber: null, winner: false },
        Figma: { valueText: "Product teams that design apps and websites", valueNumber: null, winner: false },
      },
      "free-tier-availability": {
        Canva: { valueText: "Yes: 5 GB of storage, 1.6M+ templates and one Brand Kit" },
        Figma: {
          valueText: "Yes: three Design and Sites files in total, unlimited drafts and 30 days of version history",
          valueNumber: null,
        },
      },
    },

    entityText: {
      Figma: {
        shortDesc: "Design tool for app and website screens, where a team can edit and prototype together in a web browser.",
      },
    },
    prosCons: {
      Canva: {
        "500,000+ customizable templates across 500+ design categories":
          "More than 1.6 million templates on the free plan and 3.6 million with Pro",
        "AI-powered Magic Write, Magic Edit, and text-to-image generation included free":
          "The free plan includes up to 20 AI uses a month",
        "Completely free tier with unlimited designs (limited to basic features)":
          "The free plan has 5 GB of storage and downloads as PDF, JPG and PNG",
        "Intuitive drag-and-drop interface requiring zero design experience":
          "Rated easier to use than Figma by G2 reviewers",
        "Background removal, photo editor, and 100M+ stock photos integrated in free plan":
          "Pro adds Background Remover, Magic Resize and more than 141 million stock items",
        "Limited prototyping capabilities—no interactive component design or conditional logic":
          "Not made for interactive prototypes with reusable components",
        "Weak vector editing tools compared to professional design software":
          "For detailed vector drawing there is a separate app, Affinity, which Canva owns and offers free",
        "Real-time collaboration restricted to view-only or limited editing permissions; no true multi-user simultaneous editing":
          "SVG files, transparent backgrounds and CMYK downloads need a paid plan",
      },
      Figma: {
        "Real-time collaborative editing with 10+ simultaneous users, live cursors, and presence awareness":
          "Up to 200 people can edit one file at the same time, with live cursors",
        "Advanced prototyping with interactive components, variants, conditional logic, and flow diagram support":
          "Prototypes with linked screens, plus variables and conditional logic on paid plans",
        "Robust design system tools including components, variables, and token management":
          "Reusable components and variables, with shared team libraries on paid plans",
        "Unlimited projects and files even on free tier (3 files maximum)":
          "Free plan with three Design and Sites files in total, plus unlimited drafts",
        "Developer handoff with CSS, React, and Android code export; Slack/Jira integration":
          "Dev Mode on paid plans shows code for web, iOS and Android, and connects to Jira and GitHub",
        "Steep learning curve—requires 2-4 weeks to master for non-designers; best suited for experienced design professionals":
          "Frames, components and auto layout take time to learn",
        "Minimal built-in template library; relies on community or manual creation":
          "Fewer ready-made layouts for social posts, flyers and other marketing material",
        "Paid collaboration model charges per editor seat ($12+/month), making team scaling expensive for large organizations":
          "Every designer needs a Full seat, from $16 a month billed yearly on the Professional plan",
      },
    },

    faqAnswers: {
      "Is Canva or Figma better for beginners?":
        "Canva is the easier start for beginners. You pick a template, then change its text, pictures and colors, and reviewers on G2 rate Canva easier to use and set up than Figma. Figma asks you to learn frames, components and auto layout before it saves you time. Choose Canva for social posts, flyers and presentations. Learn Figma if you want to design apps or websites, because that is what its tools are made for.",
      "Can Figma replace Canva?":
        "Only partly. You can make a social post or a presentation in Figma, and Figma Slides is made for presentations. But Canva has more than 1.6 million templates on its free plan and more than 3.6 million with Pro, along with a stock library of more than 141 million items, so there is more to start from for everyday marketing work. Canva doesn't replace Figma for app and website design either, because it isn't built around shared component libraries, conditional prototypes and a view for developers. Some teams use both.",
      "Is Figma good for non-designers?":
        "It depends on the task. People who only review work can open a Figma file and comment with a free View seat. FigJam, Figma's whiteboard, suits brainstorming and planning, and the free plan includes three FigJam files. Figma Slides, introduced in 2024, is for presentations. If you need to make social posts, flyers or other marketing material yourself, Canva is the easier start.",
      "What happened to the Figma Adobe acquisition?":
        "Adobe announced in September 2022 that it would buy Figma for about $20 billion. The two companies ended the deal on December 18, 2023, because they saw no clear path to approval from the European Commission and the UK Competition and Markets Authority. Adobe paid Figma a termination fee of $1 billion. Figma stayed independent and is now a public company, listed on the New York Stock Exchange as FIG.",
    },

    expertAnalysisReplacements: {
      "Canva and Figma serve different design audiences that are increasingly encroaching on each other's territory — Canva as the accessible, template-driven design tool for non-designers and marketing teams, Figma as the professional UI/UX design platform for product designers and developers. In 2026, both have expanded aggressively, making the choice more consequential for teams trying to standardize on a single design platform.":
        "Canva and Figma are made for different people. Canva is a template-based tool for marketing teams and anyone without design training. Figma is made for product designers and developers who build apps and websites. Each has added features that overlap with the other, so the choice depends on what you make most often.",
      "Canva launched in 2013 with a clear mission: make professional-looking design accessible to anyone without design training. The drag-and-drop interface, 250,000+ templates, and integrated content library (photos, icons, fonts, videos) make it possible for marketing managers, social media coordinators, teachers, and small business owners to produce polished designs without opening Photoshop. Canva Pro ($12.99/user/month) adds background removal, brand kits, content scheduling, and access to 100+ million premium assets. Canva for Teams ($14.99/user/month, min 5 users) adds team workflows, approval processes, and shared brand assets. In 2024-2026, Canva has pushed into enterprise with Canva Enterprise ($30+/user/month) featuring SSO, advanced controls, and custom deployment. Canva Magic Studio (AI tools) adds text-to-image generation, Magic Resize, and AI-assisted copywriting. Canva acquired Affinity (professional Affinity Designer, Photo, Publisher apps) in 2024, signaling intent to compete for professional creative workflows. For print production, social media assets, presentations, and marketing collateral, Canva is faster and more accessible than any professional design tool.":
        "Canva launched in 2013 so that people without design training could make finished designs. You choose from more than 1.6 million templates on the free plan and change the text, pictures and colors. Pro is $12 a month billed yearly, or $18 billed monthly, and adds more than 3.6 million templates, a library of more than 141 million photos, videos, graphics and audio files, Background Remover, Magic Resize, up to five Brand Kits and scheduling for social posts. Canva Business is $20.83 per person a month billed yearly, or $25 billed monthly, and adds approvals and up to 100 Brand Kits. Canva Teams is closed to new sign-ups. Enterprise is priced on request and adds single sign-on. Canva also bought Affinity in March 2024. That app combines vector, photo and layout tools and is now free. For social media graphics, presentations, flyers and other marketing material, Canva is the quicker of the two.",
      "Figma was built from scratch for professional product designers and launched in 2016 as the first truly browser-based collaborative design tool. Figma's core innovation: real-time multiplayer editing (like Google Docs, but for design) — multiple designers can work in the same file simultaneously, which transformed design workflows at tech companies. Figma's vector editing, component systems, auto-layout, and prototype features are purpose-built for UI/UX design — creating app screens, design systems, interactive prototypes, and developer handoff specs. Dev Mode (added 2023) gives engineers direct access to CSS, measurements, and assets from Figma designs without extra tools. Figma became the dominant tool for product design at companies like Google, Microsoft, Airbnb, Spotify, and thousands of startups. Pricing: Figma Starter (free, 3 projects, unlimited collaborators); Professional ($12/editor/month); Organization ($45/editor/month); Enterprise ($75/editor/month). Adobe's attempted $20 billion acquisition of Figma was blocked by EU regulators in 2023 — Figma remains independent.":
        "Figma opened to the public in September 2016 as a design tool that runs in the browser, with several people working in one file at the same time. Its components, auto layout and prototypes are made for app and website screens, design systems and the handoff to developers. Dev Mode, introduced in 2023, shows developers measurements and code for web, iOS and Android, and it needs a paid plan. Figma names Airbnb, Dropbox, GitHub, Slack and Zoom among its customers. The free Starter plan has three Design and Sites files in total, unlimited drafts and 30 days of version history. Professional is $16 per Full seat a month billed yearly, or $20 billed monthly. Organization is $55 and Enterprise is $90 per Full seat a month, both billed yearly. Dev and Collab seats cost less, and View seats are free.",
      "The 2026 overlap: Canva has added vector editing, code export, and collaboration features that approach Figma's core capabilities for simple UI work. Figma now offers Figma Slides, Figma Sites (website builder), and improved presentation templates, encroaching on Canva's marketing-materials territory. AI features are a focus for both: Canva Magic Studio and Figma AI (launched 2024) both offer auto-layout suggestions, AI image generation, and content assistance.":
        "Where they overlap: Canva Code makes websites, apps and interactive pages from a text prompt, and it is available on the free plan. Figma now has Figma Slides for presentations and Figma Sites for websites, which is still in beta. Both have AI tools with a monthly allowance. In Canva they include resizing, translating and removing backgrounds. In Figma they include making and editing images, removing backgrounds and building working prototypes with Figma Make.",
      "The 2026 verdict: Figma wins for product design teams building apps, websites, and digital products — the component systems, auto-layout, prototyping, and developer handoff are unmatched by Canva. Canva wins for marketing teams, social media content, presentations, print materials, and any use case involving non-designer users who need to produce professional-looking output quickly. Many organizations run both: Figma for product design, Canva for marketing and brand collateral.":
        "The 2026 verdict: Figma is the better choice for teams that design apps and websites, because of its components, auto layout, prototypes and Dev Mode. Canva is the better choice for marketing teams, social media, presentations and print, and for people who are not designers. Some organizations use both: Figma for the product and Canva for marketing.",
    },

    sources: [
      {
        claim:
          "Canva: Pro is $12 a month billed yearly or $18 billed monthly; Business is $20.83 or $25 per person; up to 20 AI uses on Free; single sign-on on Enterprise",
        url: CANVA_PLANS,
      },
      {
        claim:
          "Canva: 1.6M+ templates, 5 GB and one Brand Kit on Free; 3.6M+ templates, 141M+ stock items and 10 times the AI use with Pro",
        url: CANVA_PLAN_CONTENTS,
      },
      { claim: "Canva: Background Remover and Magic Resize are in Pro", url: CANVA_PRO },
      { claim: "Canva: SVG, transparent and CMYK downloads need a paid plan", url: CANVA_DOWNLOADS },
      { claim: "Canva: people can work on a design at the same time, with view, comment or edit access", url: CANVA_SHARING },
      { claim: "Canva: prototype templates", url: CANVA_PROTOTYPES },
      { claim: "Canva: Canva Code is available on the free plan", url: CANVA_CODE },
      { claim: "Canva: Canva Teams is closed to new sign-ups", url: CANVA_BUSINESS },
      { claim: "Canva: launched in 2013", url: CANVA_TIMELINE },
      { claim: "Canva: Affinity joined in March 2024", url: CANVA_2024 },
      { claim: "Canva: Affinity is free, with vector, photo and layout tools", url: CANVA_AFFINITY },
      { claim: "Figma: Professional is $16 per Full seat a month; the free plan has UI kits and templates", url: FIGMA_PROFESSIONAL },
      { claim: "Figma staff: a Full seat is $16 a month billed yearly and $20 billed monthly", url: FIGMA_BILLING },
      { claim: "Figma: Organization $55 and Enterprise $90 per Full seat a month, billed yearly; customers", url: FIGMA_ORGANIZATION },
      {
        claim: "Figma: Starter has three Design and Sites files in total, three FigJam files, unlimited drafts and 30 days of history",
        url: FIGMA_STARTER,
      },
      { claim: "Figma: team libraries, Dev Mode, variables and conditional logic need a paid plan; Sites is in beta", url: FIGMA_PLANS },
      { claim: "Figma: AI credits a month by plan", url: FIGMA_CREDITS },
      { claim: "Figma: AI tools", url: FIGMA_AI },
      { claim: "Figma: Figma Make turns a prompt into an interactive app, also on the free plan", url: FIGMA_MAKE },
      { claim: "Figma: up to 200 people editing one file", url: FIGMA_PEOPLE },
      { claim: "Figma: Dev Mode code for web, iOS and Android", url: FIGMA_CODE },
      { claim: "Figma: Dev Mode works with Jira and GitHub", url: FIGMA_DEV_MODE },
      { claim: "Figma: opened to the public in September 2016", url: FIGMA_FIRST_YEAR },
      { claim: "Figma: Dev Mode introduced in 2023", url: FIGMA_DEV_MODE_2023 },
      { claim: "Figma: Figma Slides", url: FIGMA_SLIDES },
      { claim: "Figma: Figma Sites", url: FIGMA_SITES },
      { claim: "Figma: listed on the New York Stock Exchange as FIG", url: FIGMA_RESULTS },
      { claim: "Adobe: the offer for Figma of about $20 billion", url: ADOBE_FIGMA_DEAL },
      { claim: "Adobe: the deal ended on December 18, 2023, and why", url: ADOBE_FIGMA_END },
      { claim: "Adobe: a termination fee of $1 billion paid to Figma", url: ADOBE_FIGMA_FEE },
    ],
    retiredClaims: [
      "500K+",
      "500,000+",
      "250,000+",
      "10,000+ templates",
      "$12/month per editor",
      "$12/editor",
      "$45/editor",
      "$75/editor",
      "$60/month",
      "$12.99",
      "$13/month",
      "$14.99",
      "$30/month",
      "$30+/user",
      "3 projects",
      "Unlimited projects",
      "NASDAQ",
      "$42 billion",
      "170M+",
      "20-40 hours",
      "2-4 weeks",
      "view-only sharing",
      "blocked by EU regulators",
      "CSS, React",
    ],
  },
};
