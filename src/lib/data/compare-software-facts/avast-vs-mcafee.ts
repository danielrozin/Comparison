// Avast vs McAfee (/compare/avast-vs-mcafee), checked Dec 31, 2026. US prices.
//
// Detection rates (98.3% vs 96.8%), CPU figures, prices and "10 devices" on both had no source.
// Avast One changed in 2026: it is now a free app that opens Avast's other apps, not a plan with
// tiers. The page also said Avast offers no phone help without Premium and McAfee gives it to free
// users, and that McAfee puts identity theft cover on every plan: it starts with McAfee+ Advanced.
// Added: the FTC's 2024 order over the sale of Avast users' browsing data.
// McAfee's site fills in its prices by script: the plan prices were read in a browser on December 31, 2026
// (see best-antivirus-blog.ts). Check the live price before publishing.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const AVAST_FAQ = "https://support.avast.com/en-us/article/new-one-faq";
const AVAST_STORE = "https://www.avast.com/en-us/store";
const AVAST_CARE = "https://support.avast.com/en-us/article/avast-expert-care";
const FTC =
  "https://www.ftc.gov/news-events/news/press-releases/2024/06/ftc-finalizes-order-avast-banning-it-selling-or-licensing-web-browsing-data-advertising-requiring-it";
const MCAFEE_PLAN = "https://www.mcafee.com/en-us/antivirus/mcafee-total-protection.html";
const MCAFEE_DEALS = "https://www.mcafee.com/en-us/deals/";
const MCAFEE_MOBILE = "https://www.mcafee.com/en-us/antivirus/mobile.html";
const AVTEST = "https://www.av-test.org/en/antivirus/home-windows/";
const AVC_REAL = "https://av-comparatives.org/tests/real-world-protection-test-july-october-2026/";
const AVC_SPEED = "https://av-comparatives.org/tests/performance-test-september-2026/";
const PERMIRA =
  "https://www.permira.com/news-and-insights/news/investor-group-led-by-advent-international-and-permira-completes-acquisition-of-mcafee";
const GEN_BRANDS =
  "https://investor.gendigital.com/news/news-details/2025/Gen-Brands-Norton-Avast-AVG-and-Avira-Earn-16-Award-Recognitions-Across-Third-Party-Testing-Institutions-AV-Comparatives-AV-Test-and-AVLab/default.aspx";

const MCAFEE_IDENTITY = "Leak alerts in every plan; cover for losses from McAfee+ Advanced ($1 million), not in New York";

export const AVAST_VS_MCAFEE: Record<string, CompareContentOverride> = {
  "avast-vs-mcafee": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Avast vs McAfee 2026: Free App or Paid Plan?",
    metaDescription:
      "Avast or McAfee? What Avast One is now, fall 2026 lab tests, first-year and renewal prices, VPN and identity cover, from the makers' own pages.",
    shortAnswer:
      "Avast suits you if you want free antivirus and to pay only for what you add. McAfee suits you if you want a VPN, a password manager and leak alerts in one paid plan for several devices. Both scored 18 out of 18 at AV-TEST in September and October 2026. Avast One is no longer a plan with tiers: it is now a free app from which you open Avast Free Antivirus and Avast's paid products. In 2024, the US Federal Trade Commission (FTC) banned Avast from selling browsing data for advertising, after saying that it had sold its users' data.",
    verdict:
      "Choose Avast if a free antivirus is enough, or if you have one computer: Avast Premium Security costs $79.99 a year for one computer and one phone, after a first year at $49.08. Weigh that against its past, because the FTC ordered Avast to pay $16.5 million in 2024 over the sale of browsing data. Choose McAfee if you want more devices and extras in one plan: Total Protection Essential covers five devices for $119.99 a year, after a first year at $39.99.",
    quickAnswerTldr:
      "Avast gives you free antivirus and sells the extras one by one. McAfee sells a package with a VPN, a password manager and leak alerts.",
    quickAnswerKeyFact:
      "Both scored 18 out of 18 at AV-TEST in September and October 2026. In AV-Comparatives' July to October test, Avast blocked 100% of 400 attacks and McAfee 99.0%.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "The lab results are close, so it depends on whether you want free antivirus or a paid package for several devices.",

    keyDifferences: {
      "Malware Detection Rate (2025)": {
        label: "Attacks Blocked (AV-Comparatives, July to October 2026)",
        entityAValue: "100% of 400, with 5 false alarms (ADVANCED+ award)",
        entityBValue: "99.0% of 400, with 2 false alarms (ADVANCED+ award)",
        winner: "tie",
      },
      "Annual Price (US, Basic)": {
        label: "Yearly Price of the Basic Paid Plan",
        entityAValue: "Premium Security, 1 computer and 1 phone: $79.99 a year, first year $49.08",
        entityBValue: "Total Protection Basic, 1 device: $89.99 a year, first year $29.99",
        winner: "tie",
      },
      "System Performance Impact": {
        label: "Impact on PC Speed, Lower Is Better (AV-Comparatives, September 2026)",
        entityAValue: "Score of 5.2 (ADVANCED+ award)",
        entityBValue: "Score of 3.1, the lowest of 20 products (ADVANCED+ award)",
        winner: "b",
      },
      "Identity Theft Protection": {
        entityAValue: "Free leak alerts for one email address on phones; Secure Identity, sold separately: $109.99 a year for one person, first year $89.88",
        entityBValue: MCAFEE_IDENTITY,
        winner: "b",
      },
      "VPN Data Limit (Free Tier)": {
        label: "VPN",
        entityAValue: "With Avast Ultimate ($109.99 a year for 1 computer and 1 phone, first year $49.08) or bought alone",
        entityBValue: "Part of Total Protection and McAfee+; unlimited on phones, and no data limit named for computers",
        winner: "b",
      },
      "24/7 Phone Support": {
        label: "Phone Support",
        entityAValue: "For paying customers; free users can buy Expert Care, open day and night",
        entityBValue: "Free by phone, chat or online",
        winner: "b",
      },
      "Devices Covered (Basic Plan)": {
        label: "Free Version",
        entityAValue: "Free protection for Windows, Mac, Android and iPhone",
        entityBValue: "A 30-day trial and a one-off scanner for computers; a free phone app with a Wi-Fi check and a VPN",
        winner: "a",
      },
    },

    keepAttributeSlugs: ["annual-price-basic-standard-plan-", "24-7-phone-support", "malware-detection-rate"],
    attributeNames: {
      "annual-price-basic-standard-plan-": "Plan for Many Devices",
      "24-7-phone-support": "Money Back",
      "malware-detection-rate": "Owner",
    },
    attributeUnits: {
      "annual-price-basic-standard-plan-": null,
      "24-7-phone-support": null,
      "malware-detection-rate": null,
    },
    attributes: {
      "annual-price-basic-standard-plan-": {
        "Avast One": { valueText: "10 devices: $109.99 a year (Premium Security), first year $69.48", valueNumber: null, winner: false },
        "McAfee Total Protection": {
          valueText: "Unlimited devices: $149.99 a year (McAfee+ Premium), first year $49.99",
          valueNumber: null,
          winner: false,
        },
      },
      "24-7-phone-support": {
        "Avast One": { valueText: "Within 30 days of the first payment or a yearly renewal", valueNumber: null, winner: false },
        "McAfee Total Protection": {
          valueText: "Within 60 days of a renewal, 30 days of a first purchase",
          valueNumber: null,
          winner: true,
        },
      },
      "malware-detection-rate": {
        "Avast One": { valueText: "Gen, which also owns Norton, AVG and LifeLock", valueNumber: null, winner: false },
        "McAfee Total Protection": { valueText: "Private investors, led by Advent International and Permira", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Avast One": {
        shortDesc: "Free app that opens Avast's antivirus and its paid security, privacy and clean-up tools.",
        bestFor: "People who want free antivirus, or who would rather add single tools than buy a package.",
      },
      "McAfee Total Protection": {
        shortDesc: "Antivirus with a VPN, a password manager and leak alerts. McAfee+ is the bigger version, for unlimited devices.",
        bestFor: "Households with several devices that want a VPN, passwords and leak alerts in one plan.",
      },
    },
    prosCons: {
      "Avast One": {
        "98.3% malware detection rate (2025)": "18 out of 18 points at AV-TEST (September and October 2026)",
        "3–5% CPU usage during active scans": "Blocked all 400 attacks in AV-Comparatives' July to October 2026 test",
        "Free tier includes 10-device coverage and browser extension": "Free protection for Windows, Mac, Android and iPhone",
        "Annual Basic plan at $59.99 is 33% cheaper than McAfee": "One computer and one phone for $79.99 a year, after a first year at $49.08",
        "Silent/gaming mode minimizes interruptions": "One app for all Avast products, in which you add only what you want",
        "Identity theft protection available only on Premium ($179.99/year)":
          "The FTC said Avast sold its users' browsing data, banned that in 2024 and had it pay $16.5 million",
        "Phone support not available on Base plan": "VPN and identity protection cost extra, and so does phone help if you use the free version",
      },
      "McAfee Total Protection": {
        "Identity theft protection included on all subscription tiers": "VPN, password manager and leak alerts in the basic plan",
        "24/7 phone support available to all customers": "Free customer support by phone, chat or online",
        "250 MB/month VPN allowance on free tier vs Avast's 200 MB": "Lowest impact on PC speed of 20 products (AV-Comparatives, September 2026)",
        "Password manager and secure file storage included": "18 out of 18 points at AV-TEST (September and October 2026)",
        "10-device coverage on entry-level plan": "Five devices on Total Protection Essential, unlimited on McAfee+ Premium",
        "96.8% malware detection rate trails Avast by 1.5 percentage points": "Free antivirus for computers is only a 30-day trial or a one-off scan",
        "7–10% CPU usage during scans impacts performance noticeably":
          "Prices rise steeply: Total Protection Essential goes from $39.99 in the first year to $119.99",
      },
    },

    faqAnswers: {
      "Which antivirus is lighter on system resources?":
        "McAfee, by a little. In AV-Comparatives' September 2026 test, McAfee had an impact score of 3.1, the lowest of 20 products, and Avast 5.2. Lower is better, and both earned the ADVANCED+ award.",
      "Does Avast or McAfee include identity theft protection?":
        "McAfee's plans include alerts when your details turn up in a leak. Cover for your losses starts with McAfee+ Advanced, at up to $1 million, and McAfee+ Ultimate raises it to $2 million. It isn't available in New York. Avast sells identity protection as a separate product, Secure Identity, for $109.99 a year after a first year at $89.88.",
      "How much cheaper is Avast than McAfee?":
        "For one computer, Avast is $10 a year cheaper after the first year. Avast Premium Security costs $79.99 a year for one computer and one phone, and McAfee Total Protection Basic $89.99 for one device. In the first year McAfee is cheaper, at $29.99 against $49.08. For five devices, McAfee Total Protection Essential costs $119.99 a year, after $39.99. Avast also has free antivirus. We read McAfee's plan prices on December 31, 2026. Its free trial terms name $109.99 a year after the first term, so check the renewal price at the checkout.",
      "Can I call customer support on a free plan?":
        "Not with Avast's free version: its standard support is for paying customers. Free users can buy Avast Expert Care, a yearly plan with help in English by phone or chat, day and night. McAfee says its customer support is free by phone, chat or online, but on a computer its full antivirus is only free for a 30-day trial.",
      "Which has better malware detection accuracy?":
        "They are close. Both scored 18 out of 18 at AV-TEST in September and October 2026. In AV-Comparatives' July to October test, Avast blocked all 400 attacks with 5 false alarms, and McAfee blocked 396 with 2 false alarms. Both earned the ADVANCED+ award. In its September 2026 malware test, McAfee raised 36 false alarms (STANDARD award) and Avast 15 (ADVANCED award).",
    },
    fanoutFaqs: [
      {
        question: "What happened to Avast One Silver, Gold and Platinum?",
        answer:
          "Avast One is now a free app for opening and buying Avast's separate products, so those names belong to the old version. Avast says that older Silver, Gold and Platinum subscriptions still work in the new app. On a computer, the paid plans are now Avast Premium Security and Avast Ultimate.",
      },
      {
        question: "Did Avast sell its users' data?",
        answer:
          "Yes, according to the US Federal Trade Commission. It said that Avast collected browsing data through its antivirus and browser extensions and sold it to more than 100 third parties through a subsidiary, Jumpshot. Avast closed Jumpshot in January 2020 and settled without admitting or denying this. The final order of June 2024 bans Avast from selling browsing data for advertising and orders it to pay $16.5 million.",
      },
    ],

    sources: [
      { claim: "Avast: what Avast One is now, and that Silver, Gold and Platinum plans still work in it", url: AVAST_FAQ },
      { claim: "Avast: free antivirus; prices of Premium Security, Ultimate and Secure Identity for the first year and after; refunds", url: AVAST_STORE },
      { claim: "Avast: support for paying customers, and Expert Care for free users", url: AVAST_CARE },
      { claim: "FTC: final order against Avast, $16.5 million, June 27, 2024", url: FTC },
      { claim: "McAfee: what Total Protection includes, support, refunds, no identity cover in New York; plan prices as read on December 31, 2026", url: MCAFEE_PLAN },
      { claim: "McAfee: McAfee+ plans, unlimited devices, identity cover of $1 million and $2 million, trial terms", url: MCAFEE_DEALS },
      { claim: "McAfee: what the free phone app does", url: MCAFEE_MOBILE },
      { claim: "McAfee: free one-off scanner for computers", url: "https://www.mcafee.com/learn/how-to-run-a-virus-scan/" },
      { claim: "McAfee: 30-day trial", url: "https://www.mcafee.com/en-us/antivirus/mac.html" },
      { claim: "AV-TEST: 18 of 18 points for Avast Free Antivirus and McAfee, September and October 2026", url: AVTEST },
      { claim: "AV-Comparatives: attacks blocked and false alarms, July to October 2026", url: AVC_REAL },
      { claim: "AV-Comparatives: impact on PC speed, September 2026", url: AVC_SPEED },
      { claim: "AV-Comparatives: malware protection test, September 2026", url: "https://www.av-comparatives.org/tests/malware-protection-test-september-2026/" },
      { claim: "Norton, Avast and AVG are brands of Gen", url: GEN_BRANDS },
      { claim: "McAfee's owners since March 1, 2022", url: PERMIRA },
    ],
    retiredClaims: ["98.3%", "96.8%", "$59.99", "$179.99", "200 MB", "250 MB", "3–5%", "4–5%", "7–10%", "33%", "3.4×"],
  },
};
