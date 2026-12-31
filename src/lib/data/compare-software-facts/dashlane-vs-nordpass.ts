// Dashlane vs NordPass (/compare/dashlane-vs-nordpass), checked Dec 31, 2026.
//
// The page said Dashlane has no VPN (Premium includes Hotspot Shield), that it has a free
// plan with 50 passwords (ended in September 2025), a one-click password changer, a
// generator with 100+ characters (4 to 40) and emergency access (dropped). It said
// NordPass has no dark web or breach alerts of its own and called its free plan full
// (one device at a time, no sharing). The record counts in billions had no source.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const DASHLANE_APP_STORE = "https://apps.apple.com/us/app/dashlane-password-manager/id517914548";
const DASHLANE_PLANS = "https://support.dashlane.com/hc/en-us/articles/360001166969-Compare-Dashlane-personal-plans";
const DASHLANE_FREE_END = "https://www.dashlane.com/blog/dashlane-free-ending";
const DASHLANE_TRIAL = "https://support.dashlane.com/hc/en-us/articles/360001144749-Try-Dashlane-with-a-free-Premium-trial";
const DASHLANE_INCIDENT =
  "https://support.dashlane.com/hc/en-us/articles/36038764990866-Security-advisory-Brute-force-attack-on-Dashlane-user-accounts";
const DASHLANE_SECURITY =
  "https://support.dashlane.com/hc/en-us/articles/32877433567634-4-Credential-security-in-detail";
const DASHLANE_COMPLIANCE = "https://support.dashlane.com/hc/en-us/articles/32877605633042-9-Compliance-certifications";
const DASHLANE_FEATURES = "https://support.dashlane.com/hc/en-us/articles/360017489860-Features-available-in-Dashlane";
const DASHLANE_TOUR =
  "https://support.dashlane.com/hc/en-us/articles/360013436619-How-to-use-the-Dashlane-web-app-and-extension";
const DASHLANE_TRUSTED =
  "https://support.dashlane.com/hc/en-us/articles/4407179219986-Share-your-data-with-a-trusted-person";
const NORDPASS_APP_STORE = "https://apps.apple.com/us/app/nordpass-password-manager/id1486322860?l=es";
const NORDPASS_PLANS = "https://nordpass.com/plans/";
const NORDPASS_VERSIONS = "https://support.nordpass.com/hc/en-us/articles/360006700458-Premium-vs-Free-version-of-NordPass";
const NORDPASS_REVIEW = "https://nordvpn.com/review/nordpass/";
const NORDPASS_SCANNER =
  "https://support.nordpass.com/hc/en-us/articles/360012509998-How-to-use-the-Data-Breach-Scanner-in-NordPass";
const NORDPASS_EMERGENCY =
  "https://support.nordpass.com/hc/en-us/articles/5691777958929-How-to-give-Emergency-Access-in-NordPass";
const NORDPASS_FILES = "https://support.nordpass.com/hc/en-us/articles/10716769637137-Attach-files-to-NordPass-items";
const NORDPASS_AUDIT = "https://nordpass.com/blog/nordpass-business-independent-security-audit/";
const NORDPASS_MANAGER = "https://nordpass.com/password-manager/";
const NORDPASS_DESKTOP = "https://support.nordpass.com/hc/en-us/articles/360006638797-How-to-use-NordPass-on-desktop-devices";
const NORDVPN_ABOUT = "https://nordvpn.com/about-us/";
const NORDVPN_PRICING = "https://nordvpn.com/pricing/";

export const DASHLANE_VS_NORDPASS: Record<string, CompareContentOverride> = {
  "dashlane-vs-nordpass": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Compare Dashlane and NordPass: free plan, yearly price, breach alerts, VPN, emergency access, device limits and what each maker says about security.",
    shortAnswer:
      "Both are password managers that encrypt your logins before they leave your device. NordPass has a free plan and costs less in the US App Store. Dashlane has no free plan any more, and its Premium plan costs $64.99 a year there, with a VPN included.",
    verdict:
      "Choose Dashlane if you want a VPN and dark web monitoring in the same yearly plan, or need to cover up to 10 people. Choose NordPass if you want a free plan, a lower price, a Windows or Linux app, or emergency access for someone you trust. NordPass prices are first-term offers, so check the renewal price before you pay.",
    quickAnswerTldr:
      "NordPass has a free plan and lists 12-month plans from $31.99 to $35.99 in the US App Store. Dashlane has no free plan. Its Premium plan is $64.99 a year there and includes a VPN.",
    quickAnswerKeyFact:
      "NordPass Free keeps you logged in on one device at a time. Dashlane ended its free plan on September 16, 2025.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "It depends on what you need: NordPass for a free plan and a lower price, Dashlane for the VPN and a plan for up to 10 people.",

    dropKeyDifferences: ["Password Generator Strength"],
    keyDifferences: {
      "Annual Premium Price": {
        label: "Price for a Year",
        entityAValue: "$64.99 for Premium in the US App Store",
        entityBValue: "From $31.99 to $35.99 in the US App Store, which doesn't name the plan",
        winner: "b",
      },
      "Breach Monitoring Coverage": {
        label: "Breach Alerts",
        entityAValue: "Watches up to five email addresses, on both paid plans",
        entityBValue: "Watches the email addresses and credit cards you list, on Premium and Family",
        winner: "tie",
      },
      "Free Plan Password Limit": {
        label: "Free Plan",
        entityAValue: "None since September 2025; there is a 14-day trial of Premium",
        entityBValue: "Unlimited passwords, logged in on one device at a time",
        winner: "b",
      },
      "VPN Integration": {
        label: "VPN",
        entityAValue: "Hotspot Shield is included. On Friends & Family, only the person who manages the plan gets it",
        entityBValue: "Not included. NordVPN has the same owner and is sold separately",
        winner: "a",
      },
      "Security Audit Frequency": {
        label: "Outside Security Checks",
        entityAValue: "A SOC 2 Type II audit every year, and an ISO 27001 certificate",
        entityBValue: "Tests by Cure53 in 2026, ISO 27001, and a SOC 2 Type 2 report for the business version",
        winner: "tie",
      },
      "Emergency Access Feature": {
        label: "Emergency Access",
        entityAValue: "No longer offered. You can export an encrypted file for someone you trust",
        entityBValue: "On Premium and Family. The person you choose gets in after 7 days if you don't answer",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "annual-premium-subscription-cost",
      "maximum-password-length",
      "free-plan-password-storage",
      "dark-web-monitoring",
      "encryption-standard",
    ],
    attributeUnits: {
      "annual-premium-subscription-cost": null,
      "maximum-password-length": null,
      "free-plan-password-storage": null,
    },
    attributeNames: {
      "annual-premium-subscription-cost": "Price for a Year (US App Store)",
      "maximum-password-length": "Computer Apps",
      "free-plan-password-storage": "People on the Family Plan",
      "dark-web-monitoring": "File Storage",
    },
    attributes: {
      "annual-premium-subscription-cost": {
        Dashlane: { valueText: "$64.99 for Premium", valueNumber: null, winner: false },
        NordPass: { valueText: "From $31.99 to $35.99, plan not named", valueNumber: null, winner: true },
      },
      "maximum-password-length": {
        Dashlane: { valueText: "Mac app; browser extension and web version on other computers", valueNumber: null, winner: false },
        NordPass: { valueText: "Windows, Mac and Linux apps, browser extension and web version", valueNumber: null, winner: true },
      },
      "free-plan-password-storage": {
        Dashlane: { valueText: "10 people", valueNumber: 10, winner: true },
        NordPass: { valueText: "6 people", valueNumber: 6, winner: false },
      },
      "dark-web-monitoring": {
        Dashlane: { valueText: "1 GB", winner: false },
        NordPass: { valueText: "3 GB for each Premium user", winner: true },
      },
      "encryption-standard": {
        Dashlane: { valueText: "AES-256", winner: false },
        NordPass: { valueText: "XChaCha20", winner: false },
      },
    },

    entityText: {
      Dashlane: {
        shortDesc: "Paid password manager for your browser and phone, with dark web monitoring and a VPN.",
        bestFor: "People who want password storage, breach alerts and a VPN in one yearly plan",
      },
      NordPass: {
        shortDesc: "Password manager from Nord Security, the owner of NordVPN, with a free plan for one device at a time.",
        bestFor: "People who want a free or lower-cost password manager with apps for Windows, Mac and Linux",
      },
    },
    prosCons: {
      Dashlane: {
        "Monitors 15+ billion compromised credentials with real-time alerts":
          "Watches up to five email addresses and tells you when one turns up in a breach",
        "Advanced password generator with 100+ character limit and pronounceable options":
          "Makes passwords of 4 to 40 characters, or passphrases of 3 to 8 words",
        "Dark Web Monitoring for email addresses and personal data exposure": "Premium includes the Hotspot Shield VPN",
        "One-click password change feature for supported websites":
          "Unlimited passwords, devices and sharing on both personal plans",
        "Desktop and mobile apps with offline access capability": "Friends & Family covers up to 10 people",
        "Annual premium cost of $59.99 is higher than competitors":
          "No free plan and no monthly billing, and it costs more than NordPass",
        "Free plan limited to 50 passwords, requiring upgrade for more":
          "Encrypted vaults of fewer than 20 personal users were copied in an attack in 2026",
      },
      NordPass: {
        "Annual premium at $29.99 offers 50% savings compared to Dashlane":
          "A year costs less than Dashlane in the US App Store",
        "Unlimited passwords on free tier with all core features enabled": "The free plan stores unlimited passwords",
        "Native integration with NordVPN for comprehensive privacy suite":
          "NordVPN's Complete and Prime plans include NordPass",
        "Emergency Access available on all paid tiers, not just premium": "Emergency Access on Premium and Family",
        "Uses XChaCha20 encryption, same standard as NordVPN": "Apps for Windows, Mac, Linux, iPhone and Android",
        "Breach monitoring covers 8+ billion credentials, less extensive than Dashlane":
          "The free plan keeps you logged in on one device at a time, without sharing or breach alerts",
        "Password generator limited to 64 character maximum length":
          "Advertised prices are for the first term, and the code isn't open source",
      },
    },
    faqAnswers: {
      "Which password manager is more secure?":
        "We can't name a winner. Dashlane uses AES-256 and NordPass uses XChaCha20, and with both your vault is encrypted before it leaves your device. Dashlane says it has a SOC 2 Type II audit every year. NordPass says Cure53 tested its apps and code in 2026, without giving the result in its article. In a brute force attack that began on May 31, 2026, the encrypted vaults of fewer than 20 Dashlane personal users were copied. Dashlane says a vault can't be opened without the Master Password, and that it found no evidence that its own systems were affected.",
      "Is the free version of NordPass really unlimited?":
        "Unlimited passwords, yes, but not every feature. You can install it on as many devices as you like, but stay logged in on only one at a time. Sharing, file attachments, the breach scanner and the password check need Premium. Dashlane has no free plan to compare it with: it ended on September 16, 2025.",
      "Should I choose Dashlane if I don't use NordVPN?":
        "You don't need NordVPN to use NordPass: they are separate products from the same owner. If you want a VPN and don't have one, Dashlane Premium includes Hotspot Shield. If you already pay for NordVPN's Complete or Prime plan, NordPass is part of it.",
      "What is Dark Web Monitoring and does NordPass have it?":
        "It means the maker looks through leaked data for your details and warns you. Dashlane does this for up to five email addresses, on both paid plans. NordPass has a Data Breach Scanner that looks through leaked databases for the email addresses and credit cards you list, on Premium and Family.",
      "Can I export my passwords from one manager to the other?":
        "Yes. Dashlane can export your logins to a CSV file, and NordPass can import one. It works the other way too: Dashlane's web version has an import button for CSV files. A CSV file isn't encrypted, so delete it once the move is done.",
    },
    sources: [
      { claim: "Dashlane Premium, 1 year, $64.99 in the US App Store", url: DASHLANE_APP_STORE },
      { claim: "Dashlane's two personal plans, 10 people on Friends & Family, VPN, 1 GB of files, no monthly billing", url: DASHLANE_PLANS },
      { claim: "Dashlane ended its free plan on September 16, 2025", url: DASHLANE_FREE_END },
      { claim: "Dashlane's 14-day Premium trial", url: DASHLANE_TRIAL },
      { claim: "Dashlane's advisory on the attack of May 31, 2026", url: DASHLANE_INCIDENT },
      { claim: "Dashlane's encryption, generator length, and monitoring for up to five email addresses", url: DASHLANE_SECURITY },
      { claim: "Dashlane's yearly SOC 2 Type II audit and ISO 27001 certificate", url: DASHLANE_COMPLIANCE },
      { claim: "Dashlane on the web, Android, iPhone and macOS", url: DASHLANE_FEATURES },
      { claim: "Dashlane imports and exports CSV files", url: DASHLANE_TOUR },
      { claim: "Dashlane no longer offers its emergency contact feature", url: DASHLANE_TRUSTED },
      { claim: "NordPass 12-month plans from $31.99 to $35.99 in the US App Store", url: NORDPASS_APP_STORE },
      { claim: "NordPass plans: Free, Premium and Family for 6 people, sold for 1 or 2 years, breach scanner on Premium and Family", url: NORDPASS_PLANS },
      { claim: "NordPass Free: one active session on one device; what Premium adds", url: NORDPASS_VERSIONS },
      { claim: "NordPass Free stores unlimited passwords", url: NORDPASS_REVIEW },
      { claim: "NordPass's breach scanner looks for email addresses and credit cards", url: NORDPASS_SCANNER },
      { claim: "NordPass Emergency Access on Premium and Family, with a 7-day wait", url: NORDPASS_EMERGENCY },
      { claim: "NordPass: 3 GB of files per Premium user", url: NORDPASS_FILES },
      { claim: "NordPass's Cure53, SOC 2 and ISO 27001 checks", url: NORDPASS_AUDIT },
      { claim: "NordPass's platforms, XChaCha20 and closed source", url: NORDPASS_MANAGER },
      { claim: "NordPass imports CSV files", url: NORDPASS_DESKTOP },
      { claim: "Nord Security owns NordVPN and NordPass", url: NORDVPN_ABOUT },
      { claim: "NordPass is part of NordVPN's Complete and Prime plans", url: NORDVPN_PRICING },
    ],
    retiredClaims: ["$59.99", "$29.99", "billion", "50 passwords", "100+", "64 char", "50%", "87.5%", "No native VPN", "One-click", "all core features", "does not offer Dark Web"],
  },
};
