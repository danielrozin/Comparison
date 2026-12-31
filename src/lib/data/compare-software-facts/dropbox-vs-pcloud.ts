// Dropbox vs pCloud (/compare/dropbox-vs-pcloud), checked Dec 31, 2026.
//
// The page said that pCloud encrypts everything so that only you can read it. That covers
// only files put in its Crypto folder, a paid extra that the lifetime plans don't include.
// It said pCloud has no document editor (pCloud Docs edits Office files with other people),
// that the free plan has 10 GB (it starts at 2 GB), and that 500 GB for life costs $199
// (it is $219). Dropbox's "3TB maximum" and 180 days were on the wrong plans. App counts
// (500+, 50+), app store ratings and "2.2 billion active files" had no source: they are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const DROPBOX_PLANS = "https://www.dropbox.com/buy";
const DROPBOX_MONTHLY = "https://www.dropbox.com/plans?billing=monthly";
const DROPBOX_INDIVIDUAL = "https://www.dropbox.com/individual";
const DROPBOX_HISTORY = "https://help.dropbox.com/en-us/delete-restore/version-history-overview";
const DROPBOX_E2E = "https://help.dropbox.com/security/encrypted-team-folders";
const DROPBOX_OFFICE = "https://help.dropbox.com/view-edit/collaborate-on-microsoft-office";
const DROPBOX_ONLINE_ONLY = "https://help.dropbox.com/sync/make-files-online-only";
const PCLOUD_PRICES = "https://www.pcloud.com/cloud-storage-pricing-plans";
const PCLOUD_LIFETIME = "https://help.pcloud.com/article/subscriptions-types-management";
const PCLOUD_ENCRYPTION = "https://www.pcloud.com/encrypted-cloud-storage";
const PCLOUD_PLANS = "https://help.pcloud.com/article/plan-details";
const PCLOUD_HISTORY = "https://help.pcloud.com/article/file-recovery-and-history";
const PCLOUD_DOCS = "https://help.pcloud.com/article/pcloud-docs-the-new-document-editor-in-pcloud";
const PCLOUD_DRIVE = "https://help.pcloud.com/article/pcloud-drive-vs-pcloud-sync";

const DROPBOX_ENCRYPTION = "Encrypted, but not end to end; end-to-end encrypted team folders need Advanced";
const PCLOUD_ENCRYPTION_TEXT =
  "Files in the Crypto folder are encrypted on your device, and only you hold the key; a paid extra";

export const DROPBOX_VS_PCLOUD: Record<string, CompareContentOverride> = {
  "dropbox-vs-pcloud": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Dropbox or pCloud? Prices, one-time lifetime plans, private encryption, free storage and file history compared, with what costs extra.",
    shortAnswer:
      "pCloud is the one to pick if you would rather pay once: its 2 TB lifetime plan costs $499, and Dropbox has no such plan. Paid by the year, 2 TB for one person costs $99.99 at pCloud and $119.88 at Dropbox. pCloud can also encrypt files so that only you can open them, but only those in its Crypto folder, and that is a paid extra. Dropbox suits teams that edit Office files together with Microsoft's own apps.",
    verdict:
      "Choose pCloud if you want to stop paying a subscription, or want a private folder that only you can unlock. At $499, its 2 TB lifetime plan costs about as much as four years and two months of Dropbox Plus. Add $49.99 a year, or $150 once, for the Crypto folder. Choose Dropbox if you work in a team: Standard, at $15 per user a month billed yearly, starts at 3 TB, keeps deleted files for 180 days, and lets people edit Word, Excel and PowerPoint files together.",
    quickAnswerTldr:
      "pCloud sells 2 TB for a one-time $499 and has an optional folder that only you can unlock. Dropbox works by subscription, and suits teams that edit Office files together.",
    quickAnswerKeyFact:
      "2 TB for one person costs $99.99 a year or $499 once at pCloud, and $9.99 a month billed yearly ($119.88) at Dropbox.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "pCloud costs less for one person and can be paid for once. Dropbox is the closer fit for teams that work in Microsoft's Office apps.",

    dropKeyDifferences: ["Mobile App Rating"],
    keyDifferences: {
      "Storage Plans": {
        label: "Ways to Pay",
        entityAValue: "Subscription only: Plus has 2 TB for one person at $9.99 a month billed yearly, or $11.99 month to month",
        entityBValue: "Subscription or one payment: 2 TB at $99.99 a year, $9.99 a month or $499 once",
        winner: "b",
      },
      "Encryption Method": {
        label: "Private Encryption",
        entityAValue: DROPBOX_ENCRYPTION,
        entityBValue: PCLOUD_ENCRYPTION_TEXT,
        winner: "b",
      },
      "Team Collaboration Features": {
        label: "Working on Office Files Together",
        entityAValue: "With Microsoft's own apps, on Standard and higher",
        entityBValue: "In pCloud's own editor, pCloud Docs, on its new plans",
        winner: "tie",
      },
      "Maximum Storage Per Account": {
        label: "Most Storage for One Person",
        entityAValue: "2 TB on Plus; Standard, which one person can also buy, starts at 3 TB",
        entityBValue: "10 TB on Ultra",
        winner: "b",
      },
      "Native Apps & Integrations": {
        label: "Free Storage",
        entityAValue: "2 GB",
        entityBValue: "2 GB at first, up to 10 GB once you finish a tutorial or invite friends",
        winner: "b",
      },
      "File Recovery Window": {
        label: "How Long Deleted Files and Old Versions Are Kept",
        entityAValue: "30 days on Basic and Plus, 180 on Standard, 365 on Advanced",
        entityBValue: "30 days on the free plan. Paid plans: 60 by its help page, 30 by its pricing page. 365 with a paid extra",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "basic-free-storage",
      "monthly-plan-cost-2tb-",
      "lifetime-plan-cost-2tb-equivalent-",
      "maximum-storage-tier",
      "encryption-type",
    ],
    attributeUnits: { "basic-free-storage": null, "maximum-storage-tier": null },
    attributes: {
      "basic-free-storage": {
        Dropbox: { valueText: "2 GB", valueNumber: null, winner: false },
        pCloud: { valueText: "2 GB at first, up to 10 GB once you finish a tutorial or invite friends", valueNumber: null, winner: true },
      },
      "monthly-plan-cost-2tb-": {
        Dropbox: { valueText: "$11.99 month to month, or $9.99 a month billed yearly ($119.88)", valueNumber: 11.99, winner: false },
        pCloud: { valueText: "$9.99 month to month, or $99.99 billed yearly", valueNumber: 9.99, winner: true },
      },
      "lifetime-plan-cost-2tb-equivalent-": {
        Dropbox: { valueText: "Not offered", valueNumber: null, winner: false },
        pCloud: { valueText: "$499 once", valueNumber: 499, winner: true },
      },
      "maximum-storage-tier": {
        Dropbox: { valueText: "2 TB on Plus; Standard starts at 3 TB", valueNumber: null, winner: false },
        pCloud: { valueText: "10 TB on Ultra", valueNumber: null, winner: true },
      },
      "encryption-type": {
        Dropbox: { valueText: DROPBOX_ENCRYPTION, winner: false },
        pCloud: { valueText: PCLOUD_ENCRYPTION_TEXT, winner: true },
      },
    },

    entityText: {
      Dropbox: {
        shortDesc: "Online storage that keeps a folder in sync across your computers, phone and the web.",
        bestFor: "Teams, and people who edit Word, Excel and PowerPoint files together.",
      },
      pCloud: {
        shortDesc: "Online storage that you can pay for once, with an optional folder only you can unlock.",
        bestFor: "People who want to pay once, or who want a private folder for some of their files.",
      },
    },
    prosCons: {
      Dropbox: {
        "500+ app integrations across Slack, Microsoft 365, Zoom, and design tools":
          "Works with Word, Excel and PowerPoint, so several people can edit a file together on Standard and higher",
        "Dropbox Paper for collaborative document editing with real-time comments":
          "On Standard, team folders, groups and admin controls",
        "Advanced version control with 30-180 day recovery window": "180 days to bring back deleted files on Standard, and a year on Advanced",
        "Industry-leading file sync speed and reliability": "Changes on your computer sync to your account by themselves",
        "Selective sync reduces local storage usage": "Online-only files show on your computer without taking up space (Windows and Mac)",
        "No lifetime plans; recurring subscription costs ($11.99-$19.99/month for individuals as of 2025)":
          "Subscription only, from $9.99 a month billed yearly",
        "Server-side encryption means Dropbox holds encryption keys; limited privacy for privacy-conscious users":
          "End-to-end encryption only in team folders, on Advanced and higher",
      },
      pCloud: {
        "Client-side Zero-Knowledge encryption; pCloud cannot access user files":
          "Files in the Crypto folder are encrypted on your device, and only you hold the key",
        "Lifetime plans available ($199 for 500GB, $499 for 2TB one-time payment as of 2025)":
          "One-time plans: 500 GB for $219, 2 TB for $499 or 10 TB for $1,499",
        "Up to 10TB storage capacity via lifetime plan": "Up to 10 TB, by the month, by the year or for life",
        "No recurring fees for lifetime subscribers; one-time payment model":
          "Files on its virtual drive take no space on your computer",
        "pCloud Crypto add-on for additional encryption layer":
          "pCloud Docs edits Word, Excel, PowerPoint and PDF files, with other people if you like",
        "Limited app ecosystem with only 50+ integrations; lacks Dropbox Paper equivalent":
          "The Crypto folder costs extra: $49.99 a year or $150 once",
        "Weaker team collaboration features; not suitable for group workflows":
          "Phone edits to offline files don't sync back; you upload the file again",
      },
    },

    faqQuestions: { "Which integrates better with other apps?": "Can you edit Office files in Dropbox and pCloud?" },
    faqAnswers: {
      "Which is better for team collaboration?":
        "Dropbox, if your team works in Word, Excel and PowerPoint. On Standard, at $15 per user a month billed yearly, several people can edit those files together, and there are team folders, groups and admin controls. pCloud has shared folders and its own editor, pCloud Docs, where people can work on a file at the same time. It also sells a separate Business plan with access controls and an activity record.",
      "Is pCloud more private than Dropbox?":
        "Only for files that you put in its Crypto folder. Those are encrypted on your device and only you hold the key, but the folder is a paid extra: $4.99 a month, $49.99 a year or $150 once. The lifetime Premium and Premium Plus plans don't include it. Dropbox encrypts files too, but offers end-to-end encryption only for team folders, on Advanced and higher.",
      "Can I avoid paying subscriptions with pCloud lifetime plans?":
        "Yes. pCloud charges once: $219 for 500 GB, $499 for 2 TB or $1,499 for 10 TB on December 31, 2026, shown as marked down from $279, $709 and $2,799. It defines a lifetime as 99 years or the lifetime of the account holder, whichever is shorter. Dropbox has no one-time plan. Dropbox Plus costs $9.99 a month billed yearly ($119.88), or $11.99 month to month.",
      "How much storage can each service provide?":
        "pCloud goes up to 10 TB for one person, on its Ultra plan. Dropbox Plus has 2 TB for one person. Dropbox Standard, which starts at one person, begins at 3 TB, and Advanced, for three people or more, begins at 15 TB. Free accounts start at 2 GB on both, and pCloud's can grow to 10 GB when you finish its tutorial or invite friends.",
      "Which integrates better with other apps?":
        "Yes, in both. Dropbox works with Microsoft's own Word, Excel and PowerPoint, and people on Standard and higher can edit a file together. In the desktop Office apps, that also needs a business license from Microsoft. pCloud has its own editor, pCloud Docs, in the browser, on the computer and on phones. pCloud says that it comes with its new plans.",
    },

    sources: [
      { claim: "Dropbox Plus: 2 TB, one person, $9.99 a month billed yearly; Standard from 3 TB at $15 per user; Advanced from 15 TB", url: DROPBOX_PLANS },
      { claim: "Dropbox Plus: $11.99 when billed monthly", url: DROPBOX_MONTHLY },
      { claim: "Dropbox Basic: free, 2 GB", url: DROPBOX_INDIVIDUAL },
      { claim: "Dropbox version history: 30, 180 or 365 days by plan", url: DROPBOX_HISTORY },
      { claim: "Dropbox: end-to-end encrypted team folders and their plans", url: DROPBOX_E2E },
      { claim: "Dropbox: editing Office files together, from Standard", url: DROPBOX_OFFICE },
      { claim: "Dropbox: online-only files", url: DROPBOX_ONLINE_ONLY },
      { claim: "pCloud: monthly, yearly and one-time prices for 500 GB, 2 TB and 10 TB", url: PCLOUD_PRICES },
      { claim: "pCloud: what a lifetime plan means, and that it doesn't include encryption", url: PCLOUD_LIFETIME },
      { claim: "pCloud Encryption: the Crypto folder, who holds the key, and prices", url: PCLOUD_ENCRYPTION },
      { claim: "pCloud: free storage starts at 2 GB and grows to 10 GB; Business plan", url: PCLOUD_PLANS },
      { claim: "pCloud: deleted files and versions kept for 30, 60 or 365 days", url: PCLOUD_HISTORY },
      { claim: "pCloud Docs: file types and editing together", url: PCLOUD_DOCS },
      { claim: "pCloud Drive: files that take no space on the computer", url: PCLOUD_DRIVE },
      { claim: "pCloud: offline files in the phone app", url: "https://help.pcloud.com/article/offline-access" },
    ],
    retiredClaims: ["2.2 billion", "500+", "50+", "$199", "4.5/5", "4.2/5", "Dropbox Paper", "cannot access", "zero-knowledge", "$19.99/month", "industry-leading"],
  },
};
