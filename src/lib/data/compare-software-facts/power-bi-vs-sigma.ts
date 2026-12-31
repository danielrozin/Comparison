// Power BI vs Sigma (/compare/power-bi-vs-sigma), checked Dec 31, 2026.
//
// The page priced Power BI Pro at $10 (it is $14, billed yearly) and Sigma at $15 and $30
// (Sigma publishes no prices in its help and sends you to its sales team). It said people
// without DAX cannot build Power BI reports (you can tick fields and pick a chart, also with
// a free license), and that Sigma connects to nothing of Microsoft's (it exports to Teams and
// SharePoint and reads Azure SQL and SQL Server). Market share, setup hours, weeks of
// learning and "50% faster" claims had no source from either maker and are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const PBI_PRICING = "https://www.microsoft.com/en-us/microsoft-fabric/features/power-bi/pricing";
const PBI_DESKTOP = "https://learn.microsoft.com/en-us/power-bi/fundamentals/desktop-getting-started";
const PBI_SERVICE = "https://learn.microsoft.com/en-us/power-bi/fundamentals/service-get-started";
const PBI_COPILOT = "https://learn.microsoft.com/en-us/power-bi/create-reports/copilot-introduction";
const PBI_MOBILE = "https://learn.microsoft.com/en-us/power-bi/explore-reports/mobile/mobile-apps-for-mobile-devices";
const PBI_OFFLINE = "https://learn.microsoft.com/en-us/power-bi/explore-reports/mobile/mobile-apps-offline-data";
const SIGMA_LICENSES = "https://help.sigmacomputing.com/docs/account-type-and-license-overview";
const SIGMA_FUNDAMENTALS = "https://quickstarts.sigmacomputing.com/guide/fundamentals_1_getting_around_v3/index.html";
const SIGMA_PLATFORMS = "https://help.sigmacomputing.com/docs/region-warehouse-and-feature-support";
const SIGMA_AI = "https://help.sigmacomputing.com/docs/manage-external-ai-integrations";
const SIGMA_MICROSOFT = "https://help.sigmacomputing.com/docs/manage-microsoft-integration";
const SIGMA_TRIAL = "https://help.sigmacomputing.com/docs/start-your-sigma-trial";
const SIGMA_LAYOUTS = "https://help.sigmacomputing.com/docs/design-workbook-layouts";

export const POWER_BI_VS_SIGMA: Record<string, CompareContentOverride> = {
  "power-bi-vs-sigma": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Power BI vs Sigma 2026: Price, Ease of Use, Data",
    metaDescription:
      "Compare Power BI and Sigma: licenses and prices, where your data sits, who can build reports, phone use and AI, and which one fits your team.",
    shortAnswer:
      "Power BI and Sigma both turn company data into charts and reports. Power BI is Microsoft's: you can build reports for free, and sharing them takes Power BI Pro at $14 per user a month billed yearly. Sigma works in a web browser, looks like a spreadsheet and queries your own data warehouse live, but we found no public price in its help. Power BI suits teams that use Microsoft products and want a known price. Sigma suits teams whose data already sits in a platform such as Snowflake, BigQuery or Databricks.",
    verdict:
      "Choose Power BI if you use Microsoft products, want to start with Excel files, or need phone apps. Choose Sigma if your company already has a cloud data warehouse, and the people asking the questions are more at home with tables and formulas than with report design. Before you decide on Sigma, ask it for a quote: what you pay depends on how many people build workbooks and how many only view them.",
    quickAnswerTldr:
      "Power BI is the better pick for a known, low price and for Microsoft users: Pro is $14 per user a month billed yearly. Sigma is the better pick if your data is in a cloud warehouse and your team thinks in spreadsheets.",
    quickAnswerKeyFact:
      "Building reports in Power BI is free, and sharing them takes a paid license. In Sigma, making workbooks takes a Build license, the highest of its four levels.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on where your data is: Power BI for Excel files, Microsoft products and a public price, and Sigma for a cloud data warehouse and a spreadsheet way of working.",

    keyDifferences: {
      "Starting Price Per User Per Month": {
        label: "Price per User",
        entityAValue: "Pro: $14 a month billed yearly; free if you work alone",
        entityBValue: "No public price found; Sigma sends you to its sales team",
        winner: "tie",
      },
      "Data Model Approach": {
        label: "Where the Data Sits",
        entityAValue: "Usually loaded into Power BI and refreshed up to 8 times a day on Pro; some sources can be queried live",
        entityBValue: "Stays in your own data platform and is queried live",
        winner: "tie",
      },
      "Microsoft Ecosystem Integration": {
        label: "Working With Microsoft Products",
        entityAValue: "Microsoft's own product: loads Excel files, and Pro is part of Microsoft 365 E5",
        entityBValue: "Exports to Teams and SharePoint, and reads Azure SQL Database and SQL Server",
        winner: "a",
      },
      "Spreadsheet-Like Interface": {
        label: "How You Build",
        entityAValue: "Tick data fields, pick a chart type, and arrange charts on a report page",
        entityBValue: "Add tables and charts to a workbook, and type calculations in a formula bar",
        winner: "tie",
      },
      "Learning Curve for Business Users": {
        label: "What You Need to Start",
        entityAValue: "A Windows computer or a web browser, and a file such as an Excel sheet",
        entityBValue: "A web browser, and a connection to a data platform such as Snowflake or BigQuery",
        winner: "a",
      },
      "Mobile App Performance": {
        label: "Phone",
        entityAValue: "Apps for iPhone, iPad and Android, with some reports readable offline",
        entityBValue: "Phone browser, with a separate phone layout if the builder makes one",
        winner: "a",
      },
      "Self-Service Analytics Barrier to Entry": {
        label: "Who Can Build",
        entityAValue: "Anyone with a free license; sharing takes Pro or Premium Per User",
        entityBValue: "People with a Build license; other licenses work from existing workbooks",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "starter-plan-cost-per-user-per-month",
      "professional-license-cost-per-user-per-month",
      "microsoft-ecosystem-native-connectors",
      "mobile-report-consumption-optimization",
      "ai-provider-flexibility",
    ],
    attributeNames: {
      "starter-plan-cost-per-user-per-month": "Price per user",
      "professional-license-cost-per-user-per-month": "Higher licenses",
      "microsoft-ecosystem-native-connectors": "Microsoft products",
      "mobile-report-consumption-optimization": "On a phone",
      "ai-provider-flexibility": "AI",
    },
    attributeUnits: {
      "starter-plan-cost-per-user-per-month": null,
      "professional-license-cost-per-user-per-month": null,
      "microsoft-ecosystem-native-connectors": null,
      "mobile-report-consumption-optimization": null,
      "ai-provider-flexibility": null,
    },
    attributes: {
      "starter-plan-cost-per-user-per-month": {
        "Microsoft Power BI": { valueText: "Pro: $14 per user a month, billed yearly", valueNumber: null, winner: false },
        Sigma: { valueText: "No public price found for any of its four licenses", valueNumber: null, winner: false },
      },
      "professional-license-cost-per-user-per-month": {
        "Microsoft Power BI": {
          valueText: "Premium Per User: $24 per user a month, billed yearly, for models up to 100 GB (1 GB on Pro) and 48 refreshes a day",
          valueNumber: null,
          winner: false,
        },
        Sigma: {
          valueText: "Act to edit input tables, Analyze to explore further, Build to make workbooks",
          valueNumber: null,
          winner: false,
        },
      },
      "microsoft-ecosystem-native-connectors": {
        "Microsoft Power BI": {
          valueText: "Loads Excel files; Pro is included in Microsoft 365 E5 and Office 365 E5",
          valueNumber: null,
          winner: true,
        },
        Sigma: {
          valueText: "Exports to Teams and SharePoint; reads Azure SQL Database and SQL Server",
          valueNumber: null,
          winner: false,
        },
      },
      "mobile-report-consumption-optimization": {
        "Microsoft Power BI": { valueText: "iPhone, iPad and Android apps for viewing and filtering", winner: true },
        Sigma: { valueText: "Phone browser; workbooks adapt to small screens", winner: false },
      },
      "ai-provider-flexibility": {
        "Microsoft Power BI": {
          valueText: "Copilot, only with paid Fabric capacity (F2 or higher) or Premium capacity (P1 or higher)",
          winner: false,
        },
        Sigma: {
          valueText: "Works with a provider your company sets up, such as OpenAI, Azure OpenAI, Google Gemini, Anthropic or Amazon Bedrock",
          winner: true,
        },
      },
    },

    entityText: {
      "Microsoft Power BI": {
        shortDesc: "Microsoft's tool for charts and reports, with a free Windows program, a web version and phone apps.",
        bestFor: "Teams that use Microsoft products, start from Excel files or databases, and want a public price per person",
      },
      Sigma: {
        shortDesc: "Browser-based data analysis tool that looks like a spreadsheet and queries your own data warehouse live.",
        bestFor: "Companies with a cloud data warehouse whose teams want to explore data with tables and formulas",
      },
    },
    prosCons: {
      "Microsoft Power BI": {
        "Starting at $10/user/month, lowest entry cost among premium BI tools (2026)":
          "Public prices: Pro is $14 and Premium Per User $24 per user a month, billed yearly",
        "Seamless integration with Azure, Excel, Dynamics 365, and Microsoft 365 applications":
          "Loads Excel files, and Pro is included in Microsoft 365 E5",
        "Advanced DAX formula engine for complex calculations and sophisticated data modeling":
          "DAX, a formula language made for data, handles advanced calculations",
        "Optimized mobile app with offline capability and phone-optimized report layouts":
          "Phone apps with a layout for small screens and offline reading of many reports you have opened before",
        "Largest enterprise adoption and community (40%+ market share in 2025), extensive documentation":
          "Building reports is free, in the Windows program or in a browser",
        "Steep learning curve requiring Power Query and DAX expertise; self-service analytics blocked for non-technical users":
          "Cleaning up data and advanced calculations mean learning Power Query and DAX",
        "Slower iterative development for semantic modeling; row/column-level editing constraints compared to spreadsheet tools":
          "Copilot needs paid Fabric or Premium capacity: a Pro or Premium Per User license isn't enough",
      },
      Sigma: {
        "Native spreadsheet interface eliminates steep formula language learning; business users build reports without SQL or DAX":
          "Tables and a formula bar will feel familiar to people who use spreadsheets",
        "Direct cloud query architecture removes semantic model bottleneck; real-time insights without extract/load cycles":
          "Queries your data platform live, so figures are as fresh as the data there",
        "Superior ease of use for self-service analytics; row-and-column editing with live drill-down without data engineer handoff":
          "People can type data into input tables, on platforms that support it, such as Snowflake",
        "Flexible external AI integrations including Anthropic (2026), enabling custom LLM-powered insights":
          "Your company chooses the AI provider, such as OpenAI, Google Gemini or Anthropic",
        "Low barrier to entry for analyst-led organizations without legacy BI infrastructure":
          "Nothing to install, with a 7-day trial and a free public version for data that isn't sensitive",
        "Starting at $15/user/month, 50% higher entry cost than Power BI (2026)":
          "No public price in its help: you have to ask for a quote",
        "Limited native integration with Microsoft ecosystem; weaker mobile-first consumption experience vs. Power BI":
          "Needs a supported data platform for your own data, and we found no phone app in its help",
      },
    },
    faqAnswers: {
      "Which is cheaper for a 50-person analytics team?":
        "Only Power BI lets you work it out in advance. For 50 people, Pro comes to $700 a month and Premium Per User to $1,200 a month, both billed yearly. People who only view shared reports usually need a license too. Companies with Microsoft 365 E5 already have Pro. We found no public prices for Sigma, so ask for a quote and say how many people will build workbooks and how many will only view them. Count the cost of the data warehouse too, because Sigma runs its queries there.",
      "Can business users build reports without a data engineer in each tool?":
        "Yes, in both, once the data is there. In Power BI you can load an Excel file, tick fields and choose a chart without writing a formula. Cleaning up messy data or adding advanced calculations means learning Power Query and DAX. In Sigma you add tables and charts and type formulas, but somebody first has to connect your data platform, and you need a Build license to make a workbook.",
      "Which integrates better with Microsoft products?":
        "Power BI, because it is Microsoft's own. It loads Excel files, and Pro is included in Microsoft 365 E5. Sigma can export to Microsoft Teams and SharePoint once an administrator sets that up, and it can read Azure SQL Database and SQL Server.",
      "What's the learning curve difference?":
        "It depends on what you know. If you work in spreadsheets, Sigma's tables and formula bar will look familiar. In Power BI the first charts are quick to make, but you need to learn what a semantic model, a report and a dashboard are, and later Power Query and DAX. Neither maker says how long learning takes.",
      "Which is better for real-time dashboards?":
        "Sigma queries your data platform live, so what you see is as fresh as the data there. Power BI usually works on loaded data, refreshed up to 8 times a day on Pro and 48 on Premium Per User. It can also query some sources live, but those reports aren't kept for offline reading in the phone app.",
    },

    sources: [
      {
        claim:
          "Power BI: Pro $14 and Premium Per User $24 per user a month billed yearly; free account without sharing; 1 GB and 100 GB models; 8 and 48 refreshes a day; Pro included in Microsoft 365 E5",
        url: PBI_PRICING,
      },
      { claim: "Power BI: free Windows program, Excel import, fields and chart panes, Power Query Editor", url: PBI_DESKTOP },
      { claim: "Power BI: reports in the browser with a free license, Pro or Premium Per User to share", url: PBI_SERVICE },
      { claim: "Power BI: Copilot needs Fabric capacity F2 or Premium P1 and higher; writes DAX", url: PBI_COPILOT },
      { claim: "Power BI: iPhone, iPad and Android apps", url: PBI_MOBILE },
      { claim: "Power BI: what can be read offline, and live reports that can't", url: PBI_OFFLINE },
      { claim: "Sigma: View, Act, Analyze and Build licenses, and no prices", url: SIGMA_LICENSES },
      { claim: "Sigma: workbooks, elements, formula bar and live data", url: SIGMA_FUNDAMENTALS },
      { claim: "Sigma: supported data platforms and input tables", url: SIGMA_PLATFORMS },
      { claim: "Sigma: AI providers", url: SIGMA_AI },
      { claim: "Sigma: export to Microsoft Teams and SharePoint", url: SIGMA_MICROSOFT },
      { claim: "Sigma: 7-day free trial with sample data", url: SIGMA_TRIAL },
      { claim: "Sigma: phone layouts", url: SIGMA_LAYOUTS },
    ],
    retiredClaims: [
      "$10/user",
      "$10 (2026)",
      "$15/user",
      "$15 (2026)",
      "$30",
      "40%+",
      "8–12%",
      "50% faster",
      "50% lower",
      "3x faster",
      "60+ hours",
      "40–80 hours",
      "16–24 hours",
      "4–8 weeks",
      "1–2 weeks",
      "sub-second",
      "no native Microsoft",
    ],
  },
};
