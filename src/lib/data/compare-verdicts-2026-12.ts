// Sourced verdicts for strong /compare pages that had no verdict of our own (Dec 2026).
// Each page already had a full table and FAQ but its short answer and verdict
// were stored model text with stale prices and counts. These replace them with
// a verdict checked against each company's own pages (prices, plans, filings)
// on 2026-12-15. retiredClaims lists the stale figures for the audit script.
// Merged into COMPARE_CONTENT_OVERRIDES in compare-content-overrides.ts.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const DEC_15_2026_CHECK_DATE = "2026-12-15";

export const VERDICTS_2026_12: Record<string, CompareContentOverride> = {
  "hbo-max-vs-hulu": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Hulu is a broad TV and movie service at $12.49 a month with ads, while HBO Max centers on HBO series and films from $10.99 a month with ads. Going ad-free costs $21.49 on Hulu and $18.49 on HBO Max Standard. Live TV channels come only through Hulu + Live TV at $99.99 a month, while HBO Max carries live sports on its Standard and Premium plans.",
    verdict:
      "Pick HBO Max if you mainly want HBO's prestige series and films, plus some live sports, at a lower ad-free price ($18.49 versus $21.49). Pick Hulu if you want it paired with Disney+, since the Disney+ and Hulu bundle with ads costs $12.99 a month, or if you are replacing cable, because Hulu + Live TV adds 100+ live channels and includes Disney+ and ESPN Unlimited. If you want both, the Disney+, Hulu, HBO Max bundle starts at $21.99 a month.",
    sources: [
      { claim: "HBO Max plan prices (Basic with Ads $10.99, Standard $18.49, Premium $22.99)", url: "https://help.hbomax.com/Answer/Detail/000002547" },
      { claim: "HBO Max live sports on Standard and Premium only", url: "https://www.hbomax.com/information" },
      { claim: "Hulu standalone prices ($12.49 with ads, $21.49 no ads)", url: "https://www.hulu.com/no-ads" },
      { claim: "Hulu + Live TV $99.99, 100+ channels, includes Disney+ and ESPN Unlimited; Disney+/Hulu bundle $12.99; Disney+, Hulu, HBO Max bundle from $21.99", url: "https://www.hulu.com/welcome" },
    ],
    retiredClaims: [
      "75+ channels",
      "Disney+ and ESPN+ bundled",
      "$7.99 (ad-supported)",
      "$5.99 (ad-supported)",
      "$14.99 (ad-free)",
      "$19.99 (ad-free)",
      "ESPN+ included (premium sports)",
      "No sports programming",
      "Yes - 75+ channels included",
    ],
  },
  "disney-vs-netflix": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Netflix costs less than Disney+ with ads ($8.99 vs $12.49 a month) and without ads ($19.99 vs $21.49), while Disney+ centers on Disney's own franchises. Netflix passed 325 million paid memberships at the end of 2025 and no longer reports the count each quarter. Disney last reported 131.6 million Disney+ subscribers in September 2025.",
    verdict:
      "Netflix is the stronger default for most households because it is cheaper at both the ad-supported and ad-free levels and has the larger audience. Disney+ makes sense for families and fans of Disney, Pixar, Marvel and Star Wars, and it is better value in a bundle, with Disney+ and Hulu together for $12.99 a month with ads. If you want 4K on Netflix, budget for the $26.99 Premium plan.",
    sources: [
      { claim: "Netflix US prices (Standard with ads $8.99, Standard $19.99, Premium $26.99, 4K on Premium)", url: "https://help.netflix.com/node/24926/us" },
      { claim: "Disney+ US prices ($12.49 with ads, $21.49 Premium) and Disney+/Hulu bundle $12.99", url: "https://help.disneyplus.com/article/disneyplus-en-us-price?lv=true" },
      { claim: "Netflix 325M paid memberships milestone in Q4 2025; FY2025 revenue $45.2B", url: "https://s22.q4cdn.com/959853165/files/doc%5Ffinancials/2025/q4/FINAL-Q4-25-Shareholder-Letter.pdf" },
      { claim: "Netflix Q3 2026 letter gives no membership count; 2026 revenue forecast $51.1B", url: "https://s22.q4cdn.com/959853165/files/doc_financials/2026/q3/FINAL-Q3-26-Shareholder-Letter.pdf" },
      { claim: "Netflix stopped reporting quarterly membership numbers from 2025 (news report)", url: "https://www.cbsnews.com/news/netflix-to-stop-reporting-quarterly-subscriber-numbers-2025" },
      { claim: "Disney+ 131.6M subscribers at end of FY2025 (Sept 27, 2025); DTC revenue FY2025 $24.6B", url: "https://investors.thewaltdisneycompany.com/news/news-details/2025/The-Walt-Disney-Company-Reports-Fourth-Quarter-and-Full-Year-Earnings-for-Fiscal-2025/default.aspx" },
      { claim: "Disney Q4 FY2026 release gives no subscriber counts", url: "https://thewaltdisneycompany.com/news/disney-q4-earnings-2026/" },
    ],
    retiredClaims: [
      "294 million",
      "rapidly growing toward 294 million subscribers by 2026",
      "over $33 billion in annual revenue",
      "$33+ billion",
      "$10.4 billion",
      "Yes, 4M+ app installs",
    ],
  },
  "pandora-vs-spotify": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Spotify is an on-demand music service at $12.99 a month for Premium, while Pandora is built around personalized radio stations, with ad-free Plus at $5.99. Pandora Premium, which adds on-demand play, costs $11.99. Spotify reported 788 million monthly users in Q3 2026, against 38.8 million for Pandora.",
    verdict:
      "Spotify is the better pick for most listeners: Premium includes lossless audio, students pay $6.99, and Duo and Family plans make sharing easy. Pandora suits listeners who mostly want lean-back radio stations without ads, since Plus at $5.99 costs less than half of Spotify Premium. If you want full on-demand control, the $1 gap between Pandora Premium and Spotify Premium is small, and Spotify adds lossless audio for it.",
    sources: [
      { claim: "Spotify US prices (Individual $12.99, Student $6.99, Duo $18.99, Family $21.99) and lossless audio", url: "https://www.spotify.com/us/premium/?gclsrc=ds" },
      { claim: "Spotify Q3 2026: 788M MAUs, 306M Premium subscribers, revenue EUR 5.0B", url: "https://newsroom.spotify.com/2026-10-22/spotify-q3-2026-earnings/" },
      { claim: "Pandora US prices (Plus $5.99, Premium $11.99, Premium Family $19.99)", url: "https://help.pandora.com/s/article/pandorasubscriptionsfaq?language=en_US" },
      { claim: "Pandora Q3 2026: 38.8M MAUs, 5.5M self-pay subscribers, segment revenue $549M", url: "https://www.sec.gov/Archives/edgar/data/0000908937/000090893726000027/siriq32026earningsrelease.htm" },
    ],
    retiredClaims: [
      "751M users",
      "751 million",
      "$4.99/month",
      "$10.99/month",
      "~70 million",
      "~40 million estimated",
      "281 million (Q3 2025)",
      "€4.3 billion quarterly",
      "$2.1 billion annually",
    ],
  },
  "steam-vs-xbox-game-pass": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Steam is a PC store where you buy games and keep them, while Xbox Game Pass is a subscription that gives access to a rotating library. PC Game Pass costs $13.99 a month and Game Pass Ultimate $22.99, with Ultimate listing 500+ games and new releases on day one.",
    verdict:
      "Pick Steam if you replay favorites, use mods or want to keep what you pay for; Steam Workshop supports mods for nearly 1,000 games, and purchases can be refunded within 14 days if played for under 2 hours. Pick Game Pass if you try many new games each year, since PC Game Pass includes day-one releases and EA Play for $13.99 a month. Many PC players use both. Note that since April 2026 new Call of Duty games no longer join Game Pass at launch.",
    sources: [
      { claim: "Game Pass Ultimate $22.99 and PC Game Pass $13.99 (cut April 21, 2026); Call of Duty no longer day one", url: "https://news.xbox.com/en-us/2026/04/21/xbox-game-pass-update/" },
      { claim: "Store page prices: Ultimate $22.99, Premium $14.99, PC Game Pass $13.99", url: "https://xbox.com/games/store/-/CFQ7TTC0KHS0" },
      { claim: "Plan contents: Ultimate 500+ games, PC Game Pass 300+ games with day-one releases and EA Play", url: "https://www.xbox.com/en-US/XBOX-game-pass" },
      { claim: "Steam Workshop mods for nearly 1,000 games; nearly 30,000 games", url: "https://store.steampowered.com/about/" },
      { claim: "Steam refunds within 14 days and under 2 hours of play", url: "https://store.steampowered.com/steam_refunds" },
    ],
    retiredClaims: [
      "30,000+ games available",
      "Games removed from service 1-2x yearly",
      "Industry-leading mod workshop ecosystem",
    ],
  },
  "apple-tv-4k-vs-roku-ultra": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Apple TV 4K costs $299 and is built for Apple homes, while Roku Ultra lists at $149.99, now on sale for $99.99, and works with most setups. Both stream 4K at 60fps with Dolby Vision, HDR10+ and Dolby Atmos. Apple adds the A19 chip, Siri AI and a smart home hub, while Roku includes an HDMI cable and a backlit Voice Remote Pro with a lost remote finder.",
    verdict:
      "Roku Ultra is the better buy for most people: it plays the same 4K, Dolby Vision and Dolby Atmos formats for about half Apple's price at list, and it also works with AirPlay, HomeKit, Alexa and Google Home. Pick Apple TV 4K if your household runs on iPhone and Apple services and you want Siri, a smart home hub with Thread, Wi-Fi 7 and Gigabit Ethernet. Budget for an HDMI cable, which Apple does not include in the box.",
    sources: [
      { claim: "Apple TV 4K (4th generation) price $299, one model, box contents, HDMI cable sold separately", url: "https://www.apple.com/shop/buy-tv/apple-tv-4k" },
      { claim: "Apple TV 4K A19 chip, Siri AI, Thread, $299, available November 13, 2026", url: "https://www.apple.com/newsroom/2026/10/apple-unveils-the-new-apple-tv-4k/" },
      { claim: "Apple TV 4K specs: Wi-Fi 7, Gigabit Ethernet, Thread, 2160p 60 fps, Dolby Vision, HDR10+, Dolby Atmos, Siri Remote with Find My", url: "https://www.apple.com/apple-tv-4k/specs/" },
      { claim: "Roku Ultra price $99.99 sale, $149.99 list, model 4850R, 4K 60fps, Dolby Vision, HDR10+, Dolby Atmos, Wi-Fi 6, 10/100 Ethernet, Voice Remote Pro (2nd edition) with backlight and lost remote finder, HDMI cable included, works with AirPlay, HomeKit, Google Home, Alexa", url: "https://www.roku.com/products/players/roku-ultra" },
    ],
    retiredClaims: [
      "$129-$199",
      "$99-$119",
      "A17 Pro chip",
      "Roku's fastest processor (2026)",
      "tvOS 26 with AI features",
      "Genius Browse, Profile upgrades",
      "Roku Ultra offers faster performance",
      "Apple TV 4K 2026 is the superior choice",
      "tvOS 26 innovations",
    ],
  },
  "ipad-pro-vs-macbook-air": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "The iPad Pro is a touch-first tablet starting at $1,199, while the MacBook Air is a full macOS laptop starting at $1,299 with its keyboard built in. The iPad Pro has a tandem OLED screen at up to 120Hz and weighs 444 g in the 11-inch size, but its Magic Keyboard adds $299. The MacBook Air lasts up to 18 hours of video playback versus up to 10 hours on the iPad Pro.",
    verdict:
      "The MacBook Air is the better pick for most people who type, code or multitask, because it costs less than an iPad Pro once you add a keyboard and its battery lasts longer. Choose the iPad Pro if you draw, edit photos or watch a lot of video and want an OLED screen with ProMotion up to 120Hz in a much lighter device. Both now use Apple's M5 chip, so the choice comes down to form and software, not the chip.",
    sources: [
      { claim: "iPad Pro M5 prices: 11-inch from $1,199, 13-inch from $1,499, nano-texture on 1TB and 2TB only", url: "https://www.apple.com/shop/buy-ipad/ipad-pro" },
      { claim: "iPad Pro specs: tandem OLED, ProMotion 10Hz to 120Hz, 444 g (11-inch) and 579 g (13-inch), up to 10 hours, M5", url: "https://www.apple.com/ipad-pro/specs/" },
      { claim: "Magic Keyboard for iPad Pro 11-inch (M5) price $299", url: "https://www.apple.com/shop/product/mwr23ll/a/magic-keyboard-for-ipad-pro-11%E2%80%91inch-m5-us-english-black" },
      { claim: "MacBook Air M5 prices: 13-inch from $1,299, 15-inch from $1,499", url: "https://www.apple.com/shop/buy-mac/macbook-air" },
      { claim: "MacBook Air specs: M5, 16GB and 512GB base, up to 18 hours video, up to 15 hours web, 1.23 kg (13-inch)", url: "https://www.apple.com/macbook-air/specs/" },
    ],
    retiredClaims: [
      "starting at $999",
      "$999 (11-inch M5)",
      "$1,199 (13-inch M4)",
      "Apple M4/M5 chip (MacBook Air)",
      "10-12 hours typical use",
      "15-18 hours typical use",
      "1.24kg",
      "superior software compatibility",
    ],
  },
  "mercedes-vs-lexus": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Lexus is the cheaper way into the brand and scores far better for long-term dependability, while Mercedes-Benz starts higher and scored worse than average. The least expensive Lexus, the UX hybrid, starts at $39,050 including delivery, versus $42,750 before destination for the Mercedes CLA Coupe. In J.D. Power's 2026 Vehicle Dependability Study, Lexus scored 151 problems per 100 vehicles and Mercedes-Benz 235, against an industry average of 204.",
    verdict:
      "Lexus is the stronger pick for buyers who plan to keep a car for years, since it ranked highest among premium brands in J.D. Power's 2026 dependability study while Mercedes-Benz finished below the industry average. Both brands give a 4-year or 50,000-mile basic warranty, so coverage is not a reason to choose either. Pick Mercedes-Benz if you prefer its design, technology or a specific model and accept a higher entry price, with the C-Class sedan starting at $49,650 before destination, against $46,895 including delivery for the Lexus IS.",
    sources: [
      { claim: "Mercedes-Benz starting prices: CLA Coupe $42,750, GLB $43,800, CLA Sedan $43,900, C-Class Sedan $49,650; excludes destination and delivery", url: "https://www.mbusa.com/en/all-vehicles" },
      { claim: "Lexus SUV starting prices: UXh $39,050 (lowest), NX $47,420, RX $55,450", url: "https://www.lexus.com/models/categories/suvs" },
      { claim: "Lexus sedan starting prices: 2026 IS $46,895, ES Hybrid $51,095, ES All-Electric $48,895; starting MSRP includes delivery, processing and handling", url: "https://www.lexus.com/models/categories/sedans" },
      { claim: "J.D. Power 2026 VDS: Lexus 151 PP100 (highest among premium brands), Mercedes-Benz 235 PP100, industry average 204 PP100, 2023 model-year vehicles", url: "https://www.jdpower.com/business/press-releases/2026-us-vehicle-dependability-study-vds" },
      { claim: "Lexus basic warranty 48 months or 50,000 miles; powertrain 72 months or 70,000 miles", url: "https://www.lexus.com/warranty" },
      { claim: "Mercedes-Benz New Vehicle Limited Warranty 48 months or 50,000 miles (2026 booklet)", url: "https://www.mbusa.com/content/dam/mb-nafta/us/owners/manuals/2026/MY26PCWarrantyBooklet.pdf" },
    ],
    retiredClaims: [
      "starting around $45,000",
      "around $28,000",
      "industry-leading dependability ratings",
      "$45,000 (C-Class)",
      "$28,000 (ES 250)",
      "Reliability Rating (J.D. Power 2025)",
      "81/100 (Above Average)",
      "89/100 (Excellent)",
      "5 years/60,000 miles (bumper-to-bumper)",
      "superior warranty coverage",
      "250,000+ miles",
      "8.2 seconds (ES 250)",
    ],
  },
  "burger-king-vs-mcdonald-s": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "McDonald's is much bigger than Burger King, with 45,356 restaurants at the end of 2025 against Burger King's 19,900. McDonald's reported $26.9 billion in 2025 revenue and over $139 billion in global systemwide sales, while Burger King's global system-wide sales were about $29.4 billion. Burger King is one of several chains owned by Restaurant Brands International.",
    verdict:
      "For investors and franchise buyers who want the largest and most proven system, McDonald's is the clear pick, with more than twice as many restaurants and far higher system-wide sales. Burger King reaches slightly more markets, 126 countries and territories against McDonald's more than 100, but buying Restaurant Brands International stock also gets you Tim Hortons, Popeyes and Firehouse Subs, not just Burger King. For diners, neither wins on scale alone, so pick by taste and what is near you.",
    sources: [
      { claim: "McDonald's 45,356 restaurants at year-end 2025, about 95% franchised, more than 100 countries, 2025 revenue $26.9 billion", url: "https://www.sec.gov/Archives/edgar/data/63908/000006390826000035/mcd-20251231.htm" },
      { claim: "McDonald's 2025 systemwide sales over $139 billion; 2025 total revenues $26,885 million", url: "https://mcdonalds.mediaroom.com/2026-02-11-McDONALDS-REPORTS-FOURTH-QUARTER-AND-FULL-YEAR-2025-RESULTS" },
      { claim: "Burger King 19,900 restaurants, 126 countries and territories, global system-wide sales $29,368 million (2025); RBI brands", url: "https://www.sec.gov/Archives/edgar/data/1618756/000161875626000017/qsr-20251231.htm" },
      { claim: "RBI 2025 total revenues $9,434 million (all brands)", url: "https://s26.q4cdn.com/317237604/files/doc_financials/2025/q4/QSR_2025-12-31_Press-Release-vFinal.pdf" },
    ],
    retiredClaims: [
      "41,575 locations",
      "$23.2 billion",
      "18,691 locations",
      "$6.5 billion",
      "$8.2 billion",
      "4-5 minutes",
      "6-8 minutes",
      "~80 items",
      "~120 items",
      "lower franchise fees",
      "world's largest QSR chain with superior operational efficiency",
    ],
  },
  "nike-vs-reebok": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Nike is a public company with $46.4 billion in fiscal 2026 revenue, while Reebok is a privately held brand of Authentic Brands Group. Reebok publishes no sales figures, so Nike's size lead is clear but cannot be measured exactly. Nike covers running, basketball and soccer in depth, while Reebok's performance range centers on training shoes such as the Nano X5.",
    verdict:
      "Pick Nike if you want the widest choice of sport-specific performance shoes, such as the Pegasus 42 road runner, listed at $145 with a full-length Air Zoom unit and ReactX foam. Pick Reebok if your focus is the gym, where its Nano X5 is built to move between lifting and high-intensity work. For runners Nike is the stronger choice; for cross-training it is closer to a tie.",
    quickAnswerTldr:
      "Nike, with $46.4 billion in fiscal 2026 revenue, offers far more sport-specific shoes like the $145 Pegasus 42, while Reebok, owned by Authentic Brands Group since 2022, suits gym and cross-training buyers.",
    sources: [
      { claim: "Nike fiscal 2026 revenue $46.4 billion (year ended May 31, 2026), flat on a reported basis", url: "https://about.nike.com/en/newsroom/releases/nike-inc-reports-fiscal-2026-fourth-quarter-and-full-year-results" },
      { claim: "Nike Q1 fiscal 2027 revenue $11.2 billion, down 4% reported", url: "https://about.nike.com/en/newsroom/releases/nike-inc-reports-fiscal-2027-first-quarter-results" },
      { claim: "Reebok divestiture to Authentic Brands Group completed February 28, 2022", url: "https://company.adidas.com/en/media/press-releases/adidas-completes-divestiture-of-reebok-and-launches-new-share-buyback-program" },
      { claim: "Pegasus 42 list price $145, full-length Air Zoom unit, ReactX foam", url: "https://www.nike.com/t/pegasus-42-mens-road-running-shoes-S1bYkOza" },
      { claim: "Reebok Nano X5 built for training, lifting and high-intensity work", url: "https://www.reebok.com/products/reebok-nano-x5-black-grey-5-reebok-lee-3-118837" },
    ],
    retiredClaims: [
      "$46.7 billion (FY2025)",
      "$46.7 billion revenue base",
      "$46.7B vs $2.4B revenue",
      "$2.4 billion (2025)",
      "~10% (2025)",
      "~2% (2025)",
      "5x Reebok's market share",
      "1,100+ stores (2025)",
      "550+ stores (2025)",
      "Owned by Authentic Brands Group (private, 2024)",
      "saving 15-20% on shoe prices",
      "Ranked #1 in athletic footwear (2025)",
      "Ranked #8-10 in athletic footwear (2025)",
    ],
  },
  "kohls-vs-target": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "Target is far larger than Kohl's, with 2,026 stores and $104.8 billion in 2025 net sales against Kohl's $14.8 billion. Both had a weak 2025, but in the latest quarter Target's comparable sales grew 5.6% while Kohl's rose 1.2%.",
    verdict:
      "Choose Target for one-stop shopping: it has close to twice as many stores, sells food and beverage alongside general merchandise, and offers Order Pickup, Drive Up and Same Day Delivery. Choose Kohl's if one is closer to you or you shop its brands and promotions, with more than 1,100 stores in 49 states. On size and current sales momentum, Target is the stronger retailer.",
    quickAnswerTldr:
      "Target leads on size and momentum, with 2,026 stores and 5.6% comparable sales growth in Q3 2026, while Kohl's, with more than 1,100 stores, grew comparable sales 1.2% in the same period.",
    sources: [
      { claim: "Target Q3 2026 comparable sales +5.6%, net sales $27.1 billion, 2,026 stores at Oct 31, 2026, food and beverage up nearly 7%, Order Pickup, Drive Up and Same Day Delivery, more than 2,000 U.S. stores", url: "https://corporate.target.com/press/release/2026/11/target-corporation-reports-third-quarter-earnings" },
      { claim: "Target 2025 net sales $104.8 billion, comparable sales down 2.6%, 1,995 stores at Jan 31, 2026", url: "https://corporate.target.com/press/release/2026/03/target-corporation-reports-fourth-quarter-and-full-year-2025-earnings" },
      { claim: "Kohl's Q3 fiscal 2026 comparable sales +1.2%, net sales $3.5 billion, gross margin up 145 basis points, more than 1,100 stores in 49 states", url: "https://www.sec.gov/Archives/edgar/data/0000885639/000119312526473133/d168523dex991.htm" },
      { claim: "Kohl's fiscal 2025 net sales $14.8 billion, comparable sales down 3.1%", url: "https://corporate.kohls.com/news/kohls-reports-fourth-quarter-and-full-year-fiscal-2025-financial-results" },
    ],
    retiredClaims: [
      "up 2.1% in 2025",
      "+2.1% (2025)",
      "+2.1% sales growth",
      "$37.7 billion",
      "$108.2 billion",
      "~1,950 stores",
      "1,950-store convenience",
      "-0.9% (Q2 2026)",
      "-0.9% declining sales",
      "+305 basis points",
      "~1,150 stores",
      "US, Canada, international; mixed urban/suburban",
    ],
  },
  "patagonia-vs-rei": {
    checkedOn: DEC_15_2026_CHECK_DATE,
    shortAnswer:
      "REI is a member-owned co-op retailer selling many outdoor brands, including Patagonia, while Patagonia designs and sells its own gear. REI's Patagonia page lists 635 products, so the real choice is often where to buy. REI membership costs $30 once and typically returns about 10% on eligible purchases each year.",
    verdict:
      "Buy Patagonia at REI if you are a member and want the annual reward (typical but not guaranteed, and not on sale items), a one-year return window, and other brands to compare side by side. Patagonia's Ironclad Guarantee still applies, since you can return an item to the store you bought it from or to Patagonia. Buy direct if you want Patagonia's own repair service or its US Worn Wear trade-in, which pays store credit of around 20% of the original price, usable only at Patagonia.com and Patagonia-owned stores. Neither wins outright.",
    sources: [
      { claim: "REI membership $30 one-time lifetime fee, 10% Co-op Member Reward typical but not guaranteed, exclusions incl. sale items, members get one year for returns", url: "https://www.rei.com/membership/join" },
      { claim: "REI returns within one year of purchase for new items; used gear 30 days; $5.99 mail-return deduction", url: "https://www.rei.com/help/returns" },
      { claim: "REI Patagonia brand page, 635 products", url: "https://rei.com/b/patagonia/c/all" },
      { claim: "Patagonia Ironclad Guarantee: return to store bought from or to Patagonia for repair, replacement or refund; wear and tear repaired at a reasonable charge", url: "https://dealer.patagonia.com/knowledgebase/article/KA-01059/en-us" },
      { claim: "Patagonia Ironclad Guarantee wording (Canada site)", url: "https://www.patagonia.ca/ironclad-guarantee.html" },
      { claim: "Worn Wear trade-in: about 20% of MSRP, merchandise credit for Patagonia.com and Patagonia-owned stores, US only, $7 mail label", url: "https://www.patagonia.com/trade-in" },
      { claim: "Worn Wear used gear backed by Ironclad Guarantee; mail-in repairs", url: "https://www.patagonia.com/worn-wear-repairs/" },
    ],
    retiredClaims: [
      "Good for occasional use; shorter lifespan",
      "Proprietary shells without GORE-TEX",
      "96% of partners completed sustainability assessment",
      "Proprietary design (Spring 2026 color palette launch)",
      "Premium GORE-TEX integration (Jackson Glacier)",
      "REI provides better value and selection for budget-conscious shoppers",
    ],
  },
};
