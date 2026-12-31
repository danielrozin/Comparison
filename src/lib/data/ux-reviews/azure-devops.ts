import type { UxProfile } from "./types";

/**
 * We found no Microsoft page that clears pictures of Azure DevOps for publication, and
 * no current video we could confirm as Microsoft's own (31 December 2026). So this uses
 * our own drawing, with a link to Microsoft's page that shows the real screens.
 *
 * Microsoft's page of accessibility reports only links to a search page, where we
 * couldn't open a report for Azure DevOps.
 */
export const AZURE_DEVOPS_UX: UxProfile = {
  slug: "azure-devops",
  name: "Azure DevOps",
  feel: "Several tools in one: planning, code, builds, tests and packages each have their own section in one menu.",
  media: {
    kind: "drawing",
    drawing: "work-and-code-menu",
    alt: "Simple drawing of a window with a menu on the left that lists Boards, Repos, Pipelines, Test Plans and Artifacts, and a list of work items on the right",
    caption: "Our drawing of the layout. The real screens are on Microsoft's own page about Azure DevOps.",
    credit: {
      name: "Microsoft Learn: What is Azure DevOps?",
      url: "https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops?view=azure-devops",
    },
  },
  notes: {
    setup: {
      text: "You sign in with a Microsoft or GitHub account, create an organization and then a project. A Microsoft account goes through an Azure sign-up first. Then you invite people and choose how much each one can do.",
      sources: ["signUp"],
    },
    learning: {
      text: "Azure DevOps has five parts: Boards for planning, Repos for code, Pipelines for builds and releases, Test Plans, and Artifacts for packages. For planning you pick one of four processes, such as Agile or Scrum, which sets the kinds of work items you use.",
      sources: ["overview", "signUp"],
    },
    daily: {
      text: "You drag work items across a board or order them in a backlog, and can link them to code changes. The first five people get the Basic plan free. Stakeholders are free too, with limited functions.",
      sources: ["boards", "access"],
    },
    phone: {
      text: "Microsoft describes no app to download. A link in a notification email opens a phone view in the browser, where you can read, update and comment on work items. You can't create new ones there.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Microsoft publishes accessibility reports for its products, but we couldn't open one for Azure DevOps, so ask Microsoft if you need it. There are keyboard shortcuts for boards, code and work items, and pressing ? lists them.",
      sources: ["reports", "keyboard"],
    },
  },
  sources: {
    signUp: {
      name: "Microsoft Learn: Sign up for Azure Boards",
      url: "https://learn.microsoft.com/en-us/azure/devops/boards/get-started/sign-up-invite-teammates?view=azure-devops",
    },
    overview: {
      name: "Microsoft Learn: What is Azure DevOps?",
      url: "https://learn.microsoft.com/en-us/azure/devops/user-guide/what-is-azure-devops?view=azure-devops",
    },
    boards: {
      name: "Microsoft Learn: What is Azure Boards?",
      url: "https://learn.microsoft.com/en-us/azure/devops/boards/get-started/what-is-azure-boards?view=azure-devops",
    },
    access: {
      name: "Microsoft Learn: Manage paid access for users",
      url: "https://learn.microsoft.com/en-us/azure/devops/organizations/billing/buy-basic-access-add-users?view=azure-devops",
    },
    phone: {
      name: "Microsoft Learn: Work items in a mobile browser",
      url: "https://learn.microsoft.com/en-us/azure/devops/project/navigation/mobile-work?view=azure-devops",
    },
    reports: {
      name: "Microsoft: Accessibility conformance reports",
      url: "https://www.microsoft.com/en-us/accessibility/conformance-reports",
    },
    keyboard: {
      name: "Microsoft Learn: Keyboard shortcuts",
      url: "https://learn.microsoft.com/en-us/azure/devops/project/navigation/keyboard-shortcuts?view=azure-devops",
    },
  },
  checkedOn: "2026-12-04",
};
