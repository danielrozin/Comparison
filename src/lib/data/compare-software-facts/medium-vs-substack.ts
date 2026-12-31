// Substack vs Medium, checked Dec 31, 2026.
//
// The page said Medium pays writers "50% of revenue" (Medium publishes no share: it pays by member reading
// time, engagement and bonuses), that Substack has no discovery (it has Notes, recommendations and search) and
// that Medium writers can collect and export readers' email addresses (Medium no longer shares them). It left
// out that the Partner Program needs a paid Medium plan. Reader numbers, typical earnings, setup minutes and
// ratings had no source from either company and are gone.

import type { CompareContentOverride } from "@/lib/data/compare-content-overrides";

export const MEDIUM_VS_SUBSTACK: Record<string, CompareContentOverride> = {
  "medium-vs-substack": {
    checkedOn: "2026-12-31",
    replacesStoredSources: true,
    metaTitle: "Substack vs Medium 2026: How Writers Get Paid and Read",
    metaDescription: "Substack lets readers subscribe to you and takes a cut of paid subscriptions. Medium pays from its own membership. Compare fees, reach and email lists.",
    shortAnswer: "Substack is a newsletter platform: readers subscribe to you, you keep their email addresses, and Substack takes 10% once they pay. Medium is a reading site with one membership at $5 a month or $50 a year, and it pays writers by how much paying members read and respond to their stories. To earn on Medium you need a paid Medium plan yourself. Substack suits writers who want their own subscribers. Medium suits writers who want to be read by people already on the site.",
    verdict: "Choose Substack if you want your own subscribers, your own price and an email list you can take with you. Choose Medium if you want to publish single stories to people who already read there, without running a newsletter, and you accept that Medium decides how reading turns into money. You can also do both: Substack can import posts from Medium.",
    quickAnswerWinnerName: null,
    keyDifferences: {
      "Creator Revenue Share": {
        label: "How writers get paid",
        entityAValue: "Your readers pay you; Substack takes 10% and Stripe takes its fees",
        entityBValue: "Medium pays by member reading and engagement; it publishes no fixed share",
        winner: "tie",
      },
      "Primary Format": {
        entityAValue: "Posts sent by email and shown on the web and in the app",
        entityBValue: "Stories on Medium; email subscribers get a short preview",
        winner: "tie",
      },
      "Audience Discovery Model": {
        label: "How new readers find you",
        entityAValue: "Notes, recommendations, leaderboards, referrals and search",
        entityBValue: "Medium matches stories to readers by topic, and its editors boost some",
        winner: "tie",
      },
      "Pricing Flexibility": {
        label: "What readers pay",
        entityAValue: "Monthly and yearly subscriptions to each writer",
        entityBValue: "One membership for all writers: $5 a month or $50 a year",
        winner: "tie",
      },
      "Paywall Model": {
        label: "What a paying reader gets",
        entityAValue: "The paid posts of the writers they subscribe to",
        entityBValue: "Every member-only story on Medium",
        winner: "tie",
      },
      "Setup Complexity": {
        label: "What you need before you can earn",
        entityAValue: "A Stripe account and readers who pay",
        entityBValue: "A paid Medium plan, one published story and a bank in an eligible country",
        winner: "tie",
      },
    },
    dropKeyDifferences: [
      "Monthly Active Users",
    ],
    keepAttributeSlugs: [
      "subscriber-list-ownership",
      "starting-cost",
      "revenue-share-on-subscriptions",
      "monetization-methods",
      "monthly-platform-cost",
      "built-in-discovery-features",
    ],
    attributeNames: {
      "subscriber-list-ownership": "Readers' email addresses",
      "starting-cost": "Cost to start earning",
      "revenue-share-on-subscriptions": "Cut of what readers pay",
      "monthly-platform-cost": "Your own web address",
      "built-in-discovery-features": "Help being found",
    },
    attributeUnits: {
      "subscriber-list-ownership": null,
      "starting-cost": null,
      "revenue-share-on-subscriptions": null,
      "monetization-methods": null,
      "monthly-platform-cost": null,
      "built-in-discovery-features": null,
    },
    attributes: {
      "subscriber-list-ownership": {
        Substack: {
          valueText: "Yours: export the list at any time",
          valueNumber: null,
          winner: true,
        },
        Medium: {
          valueText: "Not shared when a reader subscribes; writers with an older list can still export it",
          valueNumber: null,
          winner: false,
        },
      },
      "starting-cost": {
        Substack: {
          valueText: "$0: publishing is free at any list size",
          valueNumber: null,
          winner: true,
        },
        Medium: {
          valueText: "A paid Medium plan, from $5 a month or $50 a year",
          valueNumber: null,
          winner: false,
        },
      },
      "revenue-share-on-subscriptions": {
        Substack: {
          valueText: "10%, plus Stripe's 2.9% + $0.30 per US card payment and 0.7% for recurring payments",
          valueNumber: null,
          winner: false,
        },
        Medium: {
          valueText: "No figure published",
          valueNumber: null,
          winner: false,
        },
      },
      "monetization-methods": {
        Substack: {
          valueText: "Paid subscriptions, monthly or yearly",
          valueNumber: null,
          winner: false,
        },
        Medium: {
          valueText: "Partner Program: member reading time, engagement and bonuses",
          valueNumber: null,
          winner: false,
        },
      },
      "monthly-platform-cost": {
        Substack: {
          valueText: "$50 once",
          valueNumber: null,
          winner: true,
        },
        Medium: {
          valueText: "Pro Writer Tools: $10 a month or $100 a year",
          valueNumber: null,
          winner: false,
        },
      },
      "built-in-discovery-features": {
        Substack: {
          valueText: "Notes, recommendations, leaderboards, reader referrals and search",
          valueNumber: null,
          winner: false,
        },
        Medium: {
          valueText: "Followers, topic matching and Boost, picked by Medium's own editors",
          valueNumber: null,
          winner: false,
        },
      },
    },
    entityText: {
      Substack: {
        shortDesc: "Newsletter platform where readers subscribe to a writer. Free to publish, with a 10% cut of paid subscriptions.",
        bestFor: "Writers, podcasters and experts who want their own subscribers and an email list they can take with them",
      },
      Medium: {
        shortDesc: "Reading and writing site with one membership for all writers, which pays writers by how much members read them.",
        bestFor: "Writers who want to publish single stories to people already reading on Medium, without running a newsletter",
      },
    },
    prosCons: {
      Substack: {
        "90% revenue share on subscription fees—highest payout for creators": "Substack takes 10% of paid subscriptions and leaves the rest to you, before Stripe's fees",
        "Direct subscriber relationship via email—no algorithmic feed interference": "Your subscriber list is yours: you can export it with your posts and stats at any time",
        "Custom pricing tiers—creators set $5-$50+/month rates": "You offer your own monthly and yearly subscriptions",
        "Owned audience—subscriber list portable if you leave platform": "Recommendations, Notes and search help readers find you on Substack itself",
        "Simple setup with built-in payment processing—no third-party integrations required": "Free to publish at any list size, with podcast and video hosting included",
        "Creator must drive own audience growth—no algorithmic distribution": "Income depends mainly on readers choosing to pay you; Substack's sponsorships are still in early tests",
        "Email-first format limits discoverability for new readers": "Stripe's card and billing fees come on top of the 10%",
        "Lower initial adoption curve—requires audience base to generate revenue": "Your own web address costs $50, paid once",
      },
      Medium: {
        "100+ million monthly active users—massive built-in audience": "Medium shows stories to readers by topic, not only to people who follow you",
        "Algorithmic content discovery—high-quality posts reach readers organically": "Medium's editors pick stories to Boost, which puts them in front of more readers and pays more",
        "No audience required to start earning—writers paid from subscription pool based on engagement": "No follower minimum to join the Partner Program",
        "Writing-focused community—publications, editor support, and curation features": "No newsletter to run: you can publish one story and stop",
        "Mobile-optimized reading experience with clap engagement system": "One membership opens every member-only story, so readers need not pay each writer",
        "50% revenue share—lowest payout rate for creators vs. competitors": "Medium gives no fixed share, so you can't work out in advance what a story will earn",
        "Algorithm-dependent income—earnings fluctuate based on platform priorities": "You need a paid Medium plan, from $5 a month, to join the Partner Program",
        "Limited pricing control—fixed $5/month membership for all users": "Medium no longer gives writers the email addresses of new subscribers",
      },
    },
    faqAnswers: {
      "How does Substack make money and how much does it take from writers?": "Substack takes 10% of each paid subscription. Stripe also charges its own fees: 2.9% + $0.30 per payment on US cards, and 0.7% for recurring payments. Publishing is free, no matter how many subscribers you have. If a reader subscribes inside the iPhone app, Substack's 10% is still based on your web price.",
      "Can you make money on Medium without a big following?": "Yes, Medium lists no follower minimum. You need an active Medium plan, one published story, a complete profile and a bank account and tax residence in an eligible country, and you must be 18 or older. Medium then pays by how long members read, how they respond and a few bonuses, such as 5% on member reads that come from outside Medium. It publishes no typical earnings, so treat it as uncertain income.",
      "Which platform is better for SEO?": "Both put posts on public web pages that search engines can reach. Neither company promises rankings, and we have not tested them against each other. If you want visits to build up your own web address, Substack takes a custom domain for a one-time $50. On Medium a custom domain needs Pro Writer Tools at $10 a month or $100 a year.",
      "Can you migrate from Medium to Substack?": "Yes for your posts: Substack has an import for posts from Medium. Your readers are harder to move. Medium says it no longer shares email addresses with writers when readers subscribe, though writers who already had an email list there can still export it.",
      "What percentage do top Substack writers earn?": "You keep 90% of what readers pay before Stripe's fees. For example, 100 readers at $10 a month pay $1,000. Substack takes $100. On US cards Stripe takes about $66, which is 2.9% + $0.30 per payment plus 0.7% for recurring payments. That leaves about $834 a month. This is our own arithmetic, and Substack publishes no typical income.",
    },
    faqQuestions: {
      "What percentage do top Substack writers earn?": "How much of a paid Substack subscription do you keep?",
    },
    expertAnalysisReplacements: {
      "Medium and Substack both position themselves as tools for serious writers, but they've evolved toward fundamentally different economic models — and the right choice depends almost entirely on whether you're building an audience from scratch or converting one you already have.": "Substack and Medium both let you write and publish from a browser or a phone app. The difference is who your readers belong to. On Substack they subscribe to you. On Medium they are members of Medium, and you are one of many writers they read.",
      "Substack's model is built around the newsletter-first, paid subscription premise. Writers publish via email to subscribers, optionally charge monthly or annual fees, and Substack takes 10% of gross revenue. The platform provides no organic discovery beyond its internal \"Notes\" feed and Substack's own editorial recommendations. This makes Substack powerful for writers who already have an audience — converting existing followers into paying subscribers with zero technical overhead. As of 2025, Substack has surpassed 5 million paid subscriptions, more than doubling in two years. Individual newsletters like The Free Press, Heather Cox Richardson's Letters from an American, and Emily Atkin's HEATED demonstrate that individual writers can generate six or seven-figure annual revenues independently of any media institution.": "On Substack each post can go out as an email and also appears on the web and in the app. Publishing is free at any list size. If you turn on paid subscriptions, readers pay you monthly or yearly, Substack takes 10%, and Stripe takes its card and billing fees. You can export your posts, stats and subscriber list at any time. Notes, recommendations, leaderboards, referrals and search help new readers find you on Substack, so you are not limited to people you bring yourself.",
      "Medium's model operates differently. The Medium Partner Program pays writers based on reading time from paying Medium members ($5/month). Writers earn based on engagement, not direct subscriptions. This means Medium writers benefit from Medium's existing 100 million monthly readers — organic discovery, internal SEO, and curation by editors who can place articles on Medium's homepage or in major publications. For writers without an existing audience, this is a meaningful advantage: you can publish a well-crafted piece and reach thousands of readers within 24 hours without any existing follower base. Medium also hosts major publications (Towards Data Science, The Startup, Better Humans) that add institutional credibility to individual bylines.": "On Medium, readers buy one membership at $5 a month or $50 a year and can read every member-only story. Part of that money goes to the writers they read, through the Partner Program. Medium counts member reading time, engagement, a bonus for boosted stories, a bonus for member reads from outside Medium and new members you bring in. It publishes no fixed percentage. To join you need a paid Medium plan of your own, one published story and a bank in an eligible country. Medium can show your stories to your followers, matches many to readers by topic, and has editors who pick some to Boost.",
      "The trade-off is revenue ceiling. Medium payouts for most writers are modest — typically $5-$50 per piece for non-viral articles. A Substack writer who builds 500 paid subscribers at $10/month earns $54,000/year (after Substack's cut); reaching equivalent income on Medium requires sustained high-traffic output that most writers cannot maintain. Medium is better for building an audience; Substack is better for monetizing one you already have.": "So the trade is between control and reach. On Substack you can work out your income from your price and the number of paying readers, but someone has to decide to pay for you in particular. On Medium nobody has to choose you with their wallet, but Medium decides how reading turns into money, and it can change the formula.",
      "The content format also differs in important ways. Substack is optimized for long-form newsletter writing and personal voice — the format rewards intimacy and regular cadence. Medium's editing tools and layout are better suited to formatted articles, data journalism, tutorials, and technical writing. Medium curates into topic-specific publications; Substack is entirely personal-brand-driven.": "The email list is the other big difference. Substack gives you the addresses. Medium no longer shares them with writers when readers subscribe, and its emails contain a short preview that leads back to Medium. If you ever want to move, that decides how many readers you can take with you.",
      "The strategic playbook many successful writers use: start on Medium for discovery and SEO reach while building an email list, then migrate that list to Substack when you have enough subscribers (typically 1,000+ engaged readers) to justify the subscription model. The two platforms can serve sequential rather than competing functions in a writer's career.": "Some writers use both: single stories on Medium to be found, and a newsletter on Substack for readers who want more. Substack can import posts from Medium. If you can only do one, start with the question of whether you want to run a newsletter at all. If yes, choose Substack. If you would rather publish a story now and then, choose Medium.",
    },
    sources: [
      {
        claim: "Substack: free to publish, 10% of paid subscriptions, Stripe 2.9% + $0.30 on US cards and 0.7% on recurring payments, custom domain $50 once",
        url: "https://support.substack.com/hc/en-us/articles/360037607131-How-much-does-Substack-cost",
      },
      {
        claim: "Substack: posts as email, podcast and video hosting, Notes, recommendations, leaderboards, referrals, search, export of posts, lists and stats",
        url: "https://substack.com/features",
      },
      {
        claim: "Substack imports posts from Medium",
        url: "https://support.substack.com/hc/en-us/articles/360037830351-How-do-I-import-my-posts-from-another-platform-such-as-Mailchimp-WordPress-Medium-or-Ghost",
      },
      {
        claim: "Medium plans: Membership $5 a month or $50 a year, Pro Writer Tools $10 or $100 with a custom domain, Friend of Medium $15 or $150",
        url: "https://help.medium.com/hc/en-us/articles/115004545567-Medium-plans",
      },
      {
        claim: "Medium Partner Program: paid plan, one story, 18 or older, eligible country",
        url: "https://help.medium.com/hc/en-us/articles/39121627791639-Medium-Partner-Program-eligibility",
      },
      {
        claim: "Medium earnings: reading time, engagement, Boost, 5% bonus for member reads from outside Medium",
        url: "https://help.medium.com/hc/en-us/articles/360036691193-Medium-Partner-Program-earnings-calculation",
      },
      {
        claim: "Medium: followers, topic matching and Boost picked by its own team",
        url: "https://help.medium.com/hc/en-us/articles/360006362473",
      },
      {
        claim: "Medium no longer shares email addresses when readers subscribe; older lists can be exported; emails carry a short preview",
        url: "https://help.medium.com/hc/en-us/articles/360059837393-Email-notifications",
      },
    ],
    retiredClaims: [
      "50% of subscription pool",
      "50% revenue share",
      "receive 50%",
      "100+ million",
      "100 million",
      "~3 million",
      "5 million paid",
      "$5-$50",
      "$54,000",
      "1.08 million",
      "10-15M",
      "30 minutes",
      "90% vs 50%",
      "median paid subscriber",
    ],
  },
};
