// 1Password vs Bitwarden (/compare/1password-vs-bitwarden), checked Dec 31, 2026.
//
// The page had both prices wrong (1Password at $36 a year, now $47.88; Bitwarden Premium at
// $10, now $19.80), gave 1Password a free plan it doesn't have, and had emergency access the
// wrong way round: Bitwarden has it, 1Password doesn't. It said neither had been breached,
// but both had a security incident in 2026. G2 scores and "690M+" had no source we could read.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const OP_PRICING = "https://1password.com/pricing/password-manager";
const OP_SECRET_KEY = "https://support.1password.com/secret-key/";
const OP_RECOVERY = "https://support.1password.com/forgot-account-password/";
const OP_AUDITS = "https://support.1password.com/security-assessments/";
const OP_BILLING = "https://support.1password.com/membership-billing-policy/";
const OP_INCIDENT = "https://1password.com/blog/update-on-nov-2026-security-incident";
const BW_PRICING = "https://bitwarden.com/pricing/";
const BW_PREMIUM = "https://bitwarden.com/blog/bitwarden-launches-enhanced-premium-plan/";
const BW_REPORTS = "https://bitwarden.com/help/reports/";
const BW_EMERGENCY = "https://bitwarden.com/help/emergency-access/";
const BW_NEW_DEVICE = "https://bitwarden.com/help/new-device-verification/";
const BW_AUDITS = "https://bitwarden.com/help/is-bitwarden-audited/";
const BW_OPEN_SOURCE = "https://bitwarden.com/open-source/";
const BW_SELF_HOST = "https://bitwarden.com/help/self-host-an-organization/";
const BW_DOWNLOAD = "https://bitwarden.com/download/";
const BW_INCIDENT = "https://community.bitwarden.com/t/bitwarden-statement-on-checkmarx-supply-chain-incident/96127";

const OP_INCIDENT_TEXT =
  "In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.";
const BW_INCIDENT_TEXT =
  "In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed.";

export const ONEPASSWORD_VS_BITWARDEN: Record<string, CompareContentOverride> = {
  "1password-vs-bitwarden": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "1Password vs Bitwarden 2026: Price, Free Plan and Security",
    metaDescription:
      "Compare 1Password and Bitwarden: yearly price, free plan, family plans, breach alerts, emergency access, open source code, and the 2026 incidents.",
    shortAnswer:
      "Bitwarden is an open source password manager with a free plan for unlimited passwords, and its Premium plan costs $19.80 a year. 1Password has no free plan. It costs $47.88 a year for one person, with a lower price for new customers in the first year, and adds a Secret Key for new devices and Travel mode. Both had a security incident in 2026. 1Password says no vault contents were accessed, and Bitwarden says it found no evidence of it.",
    verdict:
      "Choose Bitwarden if you want a free plan you can stay on, the lower yearly price, an emergency contact, code that anyone can read, or a server of your own. Choose 1Password if you will pay more for the Secret Key, breach alerts on every plan and Travel mode, which hides vaults you choose when you cross a border.",
    quickAnswerWinnerName: null,

    keyDifferences: {
      "Annual Cost (Individual)": {
        label: "Price for One Person, Billed Yearly",
        entityAValue: "$47.88 a year ($3.99 a month). An offer for new customers makes the first year $2.99 a month, paid for the year",
        entityBValue: "Free, or Premium at $19.80 a year before tax",
        winner: "b",
      },
      "Source Code Transparency": {
        label: "Public Source Code",
        entityAValue: "No. It offers the reports of its yearly outside tests through its Trust Center",
        entityBValue: "Yes: the server and all the apps are on GitHub",
        winner: "b",
      },
      "Threat Monitoring (Watchtower)": {
        label: "Breach Alerts",
        entityAValue: "Watchtower warns about breached websites and weak or reused passwords, on every plan",
        entityBValue: "A data breach report on every plan; alerts and reports on weak, reused and exposed passwords need Premium",
        winner: "a",
      },
      "Supported Platforms": {
        entityAValue: "Windows, Mac, Linux, iPhone, Android, Apple Watch and browser extensions",
        entityBValue: "Windows, Mac, Linux, iPhone, Android, browser extensions, web and command line",
        winner: "tie",
      },
      "Free Tier Password Limit": {
        label: "Free Plan",
        entityAValue: "No, only a 14-day trial without a card",
        entityBValue: "Yes: unlimited logins and devices, and sharing with one other person",
        winner: "b",
      },
      "Emergency Access Feature": {
        label: "Emergency Access",
        entityAValue:
          "No emergency contact. A recovery code gets you back in, and on Families an organizer can recover your account",
        entityBValue: "Yes, on Premium and Families: a trusted contact can ask for access, after a wait you set",
        winner: "b",
      },
    },
    dropKeyDifferences: ["User Interface Rating (G2)"],

    keepAttributeSlugs: [
      "file-storage-per-user",
      "family-plan-user-accounts",
      "source-code",
      "password-generator-customization",
      "vault-breach-history",
    ],
    attributeUnits: {
      "file-storage-per-user": null,
      "family-plan-user-accounts": null,
      "source-code": null,
      "password-generator-customization": null,
      "vault-breach-history": null,
    },
    attributeNames: {
      "file-storage-per-user": "File Storage per Person",
      "family-plan-user-accounts": "Family Plan, Billed Yearly",
      "source-code": "Your Own Server",
      "password-generator-customization": "Signing In on a New Device",
      "vault-breach-history": "Security Incident in 2026",
    },
    attributes: {
      "file-storage-per-user": {
        "1Password": { valueText: "1 GB", valueNumber: null, winner: false },
        Bitwarden: { valueText: "5 GB on Premium and Families", valueNumber: null, winner: true },
      },
      "family-plan-user-accounts": {
        "1Password": { valueText: "5 people for $71.88 a year ($5.99 a month)", valueNumber: null, winner: false },
        Bitwarden: { valueText: "Up to 6 people for $47.88 a year ($3.99 a month), before tax", valueNumber: null, winner: true },
      },
      "source-code": {
        "1Password": { valueText: "Not listed among its plans", winner: false },
        Bitwarden: { valueText: "Yes, with Docker", winner: true },
      },
      "password-generator-customization": {
        "1Password": { valueText: "Account password and Secret Key", winner: false },
        Bitwarden: { valueText: "Master password and a code sent by email, or your own two-step login", winner: false },
      },
      "vault-breach-history": {
        "1Password": {
          valueText: "November: names, email addresses and other account records of some customers copied. No vault contents, it says",
          winner: false,
        },
        Bitwarden: {
          valueText: "April: a harmful copy of its command-line tool on npm for about an hour and a half. No evidence of access to vaults, it says",
          winner: false,
        },
      },
    },

    entityText: {
      "1Password": {
        shortDesc: "Paid password manager with a Secret Key for new devices, breach alerts and Travel mode.",
        bestFor: "People and families who are happy to pay, travel with sensitive logins, or want a second key on their account",
      },
      Bitwarden: {
        shortDesc: "Open source password manager with a free plan for unlimited passwords.",
        bestFor: "People who want a free or low-cost password manager, open code, or their own server",
      },
    },
    prosCons: {
      "1Password": {
        "Watchtower threat monitoring scans 690M+ compromised credential databases in real-time":
          "Watchtower warns you about breached websites and weak or reused passwords, on every plan",
        "Emergency Access allows designating trusted contacts to access vault if incapacitated":
          "A Secret Key protects your account: a new device needs it as well as your password",
        "Industry-leading UX with 4.7/5 G2 rating across 3,400+ reviews":
          "You can share a login with someone who doesn't use 1Password",
        "Zero-knowledge encryption with annual SOC 2 Type II compliance audits":
          "Everything in a vault is encrypted, web addresses and titles too",
        "Integrated travel mode for temporarily removing sensitive items before international travel":
          "Travel mode hides the vaults you choose when you cross a border",
        "$36/year cost is 3.6x higher than Bitwarden":
          "No free plan, and $47.88 a year costs more than twice as much as Bitwarden Premium",
        "Closed-source code limits independent security verification by security researchers":
          "The code isn't public, and an attacker copied names, email addresses and other account records of some customers in November 2026",
        "No self-hosting option available": "No emergency contact who can ask for access to your vault",
      },
      Bitwarden: {
        "Open-source code (GitHub) allows independent security audits and community contributions":
          "The code of the server and all the apps is public on GitHub",
        "Self-hosting option available for users wanting full data control and compliance requirements":
          "You can run it on your own server",
        "Only $10/year for premium, or completely free with unlimited passwords in cloud version":
          "The free plan has no limit on logins or devices, and Premium costs $19.80 a year",
        "Community-driven development with regular updates and transparent roadmap":
          "With Premium, a trusted contact can ask for access to your vault in an emergency",
        "Business and enterprise plans starting at $3/user/month":
          "Business plans start at $4 per user a month, billed yearly",
        "Basic password breach checking lacks advanced threat intelligence of 1Password Watchtower":
          "On the free plan you only get the data breach report, and reports on weak or reused passwords need Premium",
        "Lower user interface rating (4.5/5 vs 1Password's 4.7/5) with less refined animations":
          "Without an internet connection you can read your vault, but not change it",
        "Smaller ecosystem of integrations compared to 1Password's extensive app partnerships":
          "A harmful copy of its command-line tool was handed out through npm for about an hour and a half in April 2026",
      },
    },

    fanoutFaqs: [
      {
        question: "Did 1Password or Bitwarden have a security incident in 2026?",
        answer: `Yes, both did. ${OP_INCIDENT_TEXT} ${BW_INCIDENT_TEXT} 1Password told customers that they don't need to change anything in their account, and to be wary of unexpected emails and calls about 1Password. Bitwarden said that only people who installed that version through npm during that time were affected.`,
      },
    ],
    faqAnswers: {
      "Is Bitwarden really free?":
        "Yes. Bitwarden's free plan has no end date, and no limit on logins or devices. It includes passkeys, and you can share with one other person. Premium costs $19.80 a year and adds 5 GB for files, a built-in authenticator for login codes, emergency access and reports on weak, reused and exposed passwords. 1Password has no free plan, only a 14-day trial.",
      "Is 1Password worth paying for over Bitwarden?":
        "It depends on whether you will use what it adds. 1Password costs $47.88 a year for one person, against $19.80 for Bitwarden Premium. For that you get a Secret Key that protects your account on new devices, Watchtower alerts and Travel mode. For a family, 1Password covers 5 people for $71.88 a year, and Bitwarden covers up to 6 for $47.88. New 1Password customers pay less in the first year. If price matters most, choose Bitwarden.",
      "Can I self-host Bitwarden?":
        "Yes. Bitwarden runs on your own server with Docker. If you want to share passwords there as an organization, you need the Families or Enterprise plan. You also take on the updates and backups yourself. 1Password doesn't list a self-hosted version among its plans.",
      "Which is safer: 1Password or Bitwarden?":
        "Both encrypt your vault so that the maker can't read it, and neither has reported that anyone got into customers' vaults in its 2026 incident. On a new device, 1Password asks for a Secret Key as well as your password. Bitwarden sends a code to your email, unless you use two-step login or have turned the check off. Bitwarden's code is public, and it lists several outside tests in 2025, by Cure53 and ETH Zurich among others. 1Password offers its yearly test reports through its Trust Center. Both have SOC 2 Type 2 and ISO 27001. With either one, use a long password you use nowhere else, and switch on two-step login.",
    },

    expertAnalysisReplacements: {
      "1Password and Bitwarden are two of the most respected password managers available in 2026 — both capable of securing login credentials, payment cards, and sensitive documents across all devices. The fundamental divide between them is business model: 1Password is a polished commercial product; Bitwarden is open-source software with a freemium tier that covers most use cases at no cost. The right choice depends heavily on budget, team size, and how much value you place on audited open-source code.":
        "1Password and Bitwarden do the same job: they keep your passwords, cards and notes in an encrypted vault and fill in your logins on all your devices. They differ in how you pay and in what you can check. 1Password is a paid product with closed code. Bitwarden is open source and has a free plan with no limit on logins or devices. The right choice depends on your budget, on how many people will use it, and on how much you care about open code.",
      "1Password: Founded in 2005, 1Password is the most widely recommended premium password manager by security professionals and productivity enthusiasts. 1Password 8, the current generation, runs natively on macOS, Windows, iOS, Android, Linux, and via browser extensions for Chrome, Firefox, Safari, and Edge. Key features: Travel Mode (hide specific vaults when crossing borders), Watchtower (breach monitoring, weak password detection, 2FA setup alerts), passkey storage, 1Password for SSH & Git (developer credential management), and Secrets Automation for engineering teams. Pricing: $2.99/month individual (billed annually at $35.88/year); $4.99/month for families (up to 5 users, billed annually). 1Password Teams and Business plans add admin controls, security audit dashboards, and Active Directory/OKTA integration. 1Password's UI is consistently rated best-in-class: the vault browser, item editing workflow, and Quick Access search feel refined. A $2.99/month subscription is higher than competitors but justified for users who value seamless UX and the breadth of the feature set. Weakness: no permanent free tier; all accounts require payment after a trial.":
        "1Password: There is no free plan, only a 14-day trial without a card. Individual costs $3.99 a month billed yearly, which is $47.88 a year. Families costs $5.99 a month billed yearly, $71.88 a year, for 5 people. New customers who pay yearly on 1Password's website get a lower price for the first year only. You can also pay by the month. It has apps for Windows, Mac, Linux, iPhone, Android and Apple Watch, and extensions for Chrome, Safari, Edge, Firefox and Brave. On a new device you need a Secret Key as well as your account password. Watchtower warns you about breached websites and weak or reused passwords, and Travel mode hides the vaults you choose when you cross a border. 1Password also has tools for developers, such as storing SSH keys. Its weak points: no free plan, code that isn't public, and no emergency contact. In November 2026, 1Password said an attacker who got into an employee's GitHub account ran code on its live service, and copied source code and account records of some customers, such as names and email addresses. It says vault contents were not accessed.",
      "Bitwarden: Bitwarden is open-source (AGPL license) and independently audited by Cure53, making it the most transparent password manager among the leading options. The free personal plan is genuinely unlimited: unlimited passwords, unlimited devices, unlimited syncing — differentiating it from Dashlane and LastPass, which gate multi-device sync behind paid tiers. Bitwarden Premium costs $10/year (approximately $0.83/month) and adds TOTP authenticator storage, advanced 2FA options (YubiKey, FIDO2), encrypted file attachments, and Bitwarden Send (secure encrypted sharing). Bitwarden Families at $40/year covers up to 6 users. Bitwarden also offers a self-hosting option for users who want full control over their vault data — a unique offering no other major password manager matches for security-conscious power users. Weakness: the interface, while functional, is less polished than 1Password; some features like inline autofill feel less seamless on mobile compared to 1Password.":
        "Bitwarden: The code of the server and all the apps is public, and Bitwarden lists several outside tests in 2025, by Cure53 and ETH Zurich among others. The free plan has no limit on logins or devices. Premium costs $19.80 a year before tax and adds 5 GB for files, a built-in authenticator for login codes, emergency access and reports on weak, reused and exposed passwords. Families costs $47.88 a year for up to 6 people. For companies, Teams is $4 and Enterprise $6 per user a month, billed yearly. You can also run Bitwarden on your own server. Its weak points: most vault reports need Premium, and without an internet connection you can read your vault but not change it. In April 2026, a harmful copy of Bitwarden's command-line tool, version 2026.4.0, was handed out through npm for about an hour and a half. Bitwarden says it found no evidence that vault data was accessed.",
      "The 2026 choice: Bitwarden wins on value — the free tier is unmatched, and $10/year Premium is the best-priced password manager upgrade available. Bitwarden's open-source auditability is the right choice for security-minded users who distrust closed-source vaults. 1Password wins on user experience refinement, Travel Mode for frequent border crossers, and team/enterprise features for organizations that need deeper admin controls. For budget-conscious individuals and families, Bitwarden at $40/year for 6 users is an exceptional value that 1Password's $60/year family plan cannot match.":
        "The 2026 choice: Bitwarden costs less at every step. One person can stay on the free plan, Premium is less than half the price of 1Password Individual, and the family plan covers one more person for less money. 1Password asks for more and gives you the Secret Key, alerts on every plan and Travel mode in return. If you are unsure, start with Bitwarden's free plan, since it has no end date, and try 1Password for 14 days. Both can import the logins you already have.",
    },

    sources: [
      {
        claim:
          "1Password: Individual $3.99 and Families $5.99 a month billed yearly, lower first-year prices for new customers, 14-day trial, 1 GB, apps, Travel mode and Watchtower",
        url: OP_PRICING,
      },
      { claim: "1Password's monthly or yearly billing", url: OP_BILLING },
      { claim: "1Password's Secret Key is needed on a new device", url: OP_SECRET_KEY },
      { claim: "1Password's ways to recover an account: recovery code, family organizer, Emergency Kit", url: OP_RECOVERY },
      { claim: "1Password's certificates and yearly outside tests", url: OP_AUDITS },
      { claim: "1Password's statement on the incident of November 2026", url: OP_INCIDENT },
      { claim: "Bitwarden: Premium $19.80 a year, Families $47.88 a year for up to 6 people, Teams $4 and Enterprise $6", url: BW_PRICING },
      { claim: "Bitwarden's free plan: unlimited logins and devices, passkeys, sharing with one other person", url: BW_PREMIUM },
      { claim: "Bitwarden's data breach report is free, and most other vault reports need Premium", url: BW_REPORTS },
      { claim: "Bitwarden's emergency access", url: BW_EMERGENCY },
      { claim: "Bitwarden's code by email on a new device", url: BW_NEW_DEVICE },
      { claim: "Bitwarden's outside security tests in 2025", url: BW_AUDITS },
      { claim: "Bitwarden's public code and self-hosting", url: BW_OPEN_SOURCE },
      { claim: "Bitwarden in Docker on your own server, and which organizations can move there", url: BW_SELF_HOST },
      { claim: "Bitwarden's apps and browser extensions", url: BW_DOWNLOAD },
      { claim: "Bitwarden's read-only offline access", url: "https://bitwarden.com/blog/configuring-bitwarden-clients-for-offline-access/" },
      { claim: "Bitwarden's statement on the npm incident of April 22, 2026", url: BW_INCIDENT },
    ],
    retiredClaims: [
      "$36/year", "$35.88", "$2.99/month", "$4.99", "$59.88", "$60/year", "$40/year", "$10/year", "$0.83", "$3/user",
      "690M", "4.7/5", "4.5/5", "3,400", "1,800", "Never breached", "known vault breach", "34-character", "33%", "10GB",
      "best-in-class", "1GB RAM", "3.6x",
    ],
  },
};
