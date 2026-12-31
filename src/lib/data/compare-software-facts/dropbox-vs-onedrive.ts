// Dropbox vs OneDrive (/compare/dropbox-vs-onedrive), checked Dec 31, 2026.
//
// The page priced Microsoft 365 Personal at $69.99 a year; it is $99.99. It gave Dropbox's
// 180 days of version history to its 2 TB plan, which keeps 30 (180 starts at Standard), and
// said two opposite things about it in two tables. It called OneDrive's sharing "limited",
// but both let you choose who can edit and who can only view, and it said that Dropbox has no
// link with Microsoft's apps. "Smart sync" and "industry-leading" claims had no source.
//
// New since the page was written: Microsoft 365 Family and Premium subscriptions bought from
// October 8, 2026 share 2 TB; before, each of up to six people had 1 TB.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const DROPBOX_PLANS = "https://www.dropbox.com/buy";
const DROPBOX_MONTHLY = "https://www.dropbox.com/plans?billing=monthly";
const DROPBOX_INDIVIDUAL = "https://www.dropbox.com/individual";
const DROPBOX_HISTORY = "https://help.dropbox.com/en-us/delete-restore/version-history-overview";
const DROPBOX_SYSTEMS = "https://help.dropbox.com/installs/system-requirements";
const DROPBOX_FOLDERS = "https://help.dropbox.com/share/set-file-folder-permissions";
const DROPBOX_LINKS = "https://help.dropbox.com/share/set-link-permissions";
const DROPBOX_OFFICE = "https://help.dropbox.com/view-edit/collaborate-on-microsoft-office";
const DROPBOX_DESKTOP = "https://help.dropbox.com/installs/desktop-application-overview";
const DROPBOX_ONLINE_ONLY = "https://help.dropbox.com/sync/make-files-online-only";
const ONEDRIVE_PLANS = "https://www.microsoft.com/en-us/microsoft-365/onedrive/onedrive-plans-and-pricing";
const ONEDRIVE_QUOTAS = "https://support.microsoft.com/en-us/onedrive/microsoft-storage-quotas";
const ONEDRIVE_HISTORY =
  "https://support.microsoft.com/en-gb/office/restore-a-previous-version-of-a-file-stored-in-onedrive-159cad6d-d76e-4981-88ef-de6e96c93893";
const ONEDRIVE_RESTORE = "https://support.microsoft.com/en-us/onedrive/restore-your-onedrive";
const ONEDRIVE_SYSTEMS =
  "https://support.microsoft.com/en-gb/office/onedrive-system-requirements-cc0cb2b8-f446-445c-9b52-d3c2627d681e";
const ONEDRIVE_SYNC = "https://support.microsoft.com/en-us/onedrive/sync-your-computer-s-files-and-folders-with-onedrive";
const ONEDRIVE_SHARE = "https://support.microsoft.com/en-us/onedrive/share-files-and-folders-in-microsoft-onedrive";

const DROPBOX_VERSIONS = "30 days on Basic and Plus, 180 on Standard, 365 on Advanced";
const ONEDRIVE_VERSIONS = "30 days";
const DROPBOX_WINDOWS = "An app you install, which adds a Dropbox folder to File Explorer";
const ONEDRIVE_WINDOWS = "Already installed on Windows 11, with its folder in File Explorer";
const DROPBOX_LINUX = "Desktop app for Ubuntu 18.04 or later and Fedora 28 or later (64-bit)";
const ONEDRIVE_LINUX = "No desktop app listed; use the browser";
const DROPBOX_SHARING = "Can edit or can view; passwords and end dates on links need Standard or higher";
const ONEDRIVE_SHARING = "Can edit, can review, can view or can't download; a link can also have a password and an end date";
const DROPBOX_APPS = "Not included; people on Standard and higher can edit Office files together";
const ONEDRIVE_APPS = "Word, Excel, PowerPoint and Outlook come with 1 TB in Microsoft 365 Personal";

export const DROPBOX_VS_ONEDRIVE: Record<string, CompareContentOverride> = {
  "dropbox-vs-onedrive": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Dropbox or OneDrive? Prices, free storage, version history, sharing and Linux support compared, with the new shared 2 TB on Microsoft 365 Family.",
    shortAnswer:
      "OneDrive is the better buy if you also use Word and Excel: Microsoft 365 Personal costs $99.99 a year for one person and includes 1 TB and the Office apps. Dropbox gives you more space for the money if you only need storage: Dropbox Plus has 2 TB for one person at $9.99 a month billed yearly ($119.88). Both keep earlier versions of files for 30 days on those plans. Dropbox also has a Linux app.",
    verdict:
      "Choose OneDrive if you use Windows and Microsoft's Office apps. It is already installed on Windows 11, and Microsoft 365 Personal combines 1 TB with Word, Excel and PowerPoint. Choose Dropbox if you want 2 TB without an office suite, use Linux, or need more than 30 days to bring back an old version: Dropbox Standard keeps 180 days, at $15 per user a month billed yearly. Families should check the date of their plan: Microsoft 365 Family subscriptions bought since October 8, 2026 share 2 TB, where each person used to get 1 TB.",
    quickAnswerTldr:
      "OneDrive suits people who use Windows and Office: Microsoft 365 Personal is $99.99 a year with 1 TB and the Office apps. Dropbox suits people who only want storage, with 2 TB for $119.88 a year, and people on Linux.",
    quickAnswerKeyFact:
      "For one person, Dropbox Plus is 2 TB at $9.99 a month billed yearly ($119.88), and Microsoft 365 Personal is 1 TB plus the Office apps at $99.99 a year.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "OneDrive costs less a year and comes with the Office apps. Dropbox has twice the space on its plan for one person, a Linux app and longer version history on Standard.",

    keyDifferences: {
      "Free Storage Capacity": { label: "Free Storage", entityAValue: "2 GB, on up to 3 devices", entityBValue: "5 GB", winner: "b" },
      "Standard Plan Storage": {
        label: "Main Paid Plan for One Person",
        entityAValue: "Plus: 2 TB at $9.99 a month billed yearly ($119.88), or $11.99 month to month",
        entityBValue: "Microsoft 365 Personal: 1 TB and the Office apps at $99.99 a year, or $9.99 month to month",
        winner: "tie",
      },
      "File Version History (Standard Plan)": {
        label: "Version History",
        entityAValue: DROPBOX_VERSIONS,
        entityBValue: ONEDRIVE_VERSIONS,
        winner: "a",
      },
      "Windows Native Integration": { label: "Windows", entityAValue: DROPBOX_WINDOWS, entityBValue: ONEDRIVE_WINDOWS, winner: "b" },
      "Cross-Platform File Syncing": {
        label: "Computers It Syncs With",
        entityAValue: "Windows, Mac and Linux (Ubuntu and Fedora)",
        entityBValue: "Windows and Mac",
        winner: "a",
      },
      "Advanced Sharing & Permissions": {
        label: "Sharing",
        entityAValue: DROPBOX_SHARING,
        entityBValue: ONEDRIVE_SHARING,
        winner: "tie",
      },
      "Microsoft 365 Bundle Value": { label: "Office Apps", entityAValue: DROPBOX_APPS, entityBValue: ONEDRIVE_APPS, winner: "b" },
    },

    keepAttributeSlugs: [
      "free-storage-tier",
      "standard-plan-annual-price-2026-",
      "standard-plan-storage-capacity",
      "file-version-history-duration",
      "windows-os-integration-depth",
      "linux-desktop-client-support",
      "granular-folder-permission-controls",
      "microsoft-365-bundle-inclusion",
    ],
    attributeNames: {
      "standard-plan-annual-price-2026-": "Yearly Price for One Person",
      "standard-plan-storage-capacity": "Storage for One Person",
    },
    attributeUnits: {
      "free-storage-tier": null,
      "standard-plan-storage-capacity": null,
      "file-version-history-duration": null,
    },
    attributes: {
      "free-storage-tier": {
        Dropbox: { valueText: "2 GB", valueNumber: 2, winner: false },
        "Microsoft OneDrive": { valueText: "5 GB", valueNumber: 5, winner: true },
      },
      "standard-plan-annual-price-2026-": {
        Dropbox: { valueText: "$119.88 (Plus, one person)", valueNumber: 119.88, winner: false },
        "Microsoft OneDrive": { valueText: "$99.99 (Microsoft 365 Personal, one person)", valueNumber: 99.99, winner: true },
      },
      "standard-plan-storage-capacity": {
        Dropbox: { valueText: "2 TB (Plus)", valueNumber: 2, winner: true },
        "Microsoft OneDrive": { valueText: "1 TB (Microsoft 365 Personal)", valueNumber: 1, winner: false },
      },
      "file-version-history-duration": {
        Dropbox: { valueText: DROPBOX_VERSIONS, valueNumber: null, winner: true },
        "Microsoft OneDrive": { valueText: ONEDRIVE_VERSIONS, valueNumber: null, winner: false },
      },
      "windows-os-integration-depth": {
        Dropbox: { valueText: DROPBOX_WINDOWS, winner: false },
        "Microsoft OneDrive": { valueText: ONEDRIVE_WINDOWS, winner: true },
      },
      "linux-desktop-client-support": {
        Dropbox: { valueText: DROPBOX_LINUX, winner: true },
        "Microsoft OneDrive": { valueText: ONEDRIVE_LINUX, winner: false },
      },
      "granular-folder-permission-controls": {
        Dropbox: { valueText: DROPBOX_SHARING, winner: false },
        "Microsoft OneDrive": { valueText: ONEDRIVE_SHARING, winner: false },
      },
      "microsoft-365-bundle-inclusion": {
        Dropbox: { valueText: DROPBOX_APPS, winner: false },
        "Microsoft OneDrive": { valueText: ONEDRIVE_APPS, winner: true },
      },
    },

    entityText: {
      Dropbox: {
        shortDesc: "Online storage that keeps a folder in sync across your computers, phone and the web.",
        bestFor: "People who want 2 TB without an office suite, Linux users, and teams that need 180 days of version history.",
      },
      "Microsoft OneDrive": {
        shortDesc: "Microsoft's online storage, built into Windows 11 and included in Microsoft 365.",
        bestFor: "Windows users and anyone who already pays for Word, Excel and PowerPoint.",
      },
    },
    prosCons: {
      Dropbox: {
        "2TB standard storage for $119.99/year (40% more than OneDrive at same price tier)":
          "2 TB for one person at $9.99 a month billed yearly ($119.88 a year)",
        "180-day file version history on standard plan (6x longer than OneDrive's 30 days)":
          "180 days of version history on Standard, and a year on Advanced",
        "Shared folders with granular permission controls for team collaboration":
          "In a shared folder, you choose who can edit and who can only view",
        "Superior cross-platform support including native Linux desktop client": "Desktop apps for Windows, Mac and Linux (Ubuntu and Fedora)",
        "File recovery and smart sync features for selective syncing":
          "Online-only files show in your folder on Windows and Mac without taking up space",
        "No bundling with productivity suites; separate subscription required": "No office apps included",
        "Free tier (2GB) smaller than OneDrive's free tier (5GB)": "The free plan has 2 GB and connects up to 3 devices",
      },
      "Microsoft OneDrive": {
        "5GB free storage (2.5x more than Dropbox's 2GB free tier)": "5 GB of free storage",
        "$69.99/year for 1TB (42% cheaper than Dropbox's standard tier)":
          "Microsoft 365 Basic adds 100 GB for $19.99 a year, a small step Dropbox doesn't have",
        "Deep Windows OS integration with built-in sync and File Explorer access":
          "Already installed on Windows 11, with your files in File Explorer",
        "Included in Microsoft 365 subscriptions (1TB per user at $69.99/year)":
          "1 TB plus Word, Excel and PowerPoint in Microsoft 365 Personal, at $99.99 a year",
        "Seamless Office document co-authoring and real-time collaboration":
          "Several people can work on an Office file at the same time",
        "Limited Linux support (web-only, no native desktop client)": "Microsoft lists no OneDrive app for Linux",
        "30-day version history on standard plan (6x shorter than Dropbox)":
          "Earlier versions of a file are kept for 30 days",
      },
    },

    fanoutFaqs: [
      {
        question: "How much storage does Microsoft 365 Family include now?",
        answer:
          "Microsoft 365 Family subscriptions bought since October 8, 2026 include 2 TB, shared by up to six people. Subscriptions that started earlier keep 1 TB per person until they renew on or after May 2, 2027. The price is $129.99 a year or $12.99 a month. The same storage rule applies to Microsoft 365 Premium.",
      },
    ],
    faqQuestions: { "Is OneDrive good for Linux users?": "Do Dropbox and OneDrive work on Linux?" },
    faqAnswers: {
      "Which cloud storage is cheaper for annual plans?":
        "OneDrive costs less a year, and Dropbox costs less for each terabyte. Microsoft 365 Personal is $99.99 a year for one person with 1 TB and the Office apps. Dropbox Plus is $9.99 a month billed yearly ($119.88) for one person with 2 TB. If 100 GB is enough, Microsoft 365 Basic is $19.99 a year.",
      "Which service is better for Windows users?":
        "OneDrive, because it is already installed on Windows 11. You sign in with a Microsoft account and your files appear in File Explorer. You can also switch on backup for folders such as Desktop, Documents and Pictures. Dropbox works in File Explorer too, once you install its app.",
      "Which has better file recovery and version history?":
        "They are equal on the plans for one person: Dropbox Basic and Plus and OneDrive all keep earlier versions for 30 days. Dropbox goes further on its team plans, with 180 days on Standard and 365 on Advanced. With a Microsoft 365 subscription, you can also set your whole OneDrive back to any point in the last 30 days.",
      "Is OneDrive good for Linux users?":
        "Dropbox does: it has a desktop app for 64-bit Ubuntu 18.04 or later and Fedora 28 or later, and says that other versions of Linux aren't officially supported. Dropbox also says its Linux app is changing and may need extra software. Microsoft's list of systems for the OneDrive app has no Linux on it, so there you would use OneDrive in the browser.",
      "Which service is better for team collaboration?":
        "It depends on where your team works. If you write in Word and Excel, OneDrive comes with those apps, and several people can work on a file saved there at the same time. Dropbox offers this too, from its Standard plan, and working together in the desktop Office apps also needs a business license from Microsoft. Both let you choose who can edit and who can only view.",
    },

    sources: [
      { claim: "Dropbox Plus: 2 TB, one person, $9.99 a month billed yearly; Standard $15 per user a month billed yearly", url: DROPBOX_PLANS },
      { claim: "Dropbox Plus: $11.99 when billed monthly", url: DROPBOX_MONTHLY },
      { claim: "Dropbox Basic: free, 2 GB, up to 3 devices", url: DROPBOX_INDIVIDUAL },
      { claim: "Dropbox version history: 30, 180 or 365 days by plan", url: DROPBOX_HISTORY },
      { claim: "Dropbox: supported versions of Windows, macOS and Linux", url: DROPBOX_SYSTEMS },
      { claim: "Dropbox: who can edit and who can view in a shared folder", url: DROPBOX_FOLDERS },
      { claim: "Dropbox: plans with passwords and end dates on links", url: DROPBOX_LINKS },
      { claim: "Dropbox: editing Office files together, from Standard", url: DROPBOX_OFFICE },
      { claim: "Dropbox: the desktop app and its folder", url: DROPBOX_DESKTOP },
      { claim: "Dropbox: online-only files", url: DROPBOX_ONLINE_ONLY },
      { claim: "Microsoft 365 Basic, Personal, Family and Premium: prices, storage and apps", url: ONEDRIVE_PLANS },
      { claim: "OneDrive: 5 GB free, and 2 TB shared on Family and Premium from October 8, 2026", url: ONEDRIVE_QUOTAS },
      { claim: "OneDrive: earlier versions kept for 30 days", url: ONEDRIVE_HISTORY },
      { claim: "OneDrive: restoring everything to a point in the last 30 days needs Microsoft 365", url: ONEDRIVE_RESTORE },
      { claim: "OneDrive: supported systems", url: ONEDRIVE_SYSTEMS },
      { claim: "OneDrive: installed on Windows 11, folder backup, File Explorer and Finder", url: ONEDRIVE_SYNC },
      { claim: "OneDrive: sharing permissions, passwords and end dates", url: ONEDRIVE_SHARE },
    ],
    retiredClaims: ["$69", "$119.99", "42%", "180-day version history on its standard plan", "93 days", "role-based", "limited granularity", "6x"],
  },
};
