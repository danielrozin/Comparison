// Bitwarden vs Dashlane (/compare/bitwarden-vs-dashlane), checked Dec 31, 2026.
//
// The page priced Bitwarden Premium at $10 (now $19.80 a year) and Dashlane at $59.99 (now
// a Legacy price; $64.99 in the US App Store). It gave Dashlane a free plan with 50
// passwords (ended in September 2025), $100k of insurance and an automatic password
// changer (neither is in its plans or help pages today), and said its last audit was in
// 2021. Neither maker's 2026 security incident was on the page.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const BITWARDEN_PRICING = "https://bitwarden.com/pricing/";
const BITWARDEN_PLANS = "https://bitwarden.com/en-gb/help/password-manager-plans/";
const BITWARDEN_AUDITS = "https://bitwarden.com/help/is-bitwarden-audited/";
const BITWARDEN_OPEN_SOURCE = "https://bitwarden.com/open-source/";
const BITWARDEN_REPORTS = "https://bitwarden.com/help/reports/";
const BITWARDEN_INCIDENT =
  "https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127";
const DASHLANE_APP_STORE = "https://apps.apple.com/us/app/dashlane-password-manager/id517914548";
const DASHLANE_PLANS = "https://support.dashlane.com/hc/en-us/articles/360001166969-Compare-Dashlane-personal-plans";
const DASHLANE_FREE_END = "https://www.dashlane.com/blog/dashlane-free-ending";
const DASHLANE_TRIAL = "https://support.dashlane.com/hc/en-us/articles/360001144749-Try-Dashlane-with-a-free-Premium-trial";
const DASHLANE_EXPIRED =
  "https://support.dashlane.com/hc/en-us/articles/28150025262098-FAQ-about-the-Dashlane-Free-plan-discontinuation";
const DASHLANE_INCIDENT =
  "https://support.dashlane.com/hc/en-us/articles/36038764990866-Security-advisory-Brute-force-attack-on-Dashlane-user-accounts";
const DASHLANE_SECURITY =
  "https://support.dashlane.com/hc/en-us/articles/32877433567634-4-Credential-security-in-detail";
const DASHLANE_COMPLIANCE = "https://support.dashlane.com/hc/en-us/articles/32877605633042-9-Compliance-certifications";
const DASHLANE_CODE = "https://www.dashlane.com/blog/mobile-code-now-publicly-available";
const DASHLANE_FEATURES = "https://support.dashlane.com/hc/en-us/articles/360017489860-Features-available-in-Dashlane";
const DASHLANE_TRUSTED =
  "https://support.dashlane.com/hc/en-us/articles/4407179219986-Share-your-data-with-a-trusted-person";

export const BITWARDEN_VS_DASHLANE: Record<string, CompareContentOverride> = {
  "bitwarden-vs-dashlane": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Bitwarden and Dashlane: free plan, yearly price, VPN, breach alerts, open source code, self-hosting, and what each maker says about security.",
    shortAnswer:
      "Bitwarden is an open source password manager with a free plan for unlimited passwords, and its Premium plan costs $19.80 a year. Dashlane has no free plan any more. Its Premium plan costs $64.99 a year in the US App Store, and adds a VPN and dark web monitoring.",
    verdict:
      "Choose Bitwarden if you want a free plan you can stay on, a lower yearly price, code that anyone can read, or a server of your own. Choose Dashlane if you want dark web alerts and a VPN in one yearly plan, and you're happy to pay after a 14-day trial.",
    quickAnswerTldr:
      "Bitwarden is free for unlimited passwords, and Premium is $19.80 a year. Dashlane has no free plan, and Premium is $64.99 a year in the US App Store, with a VPN and dark web monitoring included.",
    quickAnswerKeyFact:
      "Dashlane ended its free plan on September 16, 2025. Bitwarden still has one, with no limit on passwords.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on what you want to pay for: Bitwarden for price and open code, Dashlane for the VPN and dark web alerts.",

    keyDifferences: {
      "Annual Premium Price (2025)": {
        label: "Premium Price, Billed Yearly",
        entityAValue: "$19.80 a year for one person, before tax",
        entityBValue: "$64.99 a year for one person in the US App Store",
        winner: "a",
      },
      "Source Code Transparency": {
        label: "Public Source Code",
        entityAValue: "Yes: the server and all the apps are on GitHub",
        entityBValue: "In part: the iPhone and Android app code can be read on GitHub, but not used commercially",
        winner: "a",
      },
      "Built-in VPN": {
        entityAValue: "No",
        entityBValue: "Yes, Hotspot Shield. On Friends & Family, only the person who manages the plan gets it",
        winner: "b",
      },
      "Identity Theft Monitoring": {
        label: "Breach Alerts",
        entityAValue: "A data breach report on every plan; alerts and reports on weak, reused and exposed passwords need Premium",
        entityBValue: "Dark web monitoring that alerts you, for up to five email addresses",
        winner: "b",
      },
      "Free Tier Sharing": {
        label: "Free Plan",
        entityAValue: "Yes: unlimited passwords, and sharing with one other person",
        entityBValue: "No: it ended in September 2025. There is a 14-day trial of Premium",
        winner: "a",
      },
      "Zero-Knowledge Encryption": {
        label: "Encryption",
        entityAValue: "AES-256, encrypted before it leaves your device",
        entityBValue: "AES-256, encrypted before it leaves your device",
        winner: "tie",
      },
      "Self-Hosting Available": {
        entityAValue: "Yes, on your own server",
        entityBValue: "Not in its plans or feature list",
        winner: "a",
      },
    },

    keepAttributeSlugs: [
      "annual-premium-price",
      "source-code-availability",
      "vpn-included",
      "identity-theft-insurance",
      "self-hosting-support",
      "free-plan-password-limit",
      "supported-platforms",
    ],
    attributeUnits: {
      "identity-theft-insurance": null,
      "free-plan-password-limit": null,
      "supported-platforms": null,
    },
    attributeNames: {
      "annual-premium-price": "Premium Price a Year",
      "identity-theft-insurance": "Emergency Access",
      "free-plan-password-limit": "Passwords on the Free Plan",
      "supported-platforms": "Apps",
    },
    attributes: {
      "annual-premium-price": {
        Bitwarden: { valueText: "$19.80, before tax", valueNumber: 19.8, winner: true },
        Dashlane: { valueText: "$64.99 in the US App Store", valueNumber: 64.99, winner: false },
      },
      "source-code-availability": {
        Bitwarden: { valueText: "Open source: the server and all the apps", winner: true },
        Dashlane: { valueText: "Phone app code can be read on GitHub", winner: false },
      },
      "vpn-included": {
        Bitwarden: { valueText: "No", winner: false },
        Dashlane: { valueText: "Yes, Hotspot Shield", winner: true },
      },
      "identity-theft-insurance": {
        Bitwarden: { valueText: "Yes, on Premium and Families", valueNumber: null, winner: true },
        Dashlane: { valueText: "No contact who can ask for access. You can export an encrypted file for someone you trust", valueNumber: null, winner: false },
      },
      "self-hosting-support": {
        Bitwarden: { valueText: "Yes", winner: true },
        Dashlane: { valueText: "Not in its plans or feature list", winner: false },
      },
      "free-plan-password-limit": {
        Bitwarden: { valueText: "Unlimited", valueNumber: null, winner: true },
        Dashlane: { valueText: "No free plan since September 2025", valueNumber: null, winner: false },
      },
      "supported-platforms": {
        Bitwarden: { valueText: "Windows, Mac, Linux, iPhone, Android, browser, web and command line", valueNumber: null, winner: true },
        Dashlane: { valueText: "Mac, iPhone, iPad, Android, browser and web; no Windows app", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Bitwarden: {
        shortDesc: "Open source password manager with a free plan for unlimited passwords.",
        bestFor: "People who want a free or low-cost password manager, open code, or their own server",
      },
      Dashlane: {
        shortDesc: "Paid password manager for your browser and phone, with dark web monitoring and a VPN.",
        bestFor: "People who want password storage, breach alerts and a VPN in one yearly plan",
      },
    },
    prosCons: {
      Bitwarden: {
        "100% open-source code available for security audits": "The code of the server and all the apps is public on GitHub",
        "Premium at $10/year—90% cheaper than competitors":
          "Premium costs $19.80 a year, and Families $47.88 a year for up to 6 people",
        "Full self-hosting support with free community edition": "You can run it on your own server, and Premium blocks known phishing sites (not in Safari)",
        "Independent third-party security audits published annually":
          "Lists its outside security tests, with several in 2025, by Cure53 and ETH Zurich among others",
        "Unlimited password storage and device syncing on free plan":
          "The free plan stores unlimited passwords and works on all your devices",
        "No built-in VPN or identity theft monitoring features":
          "No VPN, and file storage, emergency access and most vault reports need Premium",
        "Smaller ecosystem and fewer integrations than Dashlane":
          "A harmful copy of its command-line tool was handed out through npm for about an hour and a half in April 2026",
      },
      Dashlane: {
        "Included VPN and $100k identity theft insurance with premium": "Premium includes the Hotspot Shield VPN",
        "Advanced dark web monitoring and breach detection":
          "Watches up to five email addresses and tells you when one turns up in a breach",
        "Intuitive user interface optimized for non-technical users":
          "Warns you about phishing sites and takes new users through a setup checklist",
        "Password change tool automatically updates credentials at websites":
          "Unlimited passwords, devices and sharing on both personal plans",
        "Up to 6 accounts per Dashlane family plan": "Friends & Family covers up to 10 people",
        "Closed-source code prevents independent security verification":
          "Encrypted vaults of fewer than 20 personal users were copied in an attack in 2026",
        "Premium at $59.99/year is 6x more expensive than Bitwarden":
          "No free plan, no monthly billing, and Premium costs more than three times Bitwarden's price",
      },
    },
    faqAnswers: {
      "Is Bitwarden really free, or is there a catch?":
        "Yes, the free plan has no end date and no limit on passwords. You can share with one other person. Premium costs $19.80 a year and adds 5 GB for files, emergency access, vault health reports and a built-in authenticator for login codes.",
      "Why does Dashlane cost so much more if Bitwarden is open-source and secure?":
        "Dashlane puts more into one plan. Premium includes the Hotspot Shield VPN, dark web monitoring that alerts you, and live chat support. It costs $64.99 a year in the US App Store, against $19.80 a year for Bitwarden Premium. A higher price doesn't mean stronger encryption: both use AES-256.",
      "Can I self-host Dashlane like Bitwarden?":
        "We found no self-hosting option in Dashlane's plans or feature list. Bitwarden can run on your own server, and it publishes install scripts for Linux, Mac and Windows.",
      "Which is more secure: open-source Bitwarden or closed-source Dashlane?":
        "Both encrypt your vault on your device with AES-256, and both makers say they can't read it. Bitwarden lists several outside tests in 2025, by Cure53 and ETH Zurich among others. Both say they have SOC 2 Type 2 and ISO 27001. Both had an incident in 2026. In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed. In a brute force attack that began on May 31, 2026, the encrypted vaults of fewer than 20 Dashlane personal users were copied. Dashlane says a vault can't be opened without the Master Password, and that it found no evidence that its own systems were affected.",
      "What happens if I outgrow the free tier?":
        "With Bitwarden, you can move from the free plan to Premium for $19.80 a year, or to Families for $47.88 a year for up to 6 people. Dashlane has no free plan, only a 14-day trial of Premium without the VPN. When it ends and you don't pay, you can still log in and export your passwords, but not view or copy them.",
    },
    faqQuestions: {
      "Which is more secure: open-source Bitwarden or closed-source Dashlane?": "Which is more secure, Bitwarden or Dashlane?",
      "What happens if I outgrow the free tier?": "What happens when the free plan or trial isn't enough?",
    },
    sources: [
      { claim: "Bitwarden: Premium $19.80 a year, Families $47.88 a year for up to 6 people, free plan", url: BITWARDEN_PRICING },
      { claim: "Bitwarden plans: unlimited logins, sharing with one other person on Free, 5 GB of files and emergency access on Premium", url: BITWARDEN_PLANS },
      { claim: "Bitwarden's data breach report is free, and most other vault reports need Premium", url: BITWARDEN_REPORTS },
      { claim: "Bitwarden's outside security tests in 2024 and 2025", url: BITWARDEN_AUDITS },
      { claim: "Bitwarden's public code, apps, AES-256 and self-hosting", url: BITWARDEN_OPEN_SOURCE },
      { claim: "Bitwarden's statement on the npm incident of April 22, 2026", url: BITWARDEN_INCIDENT },
      { claim: "Dashlane Premium, 1 year, $64.99 in the US App Store", url: DASHLANE_APP_STORE },
      { claim: "Dashlane's two personal plans, what they include, and the plans it no longer sells", url: DASHLANE_PLANS },
      { claim: "Dashlane ended its free plan on September 16, 2025", url: DASHLANE_FREE_END },
      { claim: "Dashlane's 14-day Premium trial, without the VPN", url: DASHLANE_TRIAL },
      { claim: "After a Dashlane plan or trial ends you can only export", url: DASHLANE_EXPIRED },
      { claim: "Dashlane's advisory on the attack of May 31, 2026", url: DASHLANE_INCIDENT },
      { claim: "Dashlane's encryption, and monitoring for up to five email addresses", url: DASHLANE_SECURITY },
      { claim: "Dashlane's yearly SOC 2 Type II audit and ISO 27001 certificate", url: DASHLANE_COMPLIANCE },
      { claim: "Dashlane's phone app code is public, for non-commercial use", url: DASHLANE_CODE },
      { claim: "Dashlane on the web, Android, iPhone and macOS", url: DASHLANE_FEATURES },
      { claim: "Dashlane no longer offers its emergency contact feature", url: DASHLANE_TRUSTED },
    ],
    retiredClaims: ["$10/year", "$10 ", "$59.99", "$100k", "$100,000", "90%", "50 passwords", "2021", "6x", "Up to 5 shared", "Up to 6 accounts", "Closed-source"],
  },
};
