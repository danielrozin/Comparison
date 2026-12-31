// Apple Maps vs Waze (/compare/apple-maps-vs-waze), checked Dec 31, 2026.
//
// The page sold a "Waze+" subscription at $5.99 a month (Waze is free, with no paid
// plan), said Waze only charges through partners (it has its own charger search with
// real-time plug availability), said Waze needs a premium plan for offline maps, that
// Apple Maps isn't on the web (it is, on Android phones and PCs too), and that Waze has
// no Siri (it has Siri Shortcuts). Reporting speeds in seconds, 500K+ chargers, 195+
// countries, ~150 million Apple Maps users and map sizes had no source at the makers.
// New: Apple Maps shows ads in the US and Canada.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

const APPLE_MAPS = "https://www.apple.com/maps/";
const APPLE_APP = "https://apps.apple.com/us/app/apple-maps/id915056765";
const APPLE_REPORT = "https://support.apple.com/en-us/105024";
const APPLE_OFFLINE = "https://support.apple.com/en-us/105084";
const APPLE_WEB = "https://support.apple.com/en-us/120585";
const APPLE_MAC = "https://support.apple.com/guide/maps/get-directions-mps4d8a6bd2f/mac";
const APPLE_PRIVACY = "https://www.apple.com/legal/privacy/data/en/apple-maps/";
const APPLE_ADS = "https://ads.apple.com/maps";
const WAZE_ABOUT = "https://www.waze.com/about";
const WAZE_FAQ = "https://www.waze.com/faq";
const WAZE_HELP_ABOUT = "https://support.google.com/waze/answer/6071177?hl=en";
const WAZE_COST = "https://support.google.com/waze/answer/6071125?hl=en";
const WAZE_HAZARD = "https://support.google.com/waze/answer/13739290?hl=en";
const WAZE_TALK = "https://support.google.com/waze/answer/15714791?hl=en";
const WAZE_EV = "https://support.google.com/waze/answer/13259753?hl=en";
const WAZE_SPEED = "https://support.google.com/waze/answer/6386895?hl=en";
const WAZE_CAMERAS = "https://support.google.com/waze/answer/7052887?hl=en";
const WAZE_SIRI = "https://support.google.com/waze/answer/9245980?hl=en";
const WAZE_PRIVACY = "https://support.google.com/waze/answer/12075406?hl=en";

export const APPLE_MAPS_VS_WAZE: Record<string, CompareContentOverride> = {
  "apple-maps-vs-waze": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaDescription:
      "Apple Maps or Waze? Compare driver reports, offline maps, EV charging, speed alerts, phones and privacy, and see which app suits your drives.",
    shortAnswer:
      "Waze is made for driving: other drivers report crashes, police, hazards and blocked lanes, and it warns you when you speed. Apple Maps does more than driving. It gives walking, cycling and transit directions, works from maps you download, and comes with the iPhone. Both are free. Waze has an app for Android, while Apple Maps opens only in a web browser there.",
    verdict:
      "Choose Apple Maps if you use an iPhone and also walk, cycle or take transit, or if you often drive where there is no signal. Choose Waze if you mostly drive and want other drivers' reports and speeding alerts, or if you use an Android phone. For electric cars, Apple Maps can plan charging stops in a compatible car, and Waze can show which plugs are free.",
    quickAnswerTldr:
      "Pick Waze for driving with live reports from other drivers, on iPhone or Android. Pick Apple Maps for offline maps and for walking, cycling and transit directions on Apple devices.",
    quickAnswerKeyFact:
      "Apple Maps can give turn-by-turn directions from a downloaded map. Waze needs a connection to work out a route.",
    quickAnswerWinnerName: null,
    quickAnswerWinnerReason:
      "Waze has more kinds of driver reports. Apple Maps has offline maps and directions for more than driving.",

    keyDifferences: {
      "Real-time Traffic Alerts": {
        entityAValue: "Live traffic, plus reports of crashes, speed checks, roadwork, hazards and closures",
        entityBValue: "Live traffic, plus reports of crashes, police, hazards, bad weather, blocked lanes and more",
        winner: "b",
      },
      "Siri Integration": {
        entityAValue: "Built in: you can report an accident, hazard or speed check with Siri",
        entityBValue: "Siri Shortcuts you set up yourself, for saved places and sound",
        winner: "a",
      },
      "Offline Maps": {
        entityAValue: "Free downloads with turn-by-turn directions, in select areas",
        entityBValue: "Needs a connection to work out a route",
        winner: "a",
      },
      "Road-Level Detail & Speed Limits": {
        label: "Speed Limits and Cameras",
        entityAValue: "Speed limits and nearby speed cameras",
        entityBValue: "Speed limits, a speedometer with a speeding alert, and warnings for many types of camera",
        winner: "b",
      },
      "Cross-Platform Availability": {
        entityAValue: "App on Apple devices only; web version in browsers on other phones and computers",
        entityBValue: "App for iPhone, iPad and Android; also CarPlay and Android Auto",
        winner: "b",
      },
      "EV Charging Station Integration": {
        entityAValue: "Plans charging stops from the charge level, in compatible cars",
        entityBValue: "Finds chargers by plug and network, with real-time plug availability",
        winner: "tie",
      },
      "Community Engagement & Hazard Reporting": {
        entityAValue: "Six types of incident to report, depending on where you are",
        entityBValue: "Driver reports are the core of the app, with volunteer map editors",
        winner: "b",
      },
    },

    keepAttributeSlugs: [
      "platforms-supported",
      "offline-map-download-size-regional-",
      "hazard-report-categories",
    ],
    attributeNames: {
      "offline-map-download-size-regional-": "Offline Maps",
    },
    attributeUnits: {
      "platforms-supported": null,
      "offline-map-download-size-regional-": null,
      "hazard-report-categories": null,
    },
    attributes: {
      "platforms-supported": {
        "Apple Maps": {
          valueText: "iPhone, iPad, Mac, Apple Watch and CarPlay; a web version for other phones and computers",
          valueNumber: null,
          winner: false,
        },
        Waze: {
          valueText: "iPhone, iPad, Android, CarPlay, Android Auto and cars with Android Automotive built in",
          valueNumber: null,
          winner: true,
        },
      },
      "offline-map-download-size-regional-": {
        "Apple Maps": { valueText: "Yes, you download an area first", valueNumber: null, winner: true },
        Waze: { valueText: "Needs a connection to work out a route", valueNumber: null, winner: false },
      },
      "hazard-report-categories": {
        "Apple Maps": {
          valueText: "Crash, speed check, traffic, roadwork, hazard and road closure (varies by place)",
          valueNumber: null,
          winner: false,
        },
        Waze: {
          valueText: "Traffic, police, crash, hazard, bad weather, blocked lane, animals, road closure and map mistakes",
          valueNumber: null,
          winner: true,
        },
      },
    },

    entityText: {
      "Apple Maps": {
        shortDesc: "Apple's free maps app for iPhone, iPad, Mac, Apple Watch and CarPlay, with a web version.",
        bestFor: "People with an iPhone who also walk, cycle or take transit, or who want maps that work offline.",
      },
      Waze: {
        shortDesc: "Google-owned driving app built on reports from other drivers, for iPhone and Android.",
        bestFor: "Drivers on iPhone or Android who want live reports of crashes, police and hazards, and speeding alerts.",
      },
    },
    prosCons: {
      "Apple Maps": {
        "Native Siri integration for voice-guided navigation on all Apple devices":
          "You can report an accident, hazard or speed check by telling Siri",
        "Offline maps for entire regions available for free download":
          "Free offline maps with turn-by-turn directions, in select areas",
        "Built-in EV charging station locator with 500K+ stations and real-time availability":
          "Plans charging stops for compatible electric cars, using the car's charge level",
        "Seamless CarPlay experience with minimal latency":
          "Directions for driving, walking, cycling and transit, on iPhone, Apple Watch, Mac and CarPlay",
        "Privacy-focused; location data not sold to third parties":
          "Apple says it keeps no history of where you've been, and you don't need to sign in",
        "Real-time traffic alerts significantly less detailed than Waze":
          "Fewer types of incident to report than Waze",
        "Limited to Apple ecosystem; unavailable on Android or web":
          "On an Android phone or a PC it runs in a web browser, not as an app",
        "Hazard and incident reporting community is small compared to Waze":
          "Shows ads in search results and Suggested Places in the US and Canada",
      },
      Waze: {
        "Real-time crowdsourced alerts for accidents, hazards, police, and traffic delays":
          "Drivers report crashes, police, hazards, traffic, bad weather and blocked lanes",
        "Speed limit display and enforcement camera warnings in 195+ countries":
          "Speedometer with a speeding alert, and warnings for speed, red light and other cameras",
        "Available on iOS, Android, web, Wear OS, and CarPlay":
          "Apps for iPhone, iPad and Android, plus CarPlay and Android Auto",
        "Social features allow sharing routes and comparing ETAs with friends":
          "You can send a web link that shows your live progress and arrival time",
        "Integrated with Google services (Google Pay for gas, Google Calendar conflicts)":
          "Gas stations sorted by price or distance, with prices updated by users",
        "Offline functionality limited; most features require internet connection":
          "Needs a connection to work out a route, get live traffic or send you another way",
        "No native EV charging integration; relies on third-party partnerships":
          "Made for private cars, motorcycles and taxis, not for bicycle, truck or public transport lanes",
        "Occasional over-reliance on user reports can create noise during low-traffic periods":
          "A hazard you report shows to other drivers only once several of them report it too",
      },
    },

    faqQuestions: {
      "Which app has better traffic predictions?": "Which app has better traffic alerts?",
    },
    faqAnswers: {
      "Which app has better traffic predictions?":
        "Waze has more kinds of alert. Drivers can report traffic, police, crashes, hazards, bad weather and blocked lanes, and Waze also shows speed and red light cameras. Apple Maps shows live traffic, speed limits and nearby speed cameras, and people can report a crash, speed check, traffic, roadwork, hazard or road closure. Neither company publishes how fast or how accurate its alerts are, so we can't say which one warns you first.",
      "Can I use these apps offline?":
        "Apple Maps, yes. In iOS 17 or later you can download a map of an area for free and get turn-by-turn directions for driving, walking, cycling or transit without a connection. Only select areas are available. Waze needs a connection to work out a route. If the signal drops during a drive, Waze says its turn-by-turn directions keep going, but live reports and new routes stop until you're connected again.",
      "Which is better for iPhone users?":
        "Both work on iPhone and CarPlay. Apple Maps is already part of the Apple devices you use: it works with Siri and Apple Watch, and it covers walking, cycling and transit as well as driving. Waze is the better fit if you mostly drive and want reports from other drivers. It needs iOS 18 or later, and you can set up Siri Shortcuts for your saved places.",
      "Does either app help with EV charging?":
        "Both do. Apple Maps can plan a route with charging stops, using your car's charge level and the hills on the way, but only with a compatible car. Waze doesn't depend on your car's model. You turn on its EV features, choose your plug type and charging networks, and it shows matching stations with real-time plug availability, in dozens of countries including the US, Canada and the UK. Apple Maps suits long trips in a compatible car, and Waze suits finding a free plug on the way.",
      "What are the privacy differences?":
        "Apple says it doesn't tie your Maps data to your Apple Account and doesn't keep a history of where you've been. You can use Maps without signing in. Waze belongs to Google and keeps your location and route history with your account. It says it doesn't sell your personal information, but its ads can use your approximate location, your saved home and work addresses and your past activity. You can turn off personalized ads. Apple Maps also shows ads in the US and Canada, and Apple says those aren't linked to your identity.",
    },

    sources: [
      { claim: "Apple: lane guidance, speed limits and cameras, EV routing in compatible cars, Siri reports, Apple devices, no history of where you've been", url: APPLE_MAPS },
      { claim: "Apple: Maps is free", url: APPLE_APP },
      { claim: "Apple: crash, speed check, traffic, roadwork, hazard and road closure reports, which vary by place", url: APPLE_REPORT },
      { claim: "Apple: offline maps need iOS 17 or later, cover select areas and give turn-by-turn directions", url: APPLE_OFFLINE },
      { claim: "Apple: Maps on the web runs in Edge, Chrome and Firefox on a Mac, a PC or a phone", url: APPLE_WEB },
      { claim: "Apple: directions for driving, walking, transit and cycling", url: APPLE_MAC },
      { claim: "Apple: no sign-in needed; ads in Maps are not linked to your identity or Apple Account", url: APPLE_PRIVACY },
      { claim: "Apple: ads in search results and Suggested Places, in the United States and Canada", url: APPLE_ADS },
      { claim: "Waze: real-time plug availability, speedometer, gas prices, live progress link, platforms", url: WAZE_ABOUT },
      { claim: "Waze: what works without a connection; free on every platform", url: WAZE_FAQ },
      { claim: "Waze: made for private cars, motorcycles and taxis; no route without a connection", url: WAZE_HELP_ABOUT },
      { claim: "Waze: free to download and use; iOS 18 and Android 10 or later", url: WAZE_COST },
      { claim: "Waze: hazard types, other report types, and when a report shows to other drivers", url: WAZE_HAZARD },
      { claim: "Waze: reporting by voice", url: WAZE_TALK },
      { claim: "Waze: EV features, plug types and charging networks", url: WAZE_EV },
      { claim: "Waze: speeding alert", url: WAZE_SPEED },
      { claim: "Waze: camera types", url: WAZE_CAMERAS },
      { claim: "Waze: Siri Shortcuts for saved places and sound", url: WAZE_SIRI },
      { claim: "Waze: ads, personal information and Google", url: WAZE_PRIVACY },
    ],
    retiredClaims: [
      "Waze+",
      "$5.99",
      "500K+",
      "150K+",
      "195+",
      "200M+",
      "5-15 second",
      "30-60 second",
      "800-1,200",
      "partner integrations",
      "third-party partnerships",
      "Google Assistant only",
      "requires premium",
      "unavailable on Android or web",
      "Wear OS",
      "~150 million",
      "lacks native Siri",
    ],
  },
};
