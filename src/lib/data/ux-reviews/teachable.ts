import type { UxProfile } from "./types";

/** Our own drawing, with a link to Teachable's own guide to creating a course. */
export const TEACHABLE_UX: UxProfile = {
  slug: "teachable",
  name: "Teachable",
  feel: "Guided: a step-by-step form starts each course, and you fill in lessons, price and sales page from there.",
  media: {
    kind: "drawing",
    drawing: "course-outline",
    alt: "Simple drawing of a course being built, with a menu on the left, sections that each hold a few lessons in the middle, and a publish button at the top right",
    caption: "Our drawing of the layout. Teachable describes the real screen in its own guide to creating a course.",
    credit: {
      name: "Teachable Help: Create and set up your course",
      url: "https://support.teachable.com/en/articles/11682451-create-and-set-up-your-course",
    },
  },
  notes: {
    setup: {
      text: "You start with a 7-day trial, as there is no free plan. The plus sign beside Products opens a guided form for a new course. You can let AI draft the outline, build it yourself, upload many files at once or copy another course.",
      sources: ["pricing", "create"],
    },
    learning: {
      text: "Your site is called a school, and what you sell is a product: a course, coaching or a download. A course is made of sections, which hold lessons. Lessons and the course are each published separately, so students see only what is ready.",
      sources: ["create", "plans"],
    },
    daily: {
      text: "You switch between a course's information, curriculum, prices and sales page. Only published courses, coaching and downloads count toward your plan's limit, which is 5 on Starter, 10 on Builder and 50 on Growth. Memberships and bundles don't count.",
      sources: ["create", "plans", "pricing"],
    },
    phone: {
      text: "The iPhone and Android apps are for students. The iPhone app shows courses only, not coaching, downloads or community, and lessons can be saved to watch offline. You can't manage your school in it, so you need a browser for that.",
      sources: ["ios", "pricing"],
    },
    accessibility: {
      text: "Teachable says it is partially conformant with WCAG 2.1 AA, which means some parts don't fully meet it. Its statement was last updated in October 2021 and says it was tested with Chrome and Safari and Apple's VoiceOver on a Mac.",
      sources: ["accessibility"],
    },
  },
  sources: {
    pricing: { name: "Teachable: Plans and pricing comparison", url: "https://teachable.com/pricing/comparison/" },
    create: {
      name: "Teachable Help: Create and set up your course",
      url: "https://support.teachable.com/en/articles/11682451-create-and-set-up-your-course",
    },
    plans: {
      name: "Teachable Help: What each plan includes",
      url: "https://support.teachable.com/en/articles/11682410-new-teachable-plans-in-june-2025",
    },
    ios: {
      name: "Teachable Help: The iOS app, a guide for creators",
      url: "https://support.teachable.com/en/articles/11682448-teachable-ios-app-guide-for-creators",
    },
    accessibility: { name: "Teachable: Accessibility statement", url: "https://www.teachable.com/legal/accessibility" },
  },
  checkedOn: "2026-12-26",
};
