// HiBob vs Lattice (/compare/hibob-vs-lattice), checked Dec 31, 2026.
//
// The page gave both makers 2024 prices with no source: HiBob publishes none, and Lattice
// sells by the product. It said HiBob has no learning product and only yearly reviews, and
// gave Lattice a course library: HiBob sells a learning module and reviews from peers and
// managers, and Lattice's price page lists no course library. Customer counts, weeks for
// Lattice's setup and "25-40%" engagement gains had no source we could confirm.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const HIBOB_PRICING = "https://www.hibob.com/pricing-plans/";
const HIBOB_FAQ = "https://www.hibob.com/faq/";
const HIBOB_PERFORMANCE = "https://www.hibob.com/platform/talent/performance-management/";
const HIBOB_ONBOARDING = "https://www.hibob.com/solutions/small-businesses/onboarding-software/";
const HIBOB_SETUP = "https://www.hibob.com/blog/lattice-competitors-hris-alternatives/";
const LATTICE_PRICING = "https://lattice.com/pricing";
const LATTICE_ADMINS = "https://help.lattice.com/en-us/articles/15178869-navigate-lattice-for-admins";
const LATTICE_HIBOB = "https://help.lattice.com/en-us/articles/17603481-integrate-hibob-with-lattice";

const HIBOB_PRICE = "No public price; HiBob gives a custom quote";
const LATTICE_PRICE = "Per seat a month, billed yearly: Performance $10, Goals & OKRs $8, Engagement $4";
const HIBOB_ONBOARD = "Tasks, documents and e-signatures that start before the first day";
const LATTICE_ONBOARD = "Onboarding and exit surveys; no onboarding workflow on its price page";
const HIBOB_GOALS = "Goals and OKRs in the Talent module, with levels that follow your company's structure";
const LATTICE_GOALS = "Goals and OKRs that cascade, with progress updates and links to Jira and Salesforce";
const HIBOB_LEARNING = "A Learning module with learning paths and training programs";
const LATTICE_LEARNING = "The Grow add-on: career tracks and development plans; no course library on its price page";

export const HIBOB_VS_LATTICE: Record<string, CompareContentOverride> = {
  "hibob-vs-lattice": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "HiBob vs Lattice: Full HR Platform or Performance Tool?",
    metaDescription:
      "HiBob holds employee records, onboarding and time off. Lattice covers reviews, goals and engagement beside your HR system. Prices, setup and using both.",
    shortAnswer:
      "HiBob is a full HR platform: employee records, documents, time off and onboarding, with modules for reviews, learning and payroll. Lattice covers reviews, goals, feedback and engagement surveys, and works beside the HR system you already have. Lattice publishes its prices, per seat and billed yearly, while HiBob gives a quote. The two also connect, so some companies can use HiBob for records and Lattice for reviews.",
    verdict:
      "Choose HiBob if you need the HR system itself: a home for employee records, onboarding and time off, with reviews and goals as an extra module. Choose Lattice if you already have an HR system you are happy with and want better reviews, goals, 1:1s and engagement surveys on top of it. Both cover reviews and goals, so the question is whether you also need somewhere to keep your people data.",
    quickAnswerTldr:
      "HiBob suits companies that need an HR system with records, onboarding and time off. Lattice suits companies that have one and want reviews, goals and engagement beside it.",
    quickAnswerKeyFact:
      "Lattice syncs people from your HR system, HiBob included, and has a minimum contract of $4,000 a year. HiBob holds the employee records itself and is priced by quote.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They do different jobs. HiBob is the HR system, and Lattice adds reviews, goals and engagement to the one you have.",

    keyDifferences: {
      "Primary Focus": {
        entityAValue: "Full HR platform: records, time off and onboarding, with modules on top",
        entityBValue: "Reviews, goals, feedback and engagement surveys",
        winner: "tie",
      },
      "Onboarding Capabilities": { label: "Onboarding", entityAValue: HIBOB_ONBOARD, entityBValue: LATTICE_ONBOARD, winner: "a" },
      "Goal Setting & OKR Tools": { entityAValue: HIBOB_GOALS, entityBValue: LATTICE_GOALS, winner: "tie" },
      "Performance Review Features": {
        entityAValue: "Self, peer, manager and upward reviews, with calibration and succession planning",
        entityBValue: "Reviews with calibration, plus promotions and succession planning",
        winner: "tie",
      },
      "Starting Price (annual)": { label: "Price", entityAValue: HIBOB_PRICE, entityBValue: LATTICE_PRICE, winner: "tie" },
      "Customer Base Size": {
        label: "Employee Records",
        entityAValue: "Employee database, documents and time off in the core product",
        entityBValue: "Syncs people from your HR system, or you add them yourself",
        winner: "a",
      },
      "Learning & Development Integration": {
        label: "Learning & Development",
        entityAValue: HIBOB_LEARNING,
        entityBValue: LATTICE_LEARNING,
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "starting-price-per-employee-month-annual-commitment-",
      "mid-market-price-per-employee-month-",
      "onboarding-workflow-automation",
      "okr-goal-planning-depth",
      "continuous-feedback-cycles",
      "learning-development-platform-integration",
    ],
    attributeUnits: {
      "starting-price-per-employee-month-annual-commitment-": null,
      "mid-market-price-per-employee-month-": null,
    },
    attributeNames: {
      "starting-price-per-employee-month-annual-commitment-": "Price per Product",
      "mid-market-price-per-employee-month-": "Package Price",
      "onboarding-workflow-automation": "Onboarding",
      "okr-goal-planning-depth": "Goals and OKRs",
      "continuous-feedback-cycles": "Feedback Between Reviews",
      "learning-development-platform-integration": "Learning and Development",
    },
    attributes: {
      "starting-price-per-employee-month-annual-commitment-": {
        HiBob: { valueText: HIBOB_PRICE, valueNumber: null, winner: false },
        Lattice: { valueText: LATTICE_PRICE, valueNumber: null, winner: false },
      },
      "mid-market-price-per-employee-month-": {
        HiBob: { valueText: "Depends on company size and the modules you choose", valueNumber: null, winner: false },
        Lattice: {
          valueText: "Foundations, with reviews and goals: $13 per seat a month, billed yearly; $4,000 a year minimum",
          valueNumber: null,
          winner: false,
        },
      },
      "onboarding-workflow-automation": {
        HiBob: { valueText: HIBOB_ONBOARD, winner: true },
        Lattice: { valueText: LATTICE_ONBOARD, winner: false },
      },
      "okr-goal-planning-depth": {
        HiBob: { valueText: HIBOB_GOALS, winner: false },
        Lattice: { valueText: LATTICE_GOALS, winner: false },
      },
      "continuous-feedback-cycles": {
        HiBob: { valueText: "Feedback tools, one-to-one meetings and engagement surveys", winner: false },
        Lattice: { valueText: "Feedback, one-to-one meetings and weekly updates; pulse surveys with Engagement", winner: false },
      },
      "learning-development-platform-integration": {
        HiBob: { valueText: HIBOB_LEARNING, winner: true },
        Lattice: { valueText: LATTICE_LEARNING, winner: false },
      },
    },

    entityText: {
      HiBob: {
        shortDesc: "HR platform, called Bob, for employee records, onboarding, reviews and engagement, with payroll as a module",
        bestFor: "Growing companies that need one home for employee records, onboarding and time off, with reviews in the same place",
      },
      Lattice: {
        shortDesc: "Software for reviews, goals, feedback and engagement surveys that works beside your HR system",
        bestFor: "Companies that already have an HR system and want better reviews, goals and 1:1s on top of it",
      },
    },
    prosCons: {
      HiBob: {
        "Exceptional onboarding automation with digital document workflows": "Onboarding tasks, documents and e-signatures that start before the first day",
        "Intuitive, visually appealing interface that employees enjoy using": "Shoutouts, kudos, announcements and polls that staff can use on a phone",
        "Flexible organizational chart and employee data management": "Holds the employee records, documents and time off itself",
        "Strong employee directory and communication features": "Reviews, goals and learning available as modules in the same system",
        "Lower total cost of ownership for mid-market companies": "Payroll for both the US and the UK, as modules",
        "Limited performance management depth compared to specialized tools": "No public price, so you need a quote to compare costs",
        "Goal-setting features lack advanced OKR and quarterly planning structure": "Reviews, goals and learning are modules on top of the core",
        "Smaller ecosystem of third-party integrations than competitors": "Replaces your HR system, so there is more to move and set up",
      },
      Lattice: {
        "Industry-leading OKR and quarterly goal planning capabilities": "Goals that cascade, with links to Jira and Salesforce",
        "Continuous feedback framework enables real-time performance conversations": "1:1s, feedback and weekly updates come with every base product",
        "Comprehensive 360-degree review and calibration tools": "Reviews with calibration, promotions and succession planning",
        "Built-in learning paths and professional development content": "Career tracks and development plans with the Grow add-on",
        "Strong analytics dashboard for engagement and performance insights": "Public prices, and you can buy reviews and goals separately",
        "Higher implementation complexity and steeper learning curve for HR teams": "A minimum of $4,000 a year, billed yearly",
        "Onboarding workflows and employee data management are less mature than HiBob":
          "You need another system for employee records and payroll",
        "Higher per-employee cost, increasing total budget for large organizations":
          "Compensation and Grow cost extra, $6 and $4 per seat a month",
      },
    },
    faqAnswers: {
      "Which platform is better for small to mid-market companies?":
        "It depends on whether you have an HR system. If you don't, HiBob gives you one, with records, onboarding and time off, at a price you have to ask for. If you do, Lattice adds reviews and goals to it. Its Foundations package costs $13 per seat a month, billed yearly, and the smallest contract is $4,000 a year, which matters for a very small team.",
      "Can I use HiBob and Lattice together?":
        "Yes. Lattice has an integration that copies the people you choose from HiBob every night, including name, work email, job title, department, manager and start date. It goes one way, so you make changes in HiBob. You need to be an admin in both.",
      "Which is better for continuous feedback and modern performance management?":
        "Both cover the basics: reviews, goals, 1:1s and feedback between reviews. Lattice is built around them, and its Performance product also lists promotions and improvement plans. Both offer succession planning. In HiBob these tools come with the Talent module, next to the employee records. Ask to see one full review cycle in each demo.",
      "How long does implementation typically take?":
        "HiBob gives 6 to 8 weeks, with a specialist to help. Lattice gives no time on the pages we read. It says there is no extra fee to set up its performance software, and that every contract includes support from a person.",
      "Which platform has better employee engagement scores?":
        "Both offer engagement surveys with AI that sums up the answers. In Lattice they are a separate product, Engagement, at $4 per seat a month billed yearly, with pulse, onboarding and exit surveys. HiBob adds shoutouts, kudos and polls in its app. We found no figure from either maker that would let you compare results fairly.",
    },
    faqQuestions: {
      "Which platform has better employee engagement scores?": "Which platform has better employee engagement tools?",
    },

    sources: [
      { claim: "HiBob: custom pricing, and what the core and the modules hold", url: HIBOB_PRICING },
      { claim: "HiBob: payroll for the US and UK, and the list of modules, learning included", url: HIBOB_FAQ },
      { claim: "HiBob: review types, calibration, goals and OKRs, 1-on-1s and surveys", url: HIBOB_PERFORMANCE },
      { claim: "HiBob: onboarding tasks, documents and e-signatures; learning paths", url: HIBOB_ONBOARDING },
      { claim: "HiBob: 6 to 8 weeks with a specialist", url: HIBOB_SETUP },
      {
        claim:
          "Lattice: Foundations $13, Performance $10, Goals & OKRs $8, Engagement $4, Compensation +$6 and Grow +$4 per seat a month, billed yearly, with a $4,000 yearly minimum; what each includes",
        url: LATTICE_PRICING,
      },
      { claim: "Lattice: adding people, or connecting your HR system", url: LATTICE_ADMINS },
      { claim: "Lattice: nightly one-way sync from HiBob", url: LATTICE_HIBOB },
    ],
    retiredClaims: [
      "$8–$12",
      "$10–$15",
      "$2/employee",
      "3,000+",
      "4,500+",
      "(2024)",
      "25–40%",
      "8–12 weeks",
      "4–8 weeks",
      "50–500",
      "500 employees",
      "No native L&D",
      "no native learning",
      "Industry-leading",
      "curated content library",
      "Zapier",
    ],
  },
};
