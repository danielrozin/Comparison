// Azure DevOps vs Jira (/compare/azure-devops-vs-jira), checked Dec 31, 2026.
//
// The page priced Jira Standard at $7.50 (it is $9.70 per user a month billed monthly for teams of up to 100, $8.48 at 300),
// gave market shares, setup hours and exact app counts with no source, said Jira
// is cloud-only with "legacy" servers (Data Center is no longer sold to new customers
// and ends on March 28, 2029), and presented TFVC as a normal choice (Microsoft is
// phasing it out of new projects). The Azure DevOps price of $6 is still right.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AZURE_PRICING = "https://azure.microsoft.com/en-us/pricing/details/devops/azure-devops-services/";
const AZURE_ACCESS =
  "https://learn.microsoft.com/en-us/azure/devops/organizations/billing/buy-basic-access-add-users?view=azure-devops";
const AZURE_OVERVIEW = "https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops?view=azure-devops";
const AZURE_BOARDS =
  "https://learn.microsoft.com/en-us/azure/devops/boards/get-started/what-is-azure-boards?view=azure-devops";
const AZURE_TFVC =
  "https://learn.microsoft.com/en-us/azure/devops/repos/tfvc/comparison-git-tfvc?view=azure-devops";
const AZURE_TFVC_NEW =
  "https://learn.microsoft.com/en-us/azure/devops/release-notes/roadmap/2024/no-tfvc-in-new-projects";
const AZURE_REPORTS = "https://learn.microsoft.com/en-us/azure/devops/report/dashboards/overview?view=azure-devops";
const JIRA_PRICING = "https://www.atlassian.com/software/jira/pricing";
const JIRA_DEV_TOOLS =
  "https://support.atlassian.com/jira-cloud-administration/docs/integrate-with-development-tools/";
const JIRA_AZURE = "https://support.atlassian.com/jira-cloud-administration/docs/integrate-azure-devops-with-jira/";
const JIRA_MOBILE = "https://www.atlassian.com/software/jira/guides/mobile-apps/overview";
const AZURE_PHONE =
  "https://learn.microsoft.com/en-us/azure/devops/project/navigation/mobile-work?view=azure-devops";
const JIRA_REPORTS =
  "https://support.atlassian.com/jira-software-cloud/docs/track-and-analyze-your-teams-work-with-reports/";
const JIRA_DATA_CENTER = "https://www.atlassian.com/licensing/data-center-end-of-life";

export const AZURE_DEVOPS_VS_JIRA: Record<string, CompareContentOverride> = {
  "azure-devops-vs-jira": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Azure DevOps and Jira: prices, free users, code and pipelines, sprint planning and integrations, and which one fits your team.",
    shortAnswer:
      "Azure DevOps puts planning, code, builds, tests and packages in one Microsoft product. The first five users are free, then the Basic plan is $6 per user a month. Jira covers planning and tracking only, and connects to the code tools you already use. It is free for up to 10 users, and Standard is $9.70 per user a month billed monthly for teams of up to 100. Pick Azure DevOps to keep everything in one place, and Jira if your code lives elsewhere.",
    verdict:
      "Choose Azure DevOps if you want code, pipelines and planning together at a lower price per person, above all if your team already works with Microsoft tools. Choose Jira if you mainly need backlogs, sprints and boards, want a wide choice of apps, or have up to 10 people and want to start free.",
    quickAnswerTldr:
      "Azure DevOps is the better pick if you want planning, code and pipelines in one product, at $6 per user a month after five free users. Jira is the better pick if you want planning alone, with thousands of apps and a free plan for up to 10 users.",
    quickAnswerKeyFact:
      "For 50 people, Azure DevOps costs $270 a month, because the first five users are free and the other 45 pay $6 each. Jira Standard at $9.70 comes to $485 a month billed monthly.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "They cover different ground: Azure DevOps includes code hosting and pipelines, and Jira plans the work and connects to other tools for those.",

    // Setup hours and market shares had no source.
    dropKeyDifferences: ["Setup Time for New Team (hours)", "Market Share Among Agile Teams"],
    keyDifferences: {
      "Core Pricing Model (per user/month)": {
        label: "First Paid Plan (per user a month)",
        entityAValue: "Basic: $6, after five free users",
        entityBValue: "Standard: $9.70, up to 100 users",
        winner: "a",
      },
      "Native Version Control Integration": {
        label: "Code Hosting",
        entityAValue: "Included: private Git repositories in Azure Repos",
        entityBValue: "Not included: connects to Bitbucket, GitHub or GitLab",
        winner: "a",
      },
      "Built-in CI/CD Pipeline Tools": {
        label: "Builds and Releases (CI/CD)",
        entityAValue: "Included: Azure Pipelines, with 1,800 free minutes a month",
        entityBValue: "Not included: shows builds and releases from connected tools",
        winner: "a",
      },
      "Third-Party Integrations Available": {
        label: "Apps and Extensions",
        entityAValue: "Hundreds of extensions in Microsoft's marketplace",
        entityBValue: "Thousands of apps and integrations, on every plan",
        winner: "b",
      },
      "Free Tier User Limit": {
        label: "Free Users",
        entityAValue: "5 users on Basic, plus free Stakeholders with limited functions",
        entityBValue: "10 users, with 2 GB of storage",
        winner: "b",
      },
    },

    // Repeats of the key differences, market share and setup hours stay out.
    keepAttributeSlugs: [
      "base-monthly-cost-per-user",
      "free-tier-user-seats",
      "available-integrations-extensions",
      "built-in-git-repository-support",
      "native-ci-cd-pipeline-tool",
      "cross-platform-version-control-support",
    ],
    attributeUnits: {
      "base-monthly-cost-per-user": null,
      "free-tier-user-seats": null,
      "available-integrations-extensions": null,
    },
    attributes: {
      "base-monthly-cost-per-user": {
        "Azure DevOps": { valueText: "$6 (Basic); $52 with Test Plans", valueNumber: 6, winner: true },
        Jira: { valueText: "$9.70 (Standard); $19.60 (Premium), up to 100 users", valueNumber: 9.7, winner: false },
      },
      "free-tier-user-seats": {
        "Azure DevOps": { valueText: "5 users", valueNumber: 5, winner: false },
        Jira: { valueText: "10 users", valueNumber: 10, winner: true },
      },
      "available-integrations-extensions": {
        "Azure DevOps": { valueText: "Hundreds", valueNumber: null, winner: false },
        Jira: { valueText: "Thousands", valueNumber: null, winner: true },
      },
      "built-in-git-repository-support": {
        "Azure DevOps": { valueText: "Yes, private Git repositories", winner: true },
        Jira: { valueText: "No, through connected tools", winner: false },
      },
      "native-ci-cd-pipeline-tool": {
        "Azure DevOps": { valueText: "Yes, Azure Pipelines", winner: true },
        Jira: { valueText: "No, through connected tools", winner: false },
      },
      "cross-platform-version-control-support": {
        "Azure DevOps": { valueText: "Azure Repos, and GitHub linked to Azure Boards", winner: false },
        Jira: { valueText: "Bitbucket, GitHub, GitLab and Azure DevOps", winner: false },
      },
    },

    entityText: {
      "Azure DevOps": {
        shortDesc: "Microsoft's set of tools for planning, code, builds and releases, tests and packages.",
        bestFor: "Teams that want code, pipelines and planning in one product, and organizations that already use Microsoft tools",
      },
      Jira: {
        shortDesc: "Atlassian's planning and issue tracking tool for software teams, with backlogs, boards and sprints.",
        bestFor: "Agile and Scrum teams that keep their code in another tool, and teams of up to 10 people that want to start free",
      },
    },
    prosCons: {
      "Azure DevOps": {
        "Integrated Git and TFVC version control with no external tools needed":
          "Private Git repositories are included, with pull requests and code reviews",
        "Native Azure Pipelines for CI/CD without plugin dependencies":
          "Azure Pipelines builds, tests and releases your code, with 1,800 free minutes a month",
        "Unified dashboard connecting code, builds, releases, and work items":
          "Work items can be linked to commits, branches and pull requests",
        "Lower per-user cost ($6/month basic tier) with generous free tier (5 users)":
          "$6 per user a month on Basic, and the first five users are free",
        "Seamless integration with Microsoft 365, Visual Studio, and Azure services":
          "Works with Visual Studio, VS Code and GitHub, and Visual Studio subscribers pay nothing extra",
        "Steeper learning curve due to feature complexity across multiple modules":
          "More to learn at the start: five tools, and four processes to choose from",
        "Significantly fewer third-party integrations (400+) compared to Jira ecosystem":
          "Fewer add-ons: Microsoft speaks of hundreds of extensions, Atlassian of thousands of apps",
        "UI can feel overwhelming for teams focused solely on agile project management":
          "No phone app from Microsoft: work items open in a phone's browser, where you can't create new ones",
      },
      Jira: {
        "Industry-leading 3,000+ integrations and extensions via Atlassian Marketplace":
          "Thousands of apps and integrations, available on every plan",
        "Faster onboarding (2-4 hours) for agile teams with intuitive sprint planning":
          "Backlog, boards and timeline are on every plan, including Free",
        "Best-in-class backlog and sprint board management with advanced issue workflows":
          "iPhone and Android apps for updates, comments and a look at boards and backlogs",
        "10-user free tier allowing larger teams to test before purchasing":
          "Free for up to 10 users, with 2 GB of storage",
        "Works seamlessly across Git platforms (GitHub, GitLab, Bitbucket, Azure Repos)":
          "Shows branches, commits and pull requests from the code tool you connect",
        "Requires external tools for version control, CI/CD, and testing; no native equivalents":
          "Code hosting and builds need another tool, such as Bitbucket, GitHub or GitLab",
        "Higher per-user costs if scaling team ($7.50/month standard) plus plugin expenses":
          "Costs more per person: Standard is $9.70 per user a month billed monthly for teams of up to 100, against $6 for Azure DevOps Basic",
        "Cloud-only modern versions; legacy on-premise users face continued licensing costs":
          "New customers can only buy the cloud version. Data Center, the self-hosted one, ends on March 28, 2029",
      },
    },
    faqAnswers: {
      "Can I use Jira and Azure DevOps together?":
        "Yes. Atlassian has its own guide to connecting Azure DevOps to Jira, so a team can plan in Jira and see builds and deployments from Azure DevOps there. You then pay for and look after two products, so this mostly makes sense when different teams already use each one.",
      "Which is cheaper for a 50-person development team?":
        "Azure DevOps. The first five users are free, so 50 people on Basic cost $270 a month (45 times $6). Jira Standard at $9.70 comes to $485 a month billed monthly, and Atlassian says yearly billing saves up to 17%. Remember that Azure DevOps includes code hosting and pipelines, while Jira needs another tool for those. Test Plans is separate: with it, Azure DevOps costs $52 per user a month.",
      "Is Jira or Azure DevOps better for remote teams?":
        "Both run in the browser and let people comment on and update the same work from anywhere. Jira is stronger on a phone, with iPhone and Android apps for updates, comments and boards. Azure DevOps has a phone view in the browser, but you can't create work items there. If the remote team also shares code and pipelines, Azure DevOps keeps them in one place.",
      "Can Azure DevOps replace Jira, or vice versa?":
        "Azure DevOps can replace Jira for planning: it has backlogs, boards, sprints and dashboards. You would give up Jira's wider choice of apps. Jira can't replace all of Azure DevOps, because it has no code hosting or pipelines of its own. You would connect it to tools such as Bitbucket, GitHub or GitLab.",
      "Which platform has better reporting and analytics?":
        "Both have the usual agile charts: burndown, velocity and cumulative flow. Azure DevOps also reports on your builds and tests, for example how often a pipeline passes and which tests fail most, and it can feed Power BI. Jira lets you build custom reports with seven or more chart types. Choose by whether you want to measure the planning alone or the code as well.",
    },

    sources: [
      {
        claim: "Azure DevOps: first 5 users free, then $6 per user a month; $52 with Test Plans; 1,800 free pipeline minutes",
        url: AZURE_PRICING,
      },
      { claim: "Azure DevOps: Basic access free for the first 5 users, free Stakeholders, nothing extra for Visual Studio subscribers", url: AZURE_ACCESS },
      { claim: "Azure DevOps: its five services, private Git repositories, hundreds of extensions", url: AZURE_OVERVIEW },
      { claim: "Azure Boards: backlogs, boards, sprints, and links to GitHub commits and pull requests", url: AZURE_BOARDS },
      { claim: "Azure Repos: Git is the default and TFVC gets no new features", url: AZURE_TFVC },
      { claim: "Azure Repos: TFVC is being phased out of new projects", url: AZURE_TFVC_NEW },
      { claim: "Azure DevOps: burndown, velocity, cumulative flow, pipeline and test reports, Power BI", url: AZURE_REPORTS },
      {
        claim:
          "Jira: Free for 10 users with 2 GB; Standard $9.70 and Premium $19.60 per user a month for up to 100 users, billed monthly; yearly billing saves up to 17%; thousands of apps; custom reports with 7+ chart types",
        url: JIRA_PRICING,
      },
      { claim: "Jira: connected code tools and what they show in Jira", url: JIRA_DEV_TOOLS },
      { claim: "Jira: the official app that connects Azure DevOps", url: JIRA_AZURE },
      { claim: "Jira: iPhone and Android apps", url: JIRA_MOBILE },
      { claim: "Azure DevOps: a phone view in the browser, no app, no new work items there", url: AZURE_PHONE },
      { claim: "Jira: burndown, velocity and cumulative flow reports", url: JIRA_REPORTS },
      { claim: "Jira Data Center: closed to new customers since March 30, 2026, ends on March 28, 2029", url: JIRA_DATA_CENTER },
    ],
    retiredClaims: [
      "$7.50",
      "$375",
      "$300/month",
      "$1.50/month",
      "37%",
      "18%",
      "2-4 hours",
      "8-12 hours",
      "3,000+",
      "400+",
      "TFVC built-in",
      "20% lower",
      "$50-200",
      "2025)",
    ],
  },
};
