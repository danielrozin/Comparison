// Norton 360 vs McAfee Total Protection (/compare/mcafee-vs-norton), checked Dec 31, 2026. US prices.
//
// The page quoted AV-TEST's March-April 2026 test and prices taken from review sites, with
// McAfee plan names (Basic, Plus) that McAfee's plan page no longer shows, and a "2026" analysis
// with older prices. LifeLock Select with 5 devices is now Select Plus with 10, and its
// identity cover was overstated. McAfee's top cover is $2M (McAfee+ Ultimate), not $1M.
// McAfee's site fills in its prices by script: the plan prices below were read on
// December 31, 2026 (see best-antivirus-blog.ts). Its free trial terms, read Dec 27-31, name
// a renewal price of $109.99. Check the live price before publishing.
// Norton, read in a browser on Dec 31: the AntiVirus Plus and LifeLock Advantage pages show the
// first-year prices used here; the checkout matched for Ultimate Plus, the one tried. The overview (/products) and the
// Ultimate Plus page fail to load the offer, show higher first-year prices, and link to a
// checkout without the discount.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const NORTON_PRODUCTS = "https://us.norton.com/products";
const NORTON_AV = "https://us.norton.com/products/norton-360-antivirus-plus";
const NORTON_ADVANTAGE = "https://us.norton.com/products/norton-360-lifelock-advantage";
const NORTON_ULTIMATE = "https://us.norton.com/products/norton-360-lifelock-ultimate-plus";
const NORTON_360 = "https://us.norton.com/blog/software/norton-vs-mcafee";
const MCAFEE_PLAN = "https://www.mcafee.com/en-us/antivirus/mcafee-total-protection.html";
const MCAFEE_DEALS = "https://www.mcafee.com/en-us/deals/";
const AVTEST = "https://www.av-test.org/en/antivirus/home-windows/";
const AVC_REAL = "https://av-comparatives.org/tests/real-world-protection-test-july-october-2026/";
const AVC_SPEED = "https://av-comparatives.org/tests/performance-test-september-2026/";
const PERMIRA =
  "https://www.permira.com/news-and-insights/news/investor-group-led-by-advent-international-and-permira-completes-acquisition-of-mcafee";
const GEN_BRANDS =
  "https://investor.gendigital.com/news/news-details/2025/Gen-Brands-Norton-Avast-AVG-and-Avira-Earn-16-Award-Recognitions-Across-Third-Party-Testing-Institutions-AV-Comparatives-AV-Test-and-AVLab/default.aspx";

export const MCAFEE_VS_NORTON: Record<string, CompareContentOverride> = {
  "mcafee-vs-norton": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Norton 360 or McAfee Total Protection? Lab tests from fall 2026, first-year and renewal prices, VPN, devices and identity cover compared.",
    shortAnswer:
      "Norton 360 and McAfee Total Protection both scored 18 out of 18 in AV-TEST's September and October 2026 test, so go by price and extras. For one device, both cost $29.99 in the first year. After that Norton is cheaper, at $59.99 a year against $89.99. Norton also has the higher identity cover. McAfee costs less if you have many devices: McAfee+ Premium covers an unlimited number for $149.99 a year, after a $49.99 first year.",
    verdict:
      "Choose Norton 360 if you want a VPN without a data limit, cloud backup for Windows and parental control in one plan, or identity cover of up to $3 million with LifeLock Ultimate Plus. Choose McAfee if you have a house full of devices, or if speed matters most: it had the lowest impact of 20 products in AV-Comparatives' September 2026 test. With both, look at the renewal price, because the first year is an offer.",
    quickAnswerWinnerName: null,

    keyDifferences: {
      "Malware Detection Rate": {
        label: "Attacks Blocked (AV-Comparatives, July to October 2026)",
        entityAValue: "100% of 400, with 5 false alarms (ADVANCED+ award)",
        entityBValue: "99.0% of 400, with 2 false alarms (ADVANCED+ award)",
        winner: "tie",
      },
      "Annual Price (Single Device)": {
        label: "Lowest Yearly Price",
        entityAValue: "AntiVirus Plus, 1 device: $59.99 a year, first year $29.99",
        entityBValue: "Total Protection Basic, 1 device: $89.99 a year, first year $29.99",
        winner: "a",
      },
      "System Performance Impact": {
        label: "Impact on PC Speed, Lower Is Better (AV-Comparatives, September 2026)",
        entityAValue: "Score of 4.9 (ADVANCED+ award)",
        entityBValue: "Score of 3.1, the lowest of 20 products (ADVANCED+ award)",
        winner: "b",
      },
      "Identity Theft Protection Coverage": {
        label: "Highest Identity Theft Cover",
        entityAValue: "Up to $3 million, on 360 with LifeLock Ultimate Plus ($369.99 a year, first year $299.99)",
        entityBValue: "Up to $2 million on McAfee+ Ultimate, $1 million on McAfee+ Advanced; none in New York",
        winner: "a",
      },
      "VPN Data Allowance": {
        label: "VPN",
        entityAValue: "No data limit on any Norton 360 plan; AntiVirus Plus has no VPN",
        entityBValue: "Part of Total Protection and McAfee+; unlimited on phones, and no data limit named for computers",
        winner: "tie",
      },
      "Devices Protected (Multi-Device Plan)": {
        label: "Price for Many Devices",
        entityAValue: "10 devices for $199.99 a year (360 with LifeLock Select Plus), first year $99.99",
        entityBValue: "Unlimited devices for $149.99 a year (McAfee+ Premium), first year $49.99",
        winner: "b",
      },
      "Customer Support Response Time": {
        label: "Customer Support",
        entityAValue: "Live chat and phone, day and night",
        entityBValue: "Free by phone, chat or online",
        winner: "tie",
      },
    },

    keepAttributeSlugs: ["money-back-guarantee-period", "dark-web-monitoring", "identity-theft-protection"],
    attributeNames: {
      "money-back-guarantee-period": "Money Back",
      "identity-theft-protection": "Credit Monitoring",
    },
    attributeUnits: {
      "money-back-guarantee-period": null,
      "dark-web-monitoring": null,
      "identity-theft-protection": null,
    },
    attributes: {
      "money-back-guarantee-period": {
        "Norton 360": { valueText: "Within 60 days of paying for a yearly plan", valueNumber: null, winner: true },
        "McAfee Total Protection": {
          valueText: "Within 30 days of buying a yearly plan, 60 days after a renewal",
          valueNumber: null,
          winner: false,
        },
      },
      "dark-web-monitoring": {
        "Norton 360": { valueText: "Every Norton 360 plan, not AntiVirus Plus", valueNumber: null, winner: false },
        "McAfee Total Protection": { valueText: "Total Protection and McAfee+", valueNumber: null, winner: false },
      },
      "identity-theft-protection": {
        "Norton 360": {
          valueText: "One credit bureau on LifeLock Select Plus and Advantage, three on Ultimate Plus",
          valueNumber: null,
          winner: false,
        },
        "McAfee Total Protection": { valueText: "Starts with McAfee+ Advanced (one credit bureau)", valueNumber: null, winner: false },
      },
    },

    entityText: {
      "Norton 360": {
        shortDesc: "Security suite with antivirus, a VPN, a password manager and backup. LifeLock plans add identity cover.",
        bestFor: "People who want backup, parental control and a VPN in one plan, or high identity theft cover.",
      },
      "McAfee Total Protection": {
        shortDesc: "Antivirus with a VPN, a password manager and leak alerts. McAfee+ is the bigger version, for unlimited devices.",
        bestFor: "Households with many devices, and anyone who wants the smallest effect on their PC's speed.",
      },
    },
    prosCons: {
      "Norton 360": {
        "Perfect 18/18 AV-TEST score and Top Product award (March–April 2026)":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Maximum 6/6 AV-TEST performance score": "Blocked all 400 attacks in AV-Comparatives' July to October 2026 test",
        "Up to $3,000,000 identity theft coverage on LifeLock Ultimate Plus":
          "Identity theft cover of up to $3 million on LifeLock Ultimate Plus",
        "Unlimited-data VPN on all Norton 360 plans": "VPN without a data limit on every Norton 360 plan",
        "LifeLock identity monitoring with credit freeze tools": "Cloud backup from 2 GB to 500 GB, for Windows PCs",
        "Steep renewals (Norton 360 Deluxe jumps from $49.99 to $124.99/year)":
          "Prices rise steeply: 360 Deluxe goes from $49.99 in the first year to $124.99",
        "Interface can be overwhelming for non-technical users with advanced settings":
          "Unlimited devices only on the top plan, at $369.99 a year",
      },
      "McAfee Total Protection": {
        "Premium plan covers unlimited devices for $49.99 first year":
          "Unlimited devices on McAfee+ Premium, at $149.99 a year after a $49.99 first year",
        "100% malware detection in AV-TEST's March–April 2026 test":
          "18 out of 18 points at AV-TEST (September and October 2026)",
        "Comprehensive identity recovery assistance program": "McAfee+ Advanced removes your details from sites that sell them",
        "Unlimited VPN (requires auto-renewal on Plus and Premium)": "VPN and password manager in Total Protection",
        "Simple, intuitive dashboard interface for beginners": "Guided tour and a score that tells you what to do next",
        "Basic plan renews at $84.99/year after a $29.99 first year":
          "Prices rise steeply: Total Protection Essential goes from $39.99 in the first year to $119.99",
        "Identity theft insurance only on the Advanced plan (up to $1M)":
          "Identity theft cover only from McAfee+ Advanced, and not in New York",
      },
    },

    faqAnswers: {
      "Are McAfee and Norton the same company?":
        "No. Norton belongs to Gen, which also owns Avast, AVG and LifeLock. McAfee is a separate, private company. A group of investors led by Advent International and Permira bought it in March 2022.",
      "Which antivirus is better, Norton or McAfee?":
        "Neither is clearly better at stopping malware. Both scored 18 out of 18 at AV-TEST in September and October 2026. In AV-Comparatives' July to October test, Norton blocked 100% of 400 attacks and McAfee 99.0%, with 5 and 2 false alarms. Norton's higher plans offer more identity cover, and McAfee costs less for many devices.",
      "How do Norton and McAfee compare on price?":
        "Norton AntiVirus Plus costs $59.99 a year for one device, after a first year at $29.99. McAfee Total Protection Basic costs $89.99 a year for one device, also after a first year at $29.99, and Total Protection Essential $119.99 a year for five devices, after a first year at $39.99. For five devices at Norton, 360 Deluxe costs $124.99 a year, after a first year at $49.99.",
      "Is McAfee or Norton better for antivirus protection?":
        "They are close. AV-TEST gave both the full 18 points in September and October 2026, and both earned AV-Comparatives' ADVANCED+ award for July to October. Norton blocked all 400 attacks in that test and McAfee blocked 396. McAfee raised 2 false alarms and Norton 5. Choose by price, number of devices and extras.",
      "Do I need McAfee or Norton if I have Windows Defender?":
        "Not for basic protection. Microsoft Defender Antivirus is built into Windows, costs nothing extra and also scored 18 out of 18 at AV-TEST in September and October 2026. Norton and McAfee make sense if you want what comes around the antivirus: a VPN, a password manager, leak alerts, identity theft cover, or one plan for your phones and Macs too.",
      "What is LifeLock and is it included with Norton?":
        "LifeLock is the identity theft protection service of Gen, Norton's owner. It isn't in AntiVirus Plus, 360 Standard or 360 Deluxe. It comes with the plans named Norton 360 with LifeLock. Select Plus costs $199.99 a year after a $99.99 first year, covers 10 devices, watches one credit bureau and pays back up to $25,000 in stolen funds. Advantage costs $269.99 a year and pays back up to $100,000. Ultimate Plus costs $369.99 a year, watches three bureaus and covers up to $3 million in total.",
      "How much does Norton or McAfee cost per year?":
        "Norton, after the first year: AntiVirus Plus $59.99 (1 device), 360 Standard $99.99 (3 devices), 360 Deluxe $124.99 (5 devices) and 360 with LifeLock Select Plus $199.99 (10 devices). The first year costs $29.99, $39.99, $49.99 and $99.99. Norton's own pages disagree on the first year: on December 31, 2026, its product overview listed the same four plans at $59.99, $94.99, $119.99 and $189.99, so look for the lower price at the checkout. McAfee, after the first year: Total Protection Basic $89.99 (1 device), Total Protection Essential $119.99 (5 devices), McAfee+ Premium $149.99 and McAfee+ Advanced $199.99 (both unlimited devices, for one person). The first year costs $29.99, $39.99, $49.99 and $89.99. We read McAfee's plan prices on December 31, 2026. Its free trial terms name $109.99 a year after the first term, so check the renewal price at the checkout.",
      "Does McAfee or Norton slow down my computer?":
        "A little, and McAfee less. In AV-Comparatives' September 2026 test, McAfee had an impact score of 3.1, the lowest of 20 products, and Norton 4.9. Lower is better, and both earned the ADVANCED+ award. AV-TEST gave both 6 out of 6 for performance in September and October 2026.",
    },

    expertAnalysisReplacements: {
      "McAfee and Norton are two of the oldest and most recognized names in consumer cybersecurity software, both with roots in the early antivirus era of the 1990s. In 2026, both have reinvented themselves as comprehensive digital security platforms extending well beyond antivirus protection.":
        "McAfee and Norton are two of the best-known names in home security software. Both now sell much more than antivirus: a VPN, a password manager, alerts when your details leak and, on the higher plans, identity theft cover.",
      "McAfee, sold by Intel Security to a private equity consortium in 2017 and relaunched as an independent company, went through significant restructuring including separating its enterprise business (now Trellix) from its consumer business. McAfee's 2026 consumer product suite centers on McAfee Total Protection ($39.99/year for 1 device, $49.99 for 5 devices, $69.99 for unlimited devices), which bundles: real-time antivirus and malware protection, web protection (phishing/dangerous site blocking), VPN (unlimited data on premium tiers), identity monitoring (dark web email/SSN monitoring), a password manager, and McAfee's Identity Theft Protection plan with $1M identity restoration coverage. McAfee consistently earns 99%+ detection rates in AV-TEST and AV-Comparatives independent lab tests. Its AI-powered threat detection, introduced in 2024, improves zero-day detection accuracy. McAfee's cross-platform support includes Windows, Mac, Android, and iOS.":
        "McAfee: The smaller plans are called Total Protection. It scans for viruses, and adds a VPN, a password manager, a scam detector and alerts about leaked details. Basic covers one device for $89.99 a year, after a first year at $29.99. The Essential version covers five devices for $119.99 a year, after a first year at $39.99. McAfee+ is the bigger version. For one person and unlimited devices, Premium costs $149.99 a year and Advanced $199.99, after first years at $49.99 and $89.99. Advanced adds credit monitoring at one bureau, removal of your details from sites that sell them, and identity theft cover of up to $1 million. Ultimate raises that cover to $2 million. McAfee doesn't offer the cover in New York.",
      "Norton (now part of Gen Digital, which also owns Avast, AVG, CCleaner, and Avira) offers Norton 360, its flagship product line. Norton 360 Standard ($29.99/year for 1 device), Deluxe ($49.99/year for 5 devices), and Select + LifeLock ($99.99/year for 5 devices, includes credit monitoring) each add layers of protection. Norton's differentiation includes: SONAR behavioral detection engine for identifying new threats by behavior rather than signature, Norton Password Manager, SafeCam (PC webcam protection against unauthorized access), Norton Secure VPN (unlimited data on 360 Deluxe+), and Dark Web Monitoring. Norton's LifeLock integration in its Select tier provides credit monitoring, SSN alerts, and identity theft insurance with $1M stolen funds reimbursement — making it one of the more comprehensive identity protection bundles in consumer security.":
        "Norton: It belongs to Gen, which also owns Avast, AVG and LifeLock. AntiVirus Plus covers one device for $59.99 a year. Norton 360 Standard covers three for $99.99, and Deluxe five for $124.99. The first year costs $29.99, $39.99 and $49.99. Every plan has a password manager and a firewall. The 360 plans add a VPN without a data limit and dark web monitoring, and Deluxe adds 50 GB of backup for Windows and parental control. The plans with LifeLock add identity protection: Select Plus covers 10 devices, watches one credit bureau and pays back up to $25,000 in stolen funds, for $199.99 a year after a $99.99 first year.",
      "Performance impact is a practical consideration for both: AV-TEST's 2025 performance benchmarks show both McAfee and Norton have reduced system impact substantially from earlier versions, though both still carry measurable overhead during scans — lighter than legacy versions but heavier than Microsoft Defender (Windows' built-in option). Both run acceptably on modern hardware.":
        "On speed, the two are close. In AV-Comparatives' September 2026 test, McAfee had an impact score of 3.1, the lowest of 20 products, and Norton 4.9. Both earned the top award. AV-TEST gave both 6 out of 6 for performance, and gave Microsoft Defender, which is built into Windows, the same.",
      "For most consumers choosing between the two: the decision often comes down to identity protection depth. Norton's LifeLock integration is industry-leading for credit monitoring and identity restoration services. McAfee Total Protection's unlimited-device plan at $69.99/year is the better value for households with many devices. Both earn comparable AV detection scores, so the differentiating purchase decision is typically identity/credit monitoring features and price.":
        "So the choice comes down to what you need around the antivirus. If you have more than five devices, McAfee+ Premium at $149.99 a year costs less than Norton's 10-device plan at $199.99. If you want backup, parental control or the highest identity theft cover, Norton has them. The lab results are close, with one difference: in AV-Comparatives' September 2026 malware test, McAfee raised 36 false alarms (STANDARD award) and Norton 15 (ADVANCED award).",
    },

    sources: [
      { claim: "Norton: first-year and renewal prices of AntiVirus Plus, 360 Standard, 360 Deluxe and LifeLock Select Plus", url: NORTON_AV },
      { claim: "Norton: LifeLock Advantage and Ultimate Plus, first-year and renewal prices", url: NORTON_ADVANTAGE },
      { claim: "Norton: devices, backup, refunds within 60 days, what LifeLock Select Plus includes, and the higher first-year prices", url: NORTON_PRODUCTS },
      { claim: "Norton: 360 with LifeLock Ultimate Plus, its cover of up to $3 million, and the Advantage plan", url: NORTON_ULTIMATE },
      { claim: "Norton: no VPN data limit on 360 plans, password manager on all plans, support by chat and phone", url: NORTON_360 },
      { claim: "McAfee: what Total Protection includes, support, refunds, no identity cover in New York; plan prices as read on December 31, 2026", url: MCAFEE_PLAN },
      { claim: "McAfee: McAfee+ Premium, Advanced and Ultimate, unlimited devices, identity cover of $1 million and $2 million, trial terms", url: MCAFEE_DEALS },
      { claim: "McAfee: VPN on phones, and what the free phone app does", url: "https://www.mcafee.com/en-us/antivirus/mobile.html" },
      { claim: "AV-TEST: 18 of 18 points for Norton, McAfee and Microsoft Defender, September and October 2026", url: AVTEST },
      { claim: "AV-Comparatives: attacks blocked and false alarms, July to October 2026", url: AVC_REAL },
      { claim: "AV-Comparatives: impact on PC speed, September 2026", url: AVC_SPEED },
      { claim: "AV-Comparatives: malware protection test, September 2026", url: "https://www.av-comparatives.org/tests/malware-protection-test-september-2026/" },
      { claim: "Norton, Avast and AVG are brands of Gen", url: GEN_BRANDS },
      { claim: "McAfee's owners since March 1, 2022", url: PERMIRA },
    ],
    // The four slash phrases also take the earlier round's review-site sources off the page.
    retiredClaims: [
      "at $84.99", "March–April", "Top Product (Mar–Apr", "$59.99 (10 devices", "LifeLock Select ($99.99", "95%+", "99%+", "SONAR",
      "industry-leading", "Trellix", "0-day and widespread", "April/June 2026", "Deluxe renews $124.99", "Basic/Plus/Premium",
      "owned by Gen Digital", "Advent/Permira-led",
    ],
  },
};
