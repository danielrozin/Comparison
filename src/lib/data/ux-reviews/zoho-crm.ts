import type { UxProfile } from "./types";

/**
 * Zoho CRM, the sales app, not Zoho the company or its Zoho One bundle. We found no page
 * where Zoho clears pictures of its products for publication, and we could not confirm a
 * video as Zoho's own. So this uses our own drawing, with a link to Zoho's own guide to
 * the screen. The help pages describe the newer screen, which Zoho calls the Nextgen UI.
 */
export const ZOHO_CRM_UX: UxProfile = {
  slug: "zoho-crm",
  aliases: ["zoho"],
  name: "Zoho CRM",
  feel: "One long menu: leads, contacts, deals and the rest sit in a sidebar, and your work opens beside it.",
  media: {
    kind: "drawing",
    drawing: "crm-sidebar-records",
    alt: "Simple drawing of a sales tool with a sidebar of folders on the left and a table of people and deals beside it",
    caption: "Our drawing of the layout. Zoho shows the real screen in its own guide.",
    credit: {
      name: "Zoho CRM Help: Navigating the Nextgen UI",
      url: "https://help.zoho.com/portal/en/kb/crm/using-crm-for-everyone/zoho-crm-next-gen-ui/articles/navigating-the-zoho-crm-interface",
    },
  },
  notes: {
    setup: {
      text: "An administrator sets up the account and sends you an invitation by email. After signing in you land on the Home tab, and you connect your mailbox in the settings. The fields you see depend on how the administrator set things up.",
      sources: ["firstDay"],
    },
    learning: {
      text: "Records are sorted into modules. A lead is someone who has shown interest. Once they look serious, you convert the lead into a contact (the person), an account (their company) and a deal (the possible sale).",
      sources: ["account"],
    },
    daily: {
      text: "A sidebar holds your modules, in folders, and the main area shows the one you picked as a list, a Kanban board, a timeline and more. The free edition is for up to 3 users and 5,000 records, and has no sales forecasts.",
      sources: ["interface", "account", "features"],
    },
    phone: {
      text: "iPhone and Android. You can update deals, plan visits, and change records without a connection and sync later. A separate Zoho app scans business cards into contacts. Another one, Zoho CRM Analytics, is made for dashboards and reports.",
      sources: ["phone"],
    },
    accessibility: {
      text: "Zoho says the CRM complies with WCAG 2.2 AA. Its settings include text size, spacing, less motion and keyboard shortcuts, and it works with other makers' screen readers. We found no public report behind that statement.",
      sources: ["accessibility"],
    },
  },
  sources: {
    firstDay: {
      name: "Zoho CRM Help: Your first day as a CRM user",
      url: "https://help.zoho.com/portal/en/kb/crm/getting-started/articles/your-first-day-as-a-crm-user",
    },
    account: {
      name: "Zoho CRM Help: Understand your CRM account",
      url: "https://help.zoho.com/portal/en/kb/crm/crm-reference/introduction-to-zoho-crm/articles/understand-crm-account",
    },
    interface: {
      name: "Zoho CRM Help: Navigating the Nextgen UI",
      url: "https://help.zoho.com/portal/en/kb/crm/using-crm-for-everyone/zoho-crm-next-gen-ui/articles/navigating-the-zoho-crm-interface",
    },
    features: { name: "Zoho CRM: Features by edition", url: "https://www.zoho.com/crm/complete-feature-list.html" },
    phone: { name: "Zoho CRM: Mobile app", url: "https://www.zoho.com/crm/mobility.html" },
    accessibility: {
      name: "Zoho CRM Help: Accessibility controls",
      url: "https://help.zoho.com/portal/en/kb/crm/organization-settings/personal-settings/articles/enabling-accessibility-controls",
    },
  },
  checkedOn: "2026-10-22",
};
