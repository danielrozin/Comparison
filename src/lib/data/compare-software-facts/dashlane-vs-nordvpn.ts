// Dashlane vs NordVPN (/compare/dashlane-vs-nordvpn), checked Dec 31, 2026.
//
// A password manager against a VPN: the page now says at the top that they do different
// jobs. Wrong before: Dashlane at $4.99 a month (yearly billing only, $64.99 in the US App
// Store), 6 devices (unlimited), "not a VPN" (Premium includes Hotspot Shield), Deloitte
// as Dashlane's auditor (no name is given); NordVPN at $3.59, 5,700 servers in 60
// countries, yearly audits by Deloitte and PwC. Lines on getting around regional
// restrictions are gone.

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
const NORDVPN_PRICING = "https://nordvpn.com/pricing/";
const NORDVPN_TRIAL = "https://nordvpn.com/risk-free-vpn/";
const NORDVPN_SERVERS = "https://nordvpn.com/servers/";
const NORDVPN_AUDIT = "https://nordvpn.com/blog/nordvpn-no-logs-assurance-engagement-2025/";
const NORDVPN_INCIDENT = "https://nordvpn.com/blog/official-response-datacenter-breach/";
const NORDVPN_ABOUT = "https://nordvpn.com/about-us/";

export const DASHLANE_VS_NORDVPN: Record<string, CompareContentOverride> = {
  "dashlane-vs-nordvpn": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Dashlane is a password manager and NordVPN is a VPN. See what each one does, where they overlap, what they cost and which one you need.",
    shortAnswer:
      "These two do different jobs. Dashlane is a password manager: it stores your logins and fills them in. NordVPN is a VPN: it encrypts your internet connection and hides your IP address from the sites you visit. They overlap a little, because Dashlane Premium includes a VPN and NordVPN's Complete plan includes a password manager, NordPass.",
    verdict:
      "Choose Dashlane if your problem is weak, repeated or forgotten passwords. Choose NordVPN if you want to keep your browsing private on public Wi-Fi or from your internet provider. If you need both, look at the overlap before you buy two subscriptions: Dashlane Premium comes with the Hotspot Shield VPN, and NordVPN's Complete and Prime plans come with NordPass.",
    quickAnswerTldr:
      "They aren't alternatives. Dashlane looks after your passwords, and NordVPN looks after your internet connection. For most people, the question is which problem they have, not which product is better.",
    quickAnswerKeyFact:
      "Each has a plan that covers part of the other's job: Dashlane Premium includes the Hotspot Shield VPN, and NordVPN Complete includes the NordPass password manager.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason: "There is no winner, because one is a password manager and the other is a VPN.",

    keyDifferences: {
      "Primary Function": {
        entityAValue: "Stores your logins, fills them in and warns you about breaches",
        entityBValue: "Encrypts your internet connection and hides your IP address",
        winner: "tie",
      },
      "Starting Price (Monthly)": {
        label: "Price",
        entityAValue: "$64.99 a year for Premium in the US App Store, billed yearly only",
        entityBValue:
          "Basic renews at $139.08 a year. The offer now is $2.99 a month on 2 years, with $80.73 up front for the first 27 months",
        winner: "tie",
      },
      "Free Tier Availability": {
        label: "Trying It First",
        entityAValue: "No free plan; a 14-day trial of Premium, without the VPN",
        entityBValue:
          "No free plan; a 30-day money-back guarantee, and a 7-day trial on 1- and 2-year Prime plans for new customers in the US and some other countries",
        winner: "tie",
      },
      "Password Storage Limit": {
        label: "Passwords",
        entityAValue: "Unlimited passwords",
        entityBValue: "None in the VPN itself; NordPass comes with Complete and Prime",
        winner: "a",
      },
      "VPN Servers": {
        label: "VPN",
        entityAValue: "Hotspot Shield, included with Premium",
        entityBValue: "Its main job: more than 6,700 servers in 150 countries",
        winner: "b",
      },
      "Two-Factor Authentication (2FA)": {
        label: "Login Codes (2FA)",
        entityAValue: "Can store the codes for your other accounts",
        entityBValue: "Not part of the VPN app",
        winner: "tie",
      },
      "Security Audit Frequency": {
        label: "Outside Checks",
        entityAValue: "A SOC 2 Type II audit every year, and an ISO 27001 certificate; the auditors aren't named",
        entityBValue: "Deloitte checked its no-logs statement for the sixth time in December 2025; you need a Nord Account to read the report",
        winner: "tie",
      },
    },

    keepAttributeSlugs: [
      "primary-security-function",
      "monthly-subscription-cost-standard-plan-",
      "maximum-passwords-stored",
      "vpn-server-count",
      "simultaneous-device-connections",
    ],
    attributeUnits: {
      "monthly-subscription-cost-standard-plan-": null,
      "maximum-passwords-stored": null,
      "vpn-server-count": null,
      "simultaneous-device-connections": null,
    },
    attributeNames: {
      "primary-security-function": "What It Protects",
      "monthly-subscription-cost-standard-plan-": "Regular Yearly Price",
      "maximum-passwords-stored": "Password Manager",
      "vpn-server-count": "VPN Included",
      "simultaneous-device-connections": "Devices on One Account",
    },
    attributes: {
      "primary-security-function": {
        Dashlane: { valueText: "Your logins", winner: false },
        NordVPN: { valueText: "Your internet connection", winner: false },
      },
      "monthly-subscription-cost-standard-plan-": {
        Dashlane: { valueText: "$64.99 for Premium in the US App Store", valueNumber: null, winner: false },
        NordVPN: { valueText: "$139.08 when Basic renews", valueNumber: null, winner: false },
      },
      "maximum-passwords-stored": {
        Dashlane: { valueText: "Yes, unlimited passwords", winner: true },
        NordVPN: { valueText: "NordPass, on Complete and Prime only", winner: false },
      },
      "vpn-server-count": {
        Dashlane: { valueText: "Hotspot Shield, with Premium", valueNumber: null, winner: false },
        NordVPN: { valueText: "Yes, on every plan", valueNumber: null, winner: true },
      },
      "simultaneous-device-connections": {
        Dashlane: { valueText: "Unlimited", valueNumber: null, winner: true },
        NordVPN: { valueText: "10 at once", valueNumber: null, winner: false },
      },
    },

    entityText: {
      Dashlane: {
        shortDesc: "Paid password manager for your browser and phone, with dark web monitoring and a VPN.",
        bestFor: "People who want strong, different passwords everywhere without having to remember them",
      },
      NordVPN: {
        shortDesc: "VPN that encrypts your internet connection, with servers in 150 countries.",
        bestFor: "People who want more privacy on public Wi-Fi and from their internet provider",
      },
    },
    prosCons: {
      Dashlane: {
        "Unlimited password storage across all plans": "Unlimited passwords, devices and sharing on both personal plans",
        "Built-in authenticator app with biometric unlock (eliminates need for separate 2FA app)":
          "Can store the two-factor codes for your other accounts",
        "Automatic breach monitoring alerts users when credentials are exposed":
          "Watches up to five email addresses and tells you when one turns up in a breach",
        "Secure digital wallet with payment method and identity storage":
          "Also keeps payment cards, IDs and secure notes, with 1 GB for files",
        "Email alias generation to protect primary email from breaches": "Premium includes the Hotspot Shield VPN",
        "No free tier—requires paid subscription to use core features":
          "No free plan since September 2025, and no monthly billing",
        "Does not encrypt internet traffic or mask IP address (not a VPN replacement)":
          "Encrypted vaults of fewer than 20 personal users were copied in an attack in 2026",
      },
      NordVPN: {
        "5,700+ VPN servers across 60 countries (as of 2026) enable geo-spoofing and regional access":
          "More than 6,700 servers in 150 countries",
        "Military-grade AES-256 encryption protects all internet traffic from ISP and network monitoring":
          "Encrypts your internet connection, so the network you're on can't see which sites you visit",
        "Integrated malware and phishing threat protection blocks known malicious sites":
          "Scam and phishing protection on every plan; blocking malware, ads and trackers starts on Complete",
        "Double VPN feature routes traffic through two servers for additional anonymity":
          "Double VPN sends your traffic through two servers",
        "Simultaneous connections on up to 10 devices with single subscription": "10 devices at once on every plan",
        "Does not store, manage, or organize passwords (not a password manager)":
          "Basic has no password manager, and renews at $139.08 a year after the first term",
        "Slightly slower internet speeds due to encryption overhead compared to unencrypted browsing":
          "Someone got into one of its rented servers in Finland in March 2018, and NordVPN made it public in October 2019",
      },
    },
    faqAnswers: {
      "Can I use Dashlane and NordVPN together?":
        "Yes. One looks after your logins and the other looks after your connection. Before you pay for both, check whether you need to: Dashlane Premium includes the Hotspot Shield VPN, and NordVPN's Complete and Prime plans include the NordPass password manager.",
      "Does Dashlane protect me on public WiFi?":
        "Your saved passwords are encrypted on your device, whatever network you use. The rest of your browsing is only covered if you turn on a VPN. Dashlane Premium includes one, Hotspot Shield. On Friends & Family, only the person who manages the plan gets it, and the 14-day trial leaves it out.",
      "Does NordVPN store or manage passwords?":
        "The VPN itself doesn't. The Complete and Prime plans include NordPass, a separate password manager with the same owner, Nord Security. Basic doesn't include it.",
      "Which is more important for security: a password manager or VPN?":
        "They protect against different things. A password manager helps when a site you use is breached, because each account has its own password. A VPN hides what you do online from the network you're on and from your internet provider. If you use the same password in several places, start with the password manager: a VPN can't fix that.",
      "Are Dashlane and NordVPN audited for security?":
        "Yes, in different ways. Dashlane says it has a SOC 2 Type II audit every year and an ISO 27001 certificate, and doesn't name the auditors on that page. Deloitte checked NordVPN's no-logs statement for the sixth time in December 2025. The full report is open only to people with a Nord Account. Both have had an incident. In a brute force attack that began on May 31, 2026, the encrypted vaults of fewer than 20 Dashlane personal users were copied. Dashlane says a vault can't be opened without the Master Password, and that it found no evidence that its own systems were affected. In March 2018 someone got into one rented NordVPN server in Finland. NordVPN made it public in October 2019 and says no user credentials were affected.",
    },
    sources: [
      { claim: "Dashlane Premium, 1 year, $64.99 in the US App Store", url: DASHLANE_APP_STORE },
      { claim: "Dashlane's personal plans: unlimited logins and devices, 2FA codes, 1 GB of files, Hotspot Shield VPN, no monthly billing", url: DASHLANE_PLANS },
      { claim: "Dashlane ended its free plan on September 16, 2025", url: DASHLANE_FREE_END },
      { claim: "Dashlane's 14-day Premium trial, without the VPN", url: DASHLANE_TRIAL },
      { claim: "Dashlane's advisory on the attack of May 31, 2026", url: DASHLANE_INCIDENT },
      { claim: "Dashlane encrypts on your device and watches up to five email addresses", url: DASHLANE_SECURITY },
      { claim: "Dashlane's yearly SOC 2 Type II audit and ISO 27001 certificate", url: DASHLANE_COMPLIANCE },
      { claim: "NordVPN Basic: $2.99 a month on 2 years, $80.73 up front for 27 months, renews at $139.08 a year; what each plan includes, 10 devices, 30-day guarantee", url: NORDVPN_PRICING },
      { claim: "NordVPN's 7-day trial on 1- and 2-year Prime plans", url: NORDVPN_TRIAL },
      { claim: "NordVPN: more than 6,700 servers in 150 countries, Double VPN", url: NORDVPN_SERVERS },
      { claim: "Deloitte's sixth check of NordVPN's no-logs statement", url: NORDVPN_AUDIT },
      { claim: "NordVPN on the server accessed in March 2018", url: NORDVPN_INCIDENT },
      { claim: "Nord Security owns NordVPN and NordPass", url: NORDVPN_ABOUT },
    ],
    retiredClaims: ["$4.99", "$3.59", "$43.08", "5,700", "60 countries", "PwC", "6 devices", "geo-spoofing", "geographic restrictions", "Military-grade", "audited by Deloitte", "not a VPN"],
  },
};
