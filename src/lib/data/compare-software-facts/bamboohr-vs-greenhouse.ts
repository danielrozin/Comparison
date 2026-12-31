// BambooHR vs Greenhouse (/compare/bamboohr-vs-greenhouse), checked Dec 31, 2026.
//
// The page priced BambooHR at $99 a month and Greenhouse at $2,250 to $5,000. BambooHR
// publishes other prices, and Greenhouse publishes none. Payroll, benefits and time
// tracking are paid add-ons at BambooHR, not part of the plans. Team sizes, weeks to set
// up, hires a month and "20-50x" had no source from the makers.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BAMBOO_PRICING = "https://www.bamboohr.com/pricing";
const BAMBOO_ATS = "https://www.bamboohr.com/platform/applicant-tracking-system";
const BAMBOO_PAYROLL = "https://www.bamboohr.com/platform/payroll";
const BAMBOO_MOBILE = "https://www.bamboohr.com/platform/hr-data-and-reporting/mobile-app";
const GREENHOUSE_PRICING = "https://www.greenhouse.com/pricing";
const GREENHOUSE_DASHBOARD =
  "https://support.greenhouse.io/hc/en-us/articles/115003243886-Personalize-your-Greenhouse-Recruiting-dashboard";
const GREENHOUSE_ROLLOUT =
  "https://support.greenhouse.io/hc/en-us/articles/21216751399579-Rolling-out-Greenhouse-at-your-company";
const GREENHOUSE_BAMBOO = "https://support.greenhouse.io/hc/en-us/articles/201177624-BambooHR-integration";
const GREENHOUSE_ONBOARDING = "https://www.greenhouse.com/onboarding";

const BAMBOO_PRICE = "Core: $250 a month flat for up to 25 employees, or about $10 per employee a month above that";
const GREENHOUSE_PRICE = "No public price; Greenhouse gives a custom quote";
const BAMBOO_PAYROLL_TEXT = "Paid add-on, for US employees only";
const NOT_PART = "Not listed in its plans; you use a separate system";
const BAMBOO_HIRING = "Job posts, candidate emails and offer letters; 5, 25 or 50 open jobs, depending on the plan";
const GREENHOUSE_HIRING = "Interview kits, scorecards, sourcing, offers and hiring reports on every plan";

export const BAMBOOHR_VS_GREENHOUSE: Record<string, CompareContentOverride> = {
  "bamboohr-vs-greenhouse": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "BambooHR vs Greenhouse: HR Records or Hiring Software?",
    metaDescription:
      "BambooHR keeps employee records and includes basic hiring. Greenhouse is built for hiring only. What each one covers, how they price it, and using both.",
    shortAnswer:
      "BambooHR is a general HR program: it keeps employee records and time off, includes hiring, and sells payroll and benefits as add-ons for US employees. Greenhouse does one job, hiring, and goes deeper there, with interview kits, scorecards, sourcing and reports. BambooHR publishes its prices, and Greenhouse only gives a quote. The two also work together: Greenhouse can send a new hire's details to BambooHR.",
    verdict:
      "Choose BambooHR if you need one place for employee records, time off and a modest number of open jobs, and may want payroll from the same company in the United States. Choose Greenhouse if hiring is the problem to solve: many open jobs, several interviewers, and a wish to judge every candidate on the same questions. Greenhouse doesn't replace an HR system, so you still need something for employee records and payroll.",
    quickAnswerTldr:
      "BambooHR suits companies that want employee records, time off and basic hiring in one place. Greenhouse suits teams that hire often and want a structured interview process.",
    quickAnswerKeyFact:
      "BambooHR limits open jobs by plan: 5 on Core, 25 on Pro and 50 on Elite. Greenhouse is built only for hiring and publishes no prices.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They do different jobs. BambooHR covers employee records with hiring included, and Greenhouse covers hiring in more depth.",

    dropKeyDifferences: ["Deployment", "Typical Implementation Time"],
    keyDifferences: {
      "Primary Focus": {
        entityAValue: "Employee records, time off and hiring, with payroll and benefits as add-ons",
        entityBValue: "Hiring: job posts, interviews, offers and reports",
        winner: "tie",
      },
      "Starting Price (2026)": { label: "Starting Price", entityAValue: BAMBOO_PRICE, entityBValue: GREENHOUSE_PRICE, winner: "tie" },
      "Best-Fit Company Size": {
        label: "Plans",
        entityAValue: "Core, Pro and Elite; month to month or a longer term",
        entityBValue: "Core, Plus and Pro, chosen with its sales team",
        winner: "tie",
      },
      "Payroll & Benefits Management": {
        entityAValue: "Paid add-ons for US employees, in the same system as the employee records",
        entityBValue: NOT_PART,
        winner: "a",
      },
      "Recruiting & ATS Features": { label: "Hiring Features", entityAValue: BAMBOO_HIRING, entityBValue: GREENHOUSE_HIRING, winner: "b" },
    },

    keepAttributeSlugs: [
      "starting-monthly-cost",
      "payroll-paycheck-processing",
      "benefits-administration",
      "applicant-tracking-system-ats-sophistication",
      "interview-scheduling-coordination",
      "employee-self-service-portal",
      "time-attendance-tracking",
    ],
    attributeUnits: { "starting-monthly-cost": null },
    attributeNames: {
      "starting-monthly-cost": "Starting Price",
      "applicant-tracking-system-ats-sophistication": "Applicant Tracking",
      "employee-self-service-portal": "What Employees Can Do Themselves",
    },
    attributes: {
      "starting-monthly-cost": {
        BambooHR: { valueText: BAMBOO_PRICE, valueNumber: null, winner: false },
        Greenhouse: { valueText: GREENHOUSE_PRICE, valueNumber: null, winner: false },
      },
      "payroll-paycheck-processing": {
        BambooHR: { valueText: BAMBOO_PAYROLL_TEXT, winner: true },
        Greenhouse: { valueText: NOT_PART, winner: false },
      },
      "benefits-administration": {
        BambooHR: { valueText: "Paid add-on, for US employees only: enrollment, life events and links to insurers", winner: true },
        Greenhouse: { valueText: NOT_PART, winner: false },
      },
      "applicant-tracking-system-ats-sophistication": {
        BambooHR: { valueText: BAMBOO_HIRING, winner: false },
        Greenhouse: { valueText: GREENHOUSE_HIRING, winner: true },
      },
      "interview-scheduling-coordination": {
        BambooHR: { valueText: "Candidates pick from the times you offer, and confirmations go out by themselves", winner: false },
        Greenhouse: { valueText: "Scheduling rules and interviewer availability, on every plan", winner: false },
      },
      "employee-self-service-portal": {
        BambooHR: { valueText: "Ask for time off, sign documents and, depending on the plan, see pay stubs", winner: true },
        Greenhouse: { valueText: "Hiring only: see their interviews, open jobs inside the company and people they referred", winner: false },
      },
      "time-attendance-tracking": {
        BambooHR: { valueText: "Time off on every plan; tracking hours is a paid add-on", winner: true },
        Greenhouse: { valueText: NOT_PART, winner: false },
      },
    },

    entityText: {
      BambooHR: {
        shortDesc: "HR program for employee records, time off and hiring, with payroll, benefits and time tracking as add-ons",
        bestFor: "Companies that want one place for employee records and time off, and have a modest number of open jobs",
      },
      Greenhouse: {
        shortDesc: "Hiring software with interview plans, scorecards, sourcing, offers and reports",
        bestFor: "Teams that hire often, with several interviewers per job, and want every candidate judged the same way",
      },
    },
    prosCons: {
      BambooHR: {
        "Built-in payroll and benefits administration (no third-party payroll required)":
          "Payroll and benefits can be added for US employees, in the same system",
        "Lower total cost of ownership for small-to-mid-sized companies (starting at $99/month per employee)":
          "Prices are public: a flat $250 a month on Core for up to 25 employees",
        "Faster implementation and onboarding (2–4 weeks typical)": "Hiring is part of every plan, with offer letters that can be signed online",
        "Unified employee records and self-service portal reduce manual HR tasks":
          "Employees can ask for time off and sign documents themselves, on a phone too",
        "Strong time tracking and PTO management features": "Time off is managed on every plan",
        "Basic recruiting and ATS features compared to dedicated talent acquisition platforms":
          "Open jobs are limited: 5 on Core, 25 on Pro and 50 on Elite",
        "Limited advanced hiring workflows and interview coordination tools":
          "Payroll, benefits administration and time tracking each cost extra",
        "Not designed for high-volume enterprise recruiting environments":
          "Payroll and benefits administration are for US employees only",
      },
      Greenhouse: {
        "Industry-leading ATS with advanced interview scheduling, offer management, and hiring analytics":
          "Interview kits, scorecards, scheduling and hiring reports on every plan",
        "Customizable job workflows and multi-stage recruiting processes": "An interview plan for each job, so candidates get the same questions",
        "Strong integration ecosystem (Slack, LinkedIn, email, assessment tools)":
          "Can send a new hire's details to BambooHR",
        "Best-in-class reporting on recruiter productivity, time-to-hire, and candidate quality":
          "Links to business intelligence tools from the Plus plan",
        "Designed to scale for enterprise high-volume hiring":
          "The Pro plan is made for hiring across regions and business units",
        "Significantly higher cost ($2,250–$5,000+ per month) not viable for small teams":
          "No public price, so you need a sales call to compare costs",
        "Requires third-party payroll and HRIS integrations (adds complexity and vendor management)":
          "You still need another system for employee records and payroll",
        "Longer implementation timeline (4–8 weeks) increases time-to-value":
          "Works best once the team has agreed on interview plans and training, which takes time",
      },
    },
    faqAnswers: {
      "Can Greenhouse handle payroll and benefits, or do I need a separate system?":
        "You need a separate system. Greenhouse's plans cover hiring, and none of them lists payroll or benefits. It also has a product called Greenhouse Onboarding for a new hire's first tasks and paperwork, which is made to sync with your HR system.",
      "Is BambooHR good enough for recruiting if we have high hiring volume?":
        "Check the limit on open jobs first: 5 on Core, 25 on Pro and 50 on Elite. Within that, BambooHR posts to job boards, lets candidates pick an interview time and sends offer letters that can be signed online. If you have more open jobs, or want scorecards and interview kits for each job, look at Greenhouse.",
      "Which platform is better for a 200-person company?":
        "It depends on what is missing. If you have no system for employee records and time off, start with BambooHR: at its public price of about $10 per employee, Core comes to about $2,000 a month for 200 people, before volume discounts and add-ons. If you already have an HR system and hiring is the hard part, ask Greenhouse for a quote.",
      "How much does Greenhouse cost compared to BambooHR?":
        "Greenhouse publishes no prices. Its quote depends on the plan, how much you hire and how complex your company is. BambooHR publishes its prices. With up to 25 employees you pay a flat $250 a month for Core, $425 for Pro or $650 for Elite. Above that it is per employee a month: about $10 for Core, about $17 for Pro and $25 for Elite. Payroll, benefits administration and time tracking cost extra.",
      "Can I use BambooHR and Greenhouse together?":
        "Yes. When you mark a candidate as hired in Greenhouse, you can send their details to BambooHR, such as name, contact details, job title, department and start date. It goes one way, one person at a time, and is available on Greenhouse's Core, Plus and Pro plans.",
    },

    sources: [
      {
        claim:
          "BambooHR: flat monthly prices for up to 25 employees ($250, $425, $650), per-employee prices above that ($10 on the plan card and $10.25 in the FAQ for Core, $17 and $17.50 for Pro, $25 for Elite), open jobs per plan, and payroll, benefits and time tracking as add-ons",
        url: BAMBOO_PRICING,
      },
      { claim: "BambooHR: job boards, interview times that candidates pick, offer letters and electronic signatures", url: BAMBOO_ATS },
      { claim: "BambooHR: payroll for US-based employees", url: BAMBOO_PAYROLL },
      { claim: "BambooHR: time off requests, documents and pay stubs in the phone app", url: BAMBOO_MOBILE },
      { claim: "Greenhouse: custom pricing, and what Core, Plus and Pro include", url: GREENHOUSE_PRICING },
      { claim: "Greenhouse: what employees see on their dashboard", url: GREENHOUSE_DASHBOARD },
      { claim: "Greenhouse: interview plans, and what to agree on before launch", url: GREENHOUSE_ROLLOUT },
      { claim: "Greenhouse: sending a hired candidate to BambooHR, one way and one at a time", url: GREENHOUSE_BAMBOO },
      { claim: "Greenhouse Onboarding: tasks and paperwork for new hires", url: GREENHOUSE_ONBOARDING },
    ],
    retiredClaims: [
      "$99",
      "$119",
      "$2,250",
      "$5,000",
      "20-50x",
      "20–50x",
      "10x more",
      "50–1,000",
      "500+ employees",
      "2–4 weeks",
      "4–8 weeks",
      "50+ candidates",
      "Guidepoint",
      "Industry-leading",
      "Best-in-class",
    ],
  },
};
