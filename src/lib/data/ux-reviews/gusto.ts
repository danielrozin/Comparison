import type { UxProfile } from "./types";

/**
 * We found no page that clears pictures of the product for publication, so this uses our
 * own drawing, based on Gusto's own description of the Home page in its phone app.
 */
export const GUSTO_UX: UxProfile = {
  slug: "gusto",
  aliases: ["gusto-compliance"],
  name: "Gusto",
  feel: "Guided: it asks one question at a time, then puts what is left to do on the Home page.",
  media: {
    kind: "drawing",
    drawing: "payroll-home",
    alt: "Simple drawing of a payroll program's home page, with a list of tasks, a panel for payments in progress and a row of buttons for common actions",
    caption: "Our drawing of the layout, based on Gusto's own description of the Home page in its phone app.",
    credit: {
      name: "Gusto Help Center: Mobile app for employers",
      url: "https://support.gusto.com/article/250325122224097/gusto-mobile-app-employer-experience",
    },
  },
  notes: {
    setup: {
      text: "Setup starts with who you will pay, then asks for your address, federal tax details, bank account, pay speed and pay schedule. Gusto may ask for documents, and you can't run payroll until you answer. Employees set up their own accounts.",
      sources: ["onboarding"],
    },
    learning: {
      text: "The main idea is the payroll run: a pay period, a payday and the people in it. For staff paid by the hour, Gusto says to leave at least 4 business days between the end of the pay period and payday.",
      sources: ["onboarding"],
    },
    daily: {
      text: "Every plan has unlimited payroll runs and files federal, state and local payroll forms. Simple covers one state and basic time off. Paying staff in several states takes Plus. Time tracking comes with Plus, or as a paid add-on on Simple.",
      sources: ["plans"],
    },
    phone: {
      text: "iPhone and Android, in English only. Admins can run payroll and approve hours, time off and expenses, and Home shows tasks and payments in progress. Gusto points to the web browser for all of its features.",
      sources: ["mobile"],
    },
    accessibility: {
      text: "Gusto's statement names WCAG 2.1 AA as its standard and says it is still working to bring its web content into line, so it doesn't claim to be there. We found no public report.",
      sources: ["accessibility"],
    },
  },
  sources: {
    onboarding: {
      name: "Gusto Help Center: Onboarding guide for employers",
      url: "https://support.gusto.com/article/100758300100000/gusto-onboarding-guide-for-employers",
    },
    plans: {
      name: "Gusto Help Center: Understanding Gusto plans",
      url: "https://support.gusto.com/article/178093167290313/understanding-gusto-plans",
    },
    mobile: {
      name: "Gusto Help Center: Mobile app for employers",
      url: "https://support.gusto.com/article/250325122224097/gusto-mobile-app-employer-experience",
    },
    accessibility: { name: "Gusto: Accessibility statement", url: "https://gusto.com/legal/terms/accessibility" },
  },
  checkedOn: "2026-12-30",
};
