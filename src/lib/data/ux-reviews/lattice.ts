import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, so this uses our
 * own drawing, based on Lattice's own help article about its home page.
 */
export const LATTICE_UX: UxProfile = {
  slug: "lattice",
  name: "Lattice",
  feel: "Focused: the home page lists your next meetings, tasks and goals, and you only see the tools your company turned on.",
  media: {
    kind: "drawing",
    drawing: "performance-home",
    alt: "Simple drawing of a home page with buttons for feedback and goals at the top, then upcoming meetings, a list of tasks and progress bars for goals",
    caption: "Our drawing of the layout, based on Lattice's own help article about its home page.",
    credit: { name: "Lattice Help: The home page", url: "https://help.lattice.com/en-us/articles/15178925-the-home-page" },
  },
  notes: {
    setup: {
      text: "An admin switches to the Admin page, which has its own sections for people, settings and each tool. There you add and invite people yourself, or connect the HR system that already holds your employee records.",
      sources: ["admins"],
    },
    learning: {
      text: "Employees see only the tools an admin has turned on, such as 1:1s, feedback, goals, reviews and surveys. Home shows quick buttons at the top, then upcoming meetings, tasks and the goals you own.",
      sources: ["employees", "home"],
    },
    daily: {
      text: "Most work is short: preparing a 1:1, giving feedback, updating a goal or writing a review from your task list. There is no free plan on the price page. Contracts are billed yearly and start at $4,000 a year.",
      sources: ["home", "pricing"],
    },
    phone: {
      text: "iPhone and Android, for 1:1s, feedback, updates, surveys, reviews and the employee directory. You can't set up a new 1:1 relationship or approve who reviews a colleague there, and the Company Overview is missing.",
      sources: ["mobile", "employees"],
    },
    accessibility: {
      text: "Lattice says it is partially compliant with WCAG 2.2, without naming a level. Full use by keyboard is a goal, not a claim. We found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    admins: { name: "Lattice Help: Navigate Lattice for admins", url: "https://help.lattice.com/en-us/articles/15178869-navigate-lattice-for-admins" },
    employees: {
      name: "Lattice Help: Navigate Lattice for employees",
      url: "https://help.lattice.com/en-us/articles/15178750-navigate-lattice-for-employees",
    },
    home: { name: "Lattice Help: The home page", url: "https://help.lattice.com/en-us/articles/15178925-the-home-page" },
    pricing: { name: "Lattice: Pricing", url: "https://lattice.com/pricing" },
    mobile: {
      name: "Lattice Help: The mobile app",
      url: "https://help.lattice.com/hc/en-us/articles/1500001257802-The-Lattice-Mobile-App",
    },
    accessibility: { name: "Lattice Help: Accessibility", url: "https://help.lattice.com/en-us/articles/15178424-accessibility-in-lattice" },
  },
  checkedOn: "2026-12-31",
};
