// Linear vs Shortcut (/compare/linear-vs-shortcut), checked Dec 31, 2026.
//
// The page priced Linear at $7 with no free plan (it is free up to 250 issues,
// and Basic is $10 billed yearly), Shortcut's paid plan at $5 a person (Team is
// $8.50 billed yearly), said Shortcut's GitHub integration cannot link pull
// requests (it links them and can move stories), and described a Shortcut phone
// app (its apps were closed in 2021). Onboarding days and team sizes had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const LINEAR_PRICING = "https://linear.app/pricing";
const LINEAR_GITHUB = "https://linear.app/integrations/github";
const LINEAR_AUTOMATIONS = "https://linear.app/docs/automations";
const LINEAR_APPS = "https://linear.app/docs/get-the-app";
const SHORTCUT_PRICING = "https://www.shortcut.com/pricing/";
const SHORTCUT_FAQ = "https://www.shortcut.com/faq/";
const SHORTCUT_GITHUB = "https://www.shortcut.com/help/integrations/github/";
const SHORTCUT_AUTOMATIONS = "https://www.shortcut.com/help/fields-and-features/automations/";
const SHORTCUT_AGENTS = "https://www.shortcut.com/help/agents/open-agents/";
const SHORTCUT_MOBILE = "https://shortcut.com/blog/evolving-our-mobile-experience";
const SHORTCUT_FACTS = "https://www.shortcut.com/llms.txt";

export const LINEAR_VS_SHORTCUT: Record<string, CompareContentOverride> = {
  "linear-vs-shortcut": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Linear and Shortcut: free plans, prices, GitHub integration, automation and phone use, and which one fits your software team.",
    shortAnswer:
      "Linear and Shortcut both track issues, sprints and roadmaps for software teams, and both connect to GitHub. Linear is free for any number of people up to 250 issues, and Basic is $10 per user a month billed yearly. Shortcut (formerly Clubhouse) is free for up to 10 users, and Team is $8.50 per user a month billed yearly. Linear has iPhone and Android apps, while Shortcut works in a phone's browser.",
    verdict:
      "Choose Linear if you want phone apps, GitHub issues that stay in sync both ways, and automations you set up yourself. Choose Shortcut if you have up to 10 people and want a free plan that isn't measured in issues, or if a lower price per person matters more than a phone app.",
    quickAnswerTldr:
      "Linear is the better pick if you need phone apps and two-way sync with GitHub issues. Shortcut is the better pick on price: it is free for up to 10 users, and Team is $8.50 per user a month billed yearly, against $10 for Linear Basic.",
    quickAnswerKeyFact:
      "The free plans stop at different points. Linear's has no limit on members but stops at 250 issues and 2 teams. Shortcut's stops at 10 users and 1 team.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on the team: Linear for phone apps, GitHub issue sync and automations, and Shortcut for a lower price and a free plan for up to 10 people.",

    // Onboarding days and team sizes had no source.
    dropKeyDifferences: ["Typical Onboarding Time", "Ideal Team Size"],
    keyDifferences: {
      "Primary Use Case": {
        entityAValue: "Issues, projects and roadmaps for software teams",
        entityBValue: "Stories, sprints and roadmaps for software teams",
        winner: "tie",
      },
      "GitHub Integration Depth": {
        entityAValue: "Links pull requests and commits, updates statuses, and syncs GitHub issues both ways",
        entityBValue: "Links branches, commits and pull requests, and can move stories when they change",
        winner: "a",
      },
      "Starting Price (2026)": {
        label: "First Paid Plan",
        entityAValue: "Basic: $10 per user a month billed yearly",
        entityBValue: "Team: $8.50 per user a month billed yearly",
        winner: "b",
      },
      "Custom Workflows": {
        label: "Automation",
        entityAValue: "Automations you set up, on a schedule or after an event, with up to 8 conditions",
        entityBValue: "Ready-made automations for epics, iterations and sub-tasks, from the Team plan",
        winner: "a",
      },
      "Mobile App Experience": {
        label: "Phone App",
        entityAValue: "iPhone and Android apps for issues, projects, initiatives and documents",
        entityBValue: "No app since 2021; it works in the phone's browser",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "base-monthly-price-per-user-",
      "github-integration-capability",
      "native-mobile-app",
      "custom-automation-rules",
      "api-webhook-support",
    ],
    attributeUnits: { "base-monthly-price-per-user-": null, "custom-automation-rules": null },
    attributes: {
      "base-monthly-price-per-user-": {
        Linear: { valueText: "Free up to 250 issues; Basic $10, Business $16, billed yearly", valueNumber: null, winner: false },
        Shortcut: {
          valueText: "Free up to 10 users; Team $8.50, Business $12, billed yearly ($10 and $16 billed monthly)",
          valueNumber: null,
          winner: true,
        },
      },
      "github-integration-capability": {
        Linear: { valueText: "Pull requests, commits and two-way issue sync", winner: true },
        Shortcut: { valueText: "Branches, commits and pull requests", winner: false },
      },
      "native-mobile-app": {
        Linear: { valueText: "Yes, iPhone and Android", winner: true },
        Shortcut: { valueText: "No, phone browser only", winner: false },
      },
      "custom-automation-rules": {
        Linear: { valueText: "Yes, with up to 8 conditions each; they use AI credits", winner: true },
        Shortcut: { valueText: "Ready-made ones from the Team plan; your own take code", winner: false },
      },
      "api-webhook-support": {
        Linear: { valueText: "API and webhooks on every plan", winner: false },
        Shortcut: { valueText: "REST API and webhooks", winner: false },
      },
    },

    entityText: {
      Linear: {
        shortDesc: "Issue tracker for software teams, with projects, roadmaps and phone apps.",
        bestFor: "Software teams that use GitHub, want to work from a phone too, and like keyboard shortcuts",
      },
      Shortcut: {
        shortDesc: "Issue tracker for software teams, formerly called Clubhouse, with sprints, roadmaps and docs.",
        bestFor: "Software teams of up to 10 people that want a free plan, and larger ones that want a lower price per person",
      },
    },
    prosCons: {
      Linear: {
        "Native bi-directional GitHub integration syncs commits, PRs, and branch data automatically":
          "Links pull requests and commits to issues, and syncs GitHub issues both ways",
        "Advanced custom workflow automation with conditional logic and state machines":
          "Automations run on a schedule or after an event, with up to eight conditions each",
        "Full-featured native mobile apps for iOS and Android with offline support":
          "iPhone and Android apps for issues, projects, initiatives and documents",
        "Keyboard-first interface optimized for developer speed and efficiency":
          "Most actions have a keyboard shortcut, such as C for a new issue",
        "Comprehensive API and webhooks for third-party integrations": "API and webhooks on every plan, including Free",
        "Requires 1-2 weeks of team onboarding and configuration":
          "The free plan stops at 250 issues and 2 teams",
        "Steeper learning curve for non-technical stakeholders":
          "Made for software teams, so other departments may find its terms unfamiliar",
        "Minimum team size of 5 for optimal value; pricier for very small teams":
          "Basic costs more than Shortcut Team: $10 against $8.50 per user a month, both billed yearly",
      },
      Shortcut: {
        "Onboards new teams in 1-3 days with minimal configuration required":
          "Team is $8.50 per user a month billed yearly, or $10 billed monthly",
        "Free tier available with core features for small teams":
          "Free for up to 10 users, with a board, roadmap, sprints and docs",
        "Intuitive UI requires no training; accessible to non-technical team members":
          "Few terms to learn: stories, epics, iterations and objectives",
        "Lightweight and fast; minimal setup overhead":
          "A new story shows up on the board as soon as you create it",
        "Transparent roadmap and frequent feature releases": "Regular updates: its public release notes had three entries in the first half of December 2026",
        "GitHub integration limited to basic webhooks; no bi-directional sync":
          "GitHub integration covers branches, commits and pull requests; we found no sync of GitHub issues in its help",
        "Limited automation capabilities compared to enterprise tools":
          "Ready-made automations start at the Team plan. For a rule of your own you build an agent, which takes code",
        "Mobile app offers read-only or limited functionality; desktop-focused":
          "No phone app since 2021: you use the phone's browser, without phone notifications",
      },
    },
    faqAnswers: {
      "Which tool is better for a small startup?":
        "Both have a free plan, so look at the limit you will hit first. Shortcut is free for up to 10 users and 1 team. Linear is free for any number of people, but stops at 250 issues and 2 teams. Shortcut also offers 12 months free to startups with fewer than 50 employees. Pick Linear if your team wants a phone app, because Shortcut has none.",
      "How does GitHub integration differ between the two?":
        "Both link commits, branches and pull requests to your work, and both can change its status when a pull request moves on. Linear also syncs GitHub issues both ways, including comments, status, labels and assignee. Shortcut's help describes no sync for GitHub issues.",
      "Can I use Shortcut on my phone effectively?":
        "Yes, but only in the phone's browser. Shortcut closed its iPhone and Android apps in 2021 and points people to the mobile web version, which has no phone notifications of its own. Linear has apps for iPhone and Android, where you can create issues and work with projects, initiatives and documents.",
      "Which tool has better automation capabilities?":
        "Linear. Its automations run on a schedule or after an event and can have up to eight conditions, though they use AI credits. From the Team plan, Shortcut has ready-made automations you switch on, such as finishing an epic when all its stories are done or moving unfinished stories to the next iteration. Its GitHub integration can also move stories when a pull request is opened, approved or merged. For rules of your own, Shortcut has Open Agents, but you have to build and run them yourself.",
      "What is the total cost comparison for a 10-person team?":
        "Both can be free for 10 people: Shortcut allows up to 10 users, and Linear any number of people up to 250 issues. On the first paid plans, 10 people cost $85 a month on Shortcut Team and $100 a month on Linear Basic, both billed yearly. Shortcut's monthly billing makes that $100.",
    },

    sources: [
      {
        claim:
          "Linear: Free with 250 issues, 2 teams and unlimited members; Basic $10 and Business $16 per user a month billed yearly; API and webhooks on every plan",
        url: LINEAR_PRICING,
      },
      { claim: "Linear: pull requests, commits and two-way sync of GitHub issues", url: LINEAR_GITHUB },
      { claim: "Linear: automations on a schedule or after an event, up to eight conditions, use of credits", url: LINEAR_AUTOMATIONS },
      { claim: "Linear: iPhone and Android apps and what they cover", url: LINEAR_APPS },
      {
        claim: "Shortcut: Free for 10 users and 1 team; Team $8.50 and Business $12 per user a month billed yearly; automations from Team; 12 months free for startups under 50 employees",
        url: SHORTCUT_PRICING,
      },
      { claim: "Shortcut: Team $10 and Business $16 per user a month billed monthly", url: SHORTCUT_FAQ },
      { claim: "Shortcut: links branches, commits and pull requests, and moves stories after GitHub events", url: SHORTCUT_GITHUB },
      { claim: "Shortcut: ready-made automations for epics, iterations and sub-tasks", url: SHORTCUT_AUTOMATIONS },
      { claim: "Shortcut: Open Agents act on changes, and you build and run them yourself", url: SHORTCUT_AGENTS },
      { claim: "Shortcut: iPhone and Android apps closed, mobile web instead", url: SHORTCUT_MOBILE },
      { claim: "Shortcut: formerly Clubhouse, renamed in 2021; REST API and MCP server", url: SHORTCUT_FACTS },
    ],
    retiredClaims: [
      "$7/user",
      "$7 per user",
      "$70/month",
      "$50/month",
      "1-3 day",
      "1–3 day",
      "7–14 days",
      "1-2 weeks",
      "15+",
      "2-20",
      "basic webhooks",
      "Webhook-based",
      "read-only",
      "freemium",
      "state machines",
      "cannot auto-link",
    ],
  },
};
