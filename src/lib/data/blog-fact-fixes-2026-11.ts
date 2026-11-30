// Nov 30 2026 SEO round 3: fact-checked corrections + "Quick answers" fan-out
// for blog posts with high impressions but positions 10-40 in GSC (Nov 16-29).
// Each correction's old text was matched verbatim against the stored post.
// Sources are documentation only; not rendered.

import type { BlogFanout } from "@/lib/data/blog-fanout-qa";

export const BLOG_FIXES_2026_11: Record<string, BlogFanout> = {
  "home-depot-credit-card": {
    "heading": "Quick answers: Home Depot credit card financing and fees",
    "faqs": [
      {
        "question": "Does the Home Depot credit card have an annual fee?",
        "answer": "No. The Home Depot Consumer Credit Card, issued by Citi, has a $0 annual fee. Its value comes from deferred-interest financing, not ongoing rewards."
      },
      {
        "question": "Does Home Depot offer 6 months no interest?",
        "answer": "Yes. Purchases of $299 or more on the Home Depot Consumer Credit Card get 6 months of deferred-interest financing. Pay the full promo balance before the 6 months end, or interest is charged back to the purchase date."
      },
      {
        "question": "Does the Home Depot credit card offer 24 months no interest?",
        "answer": "Sometimes. Home Depot offers up to 24 months of deferred-interest financing only during special promotions held throughout the year. Check the Credit Center or checkout for the offer running now."
      },
      {
        "question": "Does Home Depot have 12 months no interest?",
        "answer": "Only during promotions. Home Depot has run 12-month no-interest offers on storewide purchases of $299 or more, such as Nov 5 to Dec 17, 2025, but the everyday offer is 6 months."
      },
      {
        "question": "Does Home Depot offer 0% financing?",
        "answer": "Not true 0% APR. Home Depot card financing is deferred interest: if any promo balance remains when the period ends, interest is charged from the original purchase date."
      },
      {
        "question": "Does the Home Depot credit card give you a discount?",
        "answer": "Yes, but only once: new cardholders can save up to $100 on a qualifying purchase made after opening the account. There are no ongoing points or cash back."
      },
      {
        "question": "Can I prequalify for the Home Depot credit card?",
        "answer": "Yes. Citi lets you check whether you prequalify for the Home Depot Consumer Credit Card with no impact to your credit score."
      }
    ],
    "corrections": [
      [
        "It does not earn points or cash back — instead, its only real benefit is deferred-interest financing on qualifying purchases.",
        "It does not earn points or cash back — instead, its main benefit is deferred-interest financing on qualifying purchases (6 months on purchases of $299 or more), plus a one-time new-account discount of up to $100."
      ],
      [
        "The card has no annual fee, but its 29.99% APR (one of the highest in retail) makes it a financial trap if you carry a balance or miss the deferred-interest window.",
        "The card has no annual fee, but its high variable APR (reviewers cite rates of up to 29.99%) makes it a financial trap if you carry a balance or miss the deferred-interest window."
      ],
      [
        "| Standard APR | 29.99% |",
        "| Standard APR | Variable; up to 29.99% depending on credit |"
      ],
      [
        "| Rewards | None |",
        "| Rewards | None (one-time new-account discount of up to $100) |"
      ],
      [
        "| Financing Offers | 6–24 months deferred interest on qualifying purchases |",
        "| Financing Offers | 6 months deferred interest on purchases of $299+; up to 24 months during special promotions |"
      ],
      [
        "| Minimum Credit Score | Fair credit (640+) typically approved |",
        "| Credit Needed | Not published; check prequalification first (no impact to your credit score) |"
      ],
      [
        "- Penalty: all 18 months of interest at 29.99% applied retroactively = approximately $330 in interest charged at once",
        "- Penalty: all 18 months of interest (at a 29.99% APR) applied retroactively = approximately $330 in interest charged at once"
      ],
      [
        "- Total cost: $1,770 instead of $1,500",
        "- Total cost: about $1,830 ($1,440 + $60 + roughly $330 in interest) instead of $1,500"
      ],
      [
        "Home Depot's financing offers change periodically, but standard recurring offers include:",
        "Home Depot's financing offers change periodically. The everyday offer and typical promotional tiers are:"
      ],
      [
        "| $299 – $998 | 6 months deferred interest |",
        "| $299 or more (everyday offer) | 6 months deferred interest |"
      ],
      [
        "| $999 – $1,999 | 12 months deferred interest |",
        "| Select storewide or category promotions | 12 or 18 months deferred interest |"
      ],
      [
        "| $2,000+ | 24 months deferred interest |",
        "| Special promotional events | Up to 24 months deferred interest |"
      ],
      [
        "Home Depot offers a second card — the **Home Depot Commercial Revolving Charge** and the **Commercial Account** — for business and contractor use.",
        "Home Depot offers separate business credit — the **Pro Xtra Credit Card** (revolving) and the **Commercial Account** (pay in full) — for business and contractor use."
      ],
      [
        "- Net 30 billing terms (pay the full monthly balance within 30 days)",
        "- Pay-in-full billing on the Commercial Account, with up to 60 days to pay"
      ],
      [
        "If you are a contractor or business owner, the Commercial Account is more useful than the Consumer Credit Card, because net-30 billing lets you invoice customers before paying your supplier balance.",
        "If you are a contractor or business owner, the Commercial Account is more useful than the Consumer Credit Card, because its up-to-60-day payment window lets you invoice customers before paying your supplier balance."
      ],
      [
        "- You have limited credit options and need to establish credit — the 640+ approval threshold is accessible for fair credit",
        "- You have limited credit options and want to check your odds first — you can see if you prequalify with no impact to your credit score"
      ],
      [
        "| American Express Blue Cash Preferred | 3% at US supermarkets, 1% elsewhere | $95 |",
        "| American Express Blue Cash Preferred | 1% (its 6% rate applies at U.S. supermarkets, on up to $6,000 a year) | $0 intro first year, then $95 |"
      ],
      [
        "- **Online account access**: homedepot.syf.com (Synchrony manages online access; this redirects from myaccount.homedepot.com)",
        "- **Online account access**: sign in through the Credit Center on HomeDepot.com (the consumer card is issued and serviced by Citi)"
      ]
    ],
    "excerpt": "The Home Depot Consumer Credit Card, issued by Citi, has no annual fee and offers 6 months of deferred-interest financing on purchases of $299 or more, with up to 24 months during special promotions. It earns no rewards beyond a one-time new-account discount of up to $100, and its variable APR runs as high as 29.99%, so pay off promo balances in time.",
    "sources": [
      {
        "claim": "$0 annual fee; 6 months on $299+; up to 24 months during special promotions; up to $100 new-cardholder savings; prequalify with no credit impact",
        "url": "https://www.citi.com/credit-cards/citi-home-depot-consumer-credit-card"
      },
      {
        "claim": "Regular APR up to 29.99%",
        "url": "https://www.cnbc.com/select/home-depot-credit-card-review/"
      },
      {
        "claim": "Past 12-month storewide offer 11/5/25-12/17/25; deferred interest",
        "url": "https://www.homedepot.com/c/credit-center"
      },
      {
        "claim": "Commercial Account: pay in full, up to 60 days to pay; Pro Xtra Credit Card is revolving",
        "url": "https://corporate.homedepot.com/news/products/home-depot-introduces-new-and-enhanced-credit-options-pro-customers"
      },
      {
        "claim": "Blue Cash Preferred: 6% at U.S. supermarkets on up to $6,000/yr then 1%; $0 intro annual fee, then $95",
        "url": "https://americanexpress.com/us/credit-cards/blue-cash-preferred"
      }
    ]
  },
  "marcus-goldman-sachs-hysa-rate-2026": {
    "heading": "Quick answers: Goldman Sachs (Marcus) high-yield savings rate",
    "faqs": [
      {
        "question": "What is the Goldman Sachs high-yield savings account rate?",
        "answer": "Marcus by Goldman Sachs paid 3.50% APY on its High Yield Savings account as of late November 2026. The rate is variable and moves with Federal Reserve rate changes."
      },
      {
        "question": "Is the Goldman Sachs HYSA the same as Marcus?",
        "answer": "Yes. Marcus is the consumer banking brand of Goldman Sachs Bank USA, so the Goldman Sachs high-yield savings account is the Marcus High Yield Savings account."
      },
      {
        "question": "Does the Marcus HYSA have a minimum balance?",
        "answer": "No. Marcus High Yield Savings has no minimum deposit to open and no minimum balance to earn the APY."
      },
      {
        "question": "Does the Marcus HYSA have fees?",
        "answer": "No. Marcus charges no monthly maintenance fees on its High Yield Savings account."
      },
      {
        "question": "How does the Marcus savings rate compare with Ally?",
        "answer": "Marcus pays more: 3.50% APY in late November 2026 versus roughly 3.10%–3.20% at Ally. Ally adds checking, a debit card and ATM access."
      },
      {
        "question": "What are Goldman Sachs Marcus CD rates?",
        "answer": "Marcus paid 4.50% APY on its 1-year High Yield CD ($500 minimum) and 3.75% APY on its 7-month No-Penalty CD in November 2026. CD rates change often, so confirm before funding."
      },
      {
        "question": "Is the Marcus savings account FDIC insured?",
        "answer": "Yes. Marcus deposits are held at Goldman Sachs Bank USA, Member FDIC, and are insured up to $250,000 per depositor, per ownership category."
      }
    ],
    "corrections": [
      [
        "As of 2026, Marcus has consistently offered competitive rates in the 4.00%–4.50% APY range, though the exact rate changes periodically.",
        "As of late November 2026, Marcus pays 3.50% APY on its High Yield Savings account, though the exact rate changes periodically."
      ],
      [
        "| Marcus High Yield Savings | ~4.10% APY* |",
        "| Marcus High Yield Savings | 3.50% APY* |"
      ],
      [
        "| Marcus High Yield CD (1-year) | ~4.50% APY* |",
        "| Marcus High Yield CD (1-year) | 4.50% APY* |"
      ],
      [
        "| Marcus No-Penalty CD (7-month) | ~3.90% APY* |",
        "| Marcus No-Penalty CD (7-month) | 3.75% APY* |"
      ],
      [
        "*Rates are variable and subject to change.",
        "*Rates as of late November 2026; savings rates are variable and subject to change."
      ],
      [
        "| APY (2026) | ~4.10% | ~4.00% |",
        "| APY (late Nov 2026) | 3.50% | ~3.10%–3.20% |"
      ],
      [
        "| ATM access | ❌ No | ✅ (60,000+ AllPoint) |",
        "| ATM access | ❌ No | ✅ (75,000+ Allpoint and MoneyPass) |"
      ],
      [
        "- You make frequent withdrawals (federal law limits savings transfers)",
        "- You make frequent withdrawals (money moves out only by ACH transfer to a linked bank, which can take 1–3 business days)"
      ],
      [
        "| Marcus by Goldman Sachs | ~4.10% | Pure savings focus, trusted brand |",
        "| Marcus by Goldman Sachs | 3.50% | Pure savings focus, trusted brand |"
      ],
      [
        "| Ally Bank | ~4.00% | Full online bank (checking + savings) |",
        "| Ally Bank | ~3.10%–3.20% | Full online bank (checking + savings) |"
      ],
      [
        "| SoFi | ~4.20% | Also offers checking, investing |",
        "| SoFi | 3.30% (with direct deposit) | Also offers checking, investing; temporary APY boosts |"
      ],
      [
        "| American Express HYSA | ~4.00% | Strong brand, no ATM |",
        "| American Express HYSA | ~3.20% | Strong brand, no ATM |"
      ],
      [
        "| CIT Bank Platinum Savings | ~4.55% | Requires $5,000 minimum |",
        "| CIT Bank Platinum Savings | Varies | Top rate requires a $5,000+ balance |"
      ],
      [
        "| UFB Direct | ~4.25% | No minimum, high rate |",
        "| UFB Direct | Varies | No minimum, high rate |"
      ],
      [
        "However, federal regulations historically limited savings transfers to 6 per month (though this rule was relaxed in 2020 by the Fed).",
        "Federal Regulation D once limited savings withdrawals to 6 per month, but the Fed removed that requirement in April 2020."
      ]
    ],
    "sources": [
      {
        "claim": "Marcus savings 3.50% APY as of Nov 24, 2026; 1-year CD 4.50%",
        "url": "https://ratebrain.com/goldman-sachs-bank-savings-account"
      },
      {
        "claim": "Marcus HYSA 3.50% APY, $0 minimum balance (Nov 2026)",
        "url": "https://www.nerdwallet.com/banking/best/high-yield-online-savings-accounts"
      },
      {
        "claim": "Marcus No-Penalty CD 7-month 3.75% APY (Nov 25, 2026)",
        "url": "https://www.nerdwallet.com/best/banking/no-penalty-cds"
      },
      {
        "claim": "Ally ~3.10%-3.20%, SoFi 3.30% with direct deposit, Amex ~3.20% (Oct-Nov 2026)",
        "url": "https://www.forbes.com/advisor/banking/savings/best-high-yield-savings-accounts/"
      },
      {
        "claim": "Ally: 75,000+ Allpoint and MoneyPass ATMs",
        "url": "https://www.ally.com/help/bank/atms-withdrawals.html"
      },
      {
        "claim": "Fed removed Regulation D six-per-month limit in April 2020",
        "url": "https://www.federalreserve.gov/newsevents/pressreleases/bcreg20200424a.htm"
      }
    ]
  },
  "does-wells-fargo-have-zelle-in-2026-guide": {
    "heading": "Quick answers: Wells Fargo and Zelle",
    "faqs": [
      {
        "question": "Does Wells Fargo have Zelle?",
        "answer": "Yes. Zelle is built into the Wells Fargo app and Wells Fargo Online, so you can send money from an eligible checking or savings account without a separate download."
      },
      {
        "question": "Can I Zelle from Wells Fargo to Chase?",
        "answer": "Yes. Chase offers Zelle, so you can send money from Wells Fargo to a Chase customer using their Zelle-enrolled email or U.S. mobile number, typically within minutes."
      },
      {
        "question": "Does Wells Fargo offer Zelle for business accounts?",
        "answer": "Yes. Wells Fargo business customers can use Zelle through Wells Fargo Business Online, with limits of up to $15,000 per rolling 24 hours and $60,000 per rolling 30 days."
      },
      {
        "question": "Does Wells Fargo have a Zelle limit?",
        "answer": "Yes. Wells Fargo consumer accounts can send up to $3,500 in a rolling 24-hour period and $20,000 in a rolling 30-day period with Zelle. Limits for new recipients may start lower."
      },
      {
        "question": "Is Zelle free at Wells Fargo?",
        "answer": "Yes. Wells Fargo does not charge a fee to send or receive money with Zelle, though mobile carrier message and data rates may apply."
      },
      {
        "question": "Can you Zelle from Wells Fargo to Bank of America?",
        "answer": "Yes. Bank of America offers Zelle, so Wells Fargo customers can send money to a Bank of America account using the recipient's enrolled email or U.S. mobile number."
      },
      {
        "question": "Does Wells Fargo own Zelle?",
        "answer": "Partly. Zelle is run by Early Warning Services, LLC, which is co-owned by seven banks: Wells Fargo, Bank of America, JPMorgan Chase, Capital One, PNC, Truist and U.S. Bank."
      }
    ],
    "corrections": [
      [
        "- **Daily limit**: Up to $2,500 per day",
        "- **Daily limit**: Up to $3,500 in a rolling 24-hour period (consumer accounts)"
      ],
      [
        "- **Monthly limit**: Up to $20,000 per month",
        "- **Monthly limit**: Up to $20,000 in a rolling 30-day period (consumer accounts)"
      ],
      [
        "- **Per transaction**: No individual transaction cap (as long as daily/monthly limits aren't exceeded)",
        "- **Business accounts**: Up to $15,000 per rolling 24 hours and $60,000 per rolling 30 days"
      ],
      [
        "Premium account holders or those with longer account histories may qualify for higher limits.",
        "Some consumer customers may see higher limits based on risk factors and payment history, and the amount you can send to a new recipient may start lower."
      ],
      [
        "| **Daily Limit** | $2,500 | $2,500–$5,000 | $2,500 |",
        "| **Daily Limit** | $3,500 (rolling 24 hours) | Varies by account | Varies by account |"
      ],
      [
        "| **Monthly Limit** | $20,000 | $20,000–$40,000 | $20,000 |",
        "| **Monthly Limit** | $20,000 (rolling 30 days) | Varies by account | Varies by account |"
      ],
      [
        "The primary differences lie in daily and monthly transfer limits, which may be higher at Chase for premium account holders.",
        "The primary differences lie in daily and monthly transfer limits, which each bank sets by account type and history."
      ],
      [
        "Wells Fargo's own P2P service allows transfers between enrolled users, though Zelle is the preferred modern option.",
        "Wells Fargo's person-to-person payments run through Zelle, so there is no separate Wells Fargo P2P service to choose."
      ],
      [
        "Wire transfers typically cost $15–$25 per transaction.",
        "Wire fees depend on the wire type and your account, so check Wells Fargo's current fee schedule before sending."
      ],
      [
        "A: Yes, you may be eligible for a higher limit based on your account type, account history, and banking activity. Contact Wells Fargo customer service to request a limit increase.",
        "A: Possibly. Wells Fargo says some consumer customers may see higher limits based on risk factors and payment history, and limits to a new recipient may rise after you send subsequent payments."
      ]
    ],
    "sources": [
      {
        "claim": "Consumer Zelle limits $3,500/24h and $20,000/30 days; business $15,000/$60,000; no fee",
        "url": "https://www.wellsfargo.com/help/online-banking/zelle-faqs/"
      },
      {
        "claim": "Zelle built into the Wells Fargo app",
        "url": "https://www.wellsfargo.com/online-banking/zelle/"
      },
      {
        "claim": "Early Warning Services owned by seven banks",
        "url": "https://en.wikipedia.org/wiki/Zelle"
      }
    ]
  },
  "does-amex-have-zelle-in-2026-alternatives-explained": {
    "heading": "Quick answers: American Express and Zelle",
    "faqs": [
      {
        "question": "Does Amex have Zelle?",
        "answer": "Yes, but only on checking. Zelle works with the American Express Rewards Checking account and American Express Business Checking, not with Amex credit or charge cards."
      },
      {
        "question": "Does Amex checking have Zelle?",
        "answer": "Yes. Amex Rewards Checking customers can enroll in Zelle with the email or U.S. mobile number tied to the account and send money in the Amex App or online."
      },
      {
        "question": "Does Amex savings have Zelle?",
        "answer": "No. Amex requires enrollment in Zelle with a Rewards Checking account, so the High Yield Savings account can't send Zelle payments directly; move money to Rewards Checking first."
      },
      {
        "question": "What is the American Express Zelle limit?",
        "answer": "American Express sets no limit on receiving money with Zelle. Sending limits do apply, and Amex lists them on its Zelle sending-limits page and in your account."
      },
      {
        "question": "Does Amex Business Checking have Zelle?",
        "answer": "Yes. Admin users on an American Express Business Checking account can send and receive money with Zelle."
      },
      {
        "question": "Is Zelle free with American Express?",
        "answer": "Yes. American Express doesn't charge any fees for using Zelle in the Amex App or online, though mobile carrier fees may apply."
      },
      {
        "question": "Can I use Zelle with my American Express credit card?",
        "answer": "No. Amex credit and charge cards can't send Zelle payments, but U.S. consumer cardholders can pay Venmo and PayPal users with Send & Split in the Amex App."
      }
    ],
    "corrections": [
      [
        "Yes, American Express does have Zelle—but only if you hold an **Amex Rewards Checking account**.",
        "Yes, American Express does have Zelle—but only if you hold an **Amex Rewards Checking account** (or, for small businesses, an American Express Business Checking account)."
      ],
      [
        "Zelle functionality through American Express is **limited to Amex Rewards Checking account holders**.",
        "Zelle functionality through American Express is **limited to Amex Rewards Checking and Business Checking account holders**; the Amex High Yield Savings account can't enroll on its own."
      ],
      [
        "can also send money through **PayPal and Venmo** directly from their Amex card accounts without paying fees—a significant advantage",
        "can also send money through **PayPal and Venmo** directly from their Amex card accounts with Send & Split, with no Amex fee (the payment posts as a purchase on your Card)—a significant advantage"
      ],
      [
        "| **Zelle Access** | Rewards Checking only | Yes (most accounts) | No | No |",
        "| **Zelle Access** | Rewards Checking and Business Checking only | Yes (most accounts) | No | No |"
      ],
      [
        "| **Transaction Speed** | Instant (Zelle) | Instant (Zelle) | 1-3 days (standard) | 1-2 days (standard) |",
        "| **Transaction Speed** | Minutes (Zelle) | Minutes (Zelle) | 1-3 days (standard) | 1-3 days (standard) |"
      ],
      [
        "| **Business Payments** | Limited | Yes (PayPal integration) | No | Yes |",
        "| **Business Payments** | Yes (Zelle on Business Checking) | Yes (Zelle for business accounts) | Yes (business profiles) | Yes |"
      ],
      [
        "AmEx's decision to restrict Zelle to Rewards Checking account holders reflects the platform's structure.",
        "AmEx's decision to restrict Zelle to its checking accounts (Rewards Checking and Business Checking) reflects the platform's structure."
      ],
      [
        "American Express does offer Zelle, but access is restricted to Amex Rewards Checking account holders.",
        "American Express does offer Zelle, but access is restricted to Amex Rewards Checking and Business Checking account holders."
      ],
      [
        "A: No. Zelle is only available through American Express Rewards Checking accounts, not traditional credit or charge cards.",
        "A: No. Zelle is only available through American Express Rewards Checking and Business Checking accounts, not credit or charge cards."
      ],
      [
        "A: Zelle transfers are typically instant, delivering funds to the recipient's bank account within minutes.",
        "A: Transfers between enrolled users typically arrive within minutes, though American Express notes that select transactions could take up to three business days."
      ],
      [
        "A: Limits vary based on your account history and security verification. Check your Amex App for your specific daily transfer limit.",
        "A: There is no limit on receiving money. Sending limits apply; American Express lists them on its Zelle limits page, and you can check them in your account."
      ]
    ],
    "sources": [
      {
        "claim": "Zelle with Rewards Checking; no Amex fee; no receiving limit; minutes, some up to three business days",
        "url": "https://www.americanexpress.com/en-us/banking/online-checking/frequently-asked-questions/zelle/"
      },
      {
        "claim": "Admin users on American Express Business Checking can use Zelle",
        "url": "https://www.americanexpress.com/en-us/banking/online-checking/zelle-small-business/"
      },
      {
        "claim": "Send & Split to Venmo/PayPal users; posts as a charge",
        "url": "https://www.americanexpress.com/en-us/services/send-and-split/"
      }
    ],
    "excerpt": "Yes, American Express offers Zelle through its Amex Rewards Checking and Business Checking accounts, so you can send and receive money in minutes with no Amex fee. Amex credit cards can't use Zelle. Learn how to use AmEx Zelle, compare it with PayPal and Venmo, and see which payment method works best for you."
  },
  "are-chase-and-capital-one-affiliated": {
    "heading": "Quick answers: Chase and Capital One",
    "faqs": [
      {
        "question": "Does Chase own Capital One?",
        "answer": "No. Chase is owned by JPMorgan Chase & Co., while Capital One Financial Corporation is a separate public company (NYSE: COF). Neither holds an ownership stake in the other."
      },
      {
        "question": "Does Capital One own Chase?",
        "answer": "No. Capital One has never owned or acquired Chase; its big recent acquisition was Discover Financial Services, completed on May 18, 2025."
      },
      {
        "question": "Are Capital One and Chase the same company?",
        "answer": "No. Chase and Capital One are separate, competing banks with different owners, CEOs and headquarters. Chase is based in New York, and Capital One is based in McLean, Virginia."
      },
      {
        "question": "Does JPMorgan own Capital One?",
        "answer": "No. JPMorgan Chase & Co. has no ownership stake in Capital One, and the two are independent publicly traded competitors."
      },
      {
        "question": "Capital One vs Chase: which bank is better?",
        "answer": "Chase is usually better for branch access and travel rewards, while Capital One is usually better for no-fee banking and higher savings rates. Capital One 360 Performance Savings paid about 3.20% APY in November 2026, versus about 0.01% on Chase's standard savings."
      },
      {
        "question": "Can I transfer money from Chase to Capital One?",
        "answer": "Yes. Because the banks are unrelated, you move money between them like any two banks: link the accounts for an online external transfer, or send it with Zelle."
      }
    ],
    "corrections": [
      [
        "| **Assets (2025)** | ~$3.9 trillion | ~$480 billion |",
        "| **Total assets** | ~$4.6 trillion (Sept. 30, 2025) | ~$660 billion (after buying Discover) |"
      ],
      [
        "the largest bank in the United States by assets (~$3.9 trillion as of 2025).",
        "the largest bank in the United States by assets (~$4.6 trillion as of September 30, 2025)."
      ],
      [
        "Capital One pioneered data-driven credit card marketing and has grown to become the 10th-largest US bank by assets.",
        "Capital One pioneered data-driven credit card marketing and has grown into one of the 10 largest US banks by assets."
      ],
      [
        "**One thing to note**: As of 2024, Capital One has a pending acquisition of Discover Financial Services, which would add Discover's payment network and card portfolio. Even if completed, this would make Capital One *larger and more independent* — not acquired by or affiliated with Chase.",
        "**One thing to note**: Capital One completed its acquisition of Discover Financial Services on May 18, 2025, adding Discover's payment network and card portfolio. That deal made Capital One *larger and more independent* — it did not make it part of, or affiliated with, Chase."
      ],
      [
        "| **Best travel card** | Sapphire Reserve (3x travel, extensive partners) |",
        "| **Best travel card** | Sapphire Reserve (8x on Chase Travel, 4x on flights and hotels booked direct) |"
      ],
      [
        "| **Signup bonuses** | Typically 60,000–90,000 points | Typically 60,000–100,000 miles |",
        "| **Signup bonuses** | Vary by card and change often | Vary by card and change often |"
      ],
      [
        "| **Savings APY** | ~0.01% standard | ~4.35% (360 Performance Savings) |",
        "| **Savings APY** | ~0.01% standard | ~3.20% (360 Performance Savings, Nov. 2026) |"
      ],
      [
        "| **Branch access** | 4,700+ branches | ~300 locations (Capital One Cafés) |",
        "| **Branch access** | 5,000+ branches | Limited branches plus Capital One Cafés in select cities |"
      ],
      [
        "| **ATM network** | 15,000+ Chase ATMs |",
        "| **ATM network** | Nearly 15,000 Chase ATMs |"
      ]
    ],
    "sources": [
      {
        "claim": "Capital One completed Discover acquisition May 18, 2025; combined ~$669B assets",
        "url": "https://ebsco.com/research-starters/business-and-management/capital-one-financial-corporation"
      },
      {
        "claim": "JPMorgan Chase $4.6 trillion in assets as of Sept 30, 2025",
        "url": "https://jpmorganchaseco.gcs-web.com/static-files/b86aa36b-432a-48d1-9a0a-b51bba3bb922"
      },
      {
        "claim": "Chase has more than 5,000 branches and nearly 15,000 ATMs",
        "url": "https://media.chase.com/news/chase-to-open-more-than-160-branches-in-over-30-states-in-2026"
      },
      {
        "claim": "Sapphire Reserve earns 8x on Chase Travel, 4x flights/hotels booked direct",
        "url": "https://www.creditkarma.com/credit-cards/i/csr-revamp-guide"
      },
      {
        "claim": "Capital One 360 Performance Savings 3.20% APY, Nov 2026",
        "url": "https://www.bankrate.com/banks/capital-one-bank-usa-national-association/2253891/"
      }
    ]
  },
  "does-walmart-cash-checks": {
    "heading": "Quick answers: cashing checks at Walmart",
    "faqs": [
      {
        "question": "Does Walmart cash checks?",
        "answer": "Yes. Walmart cashes payroll, government, tax refund, cashier's, insurance settlement and 401(k) checks for a fee of up to $4 or $8. No bank account is needed."
      },
      {
        "question": "Does Walmart cash personal or handwritten checks?",
        "answer": "Mostly no. Walmart only cashes two-party personal checks at select stores, up to $200 per check with a maximum $6 fee."
      },
      {
        "question": "Does Walmart cash third-party checks?",
        "answer": "No. Walmart does not cash checks signed over to you by someone else, so the check must be made out to the person presenting it."
      },
      {
        "question": "How much does Walmart charge to cash a check?",
        "answer": "Walmart charges up to $4 for checks of $1,000 or less and up to $8 for checks over $1,000 up to $5,000. From January through April, the per-check limit rises to $7,500."
      },
      {
        "question": "Can you cash a cashier's check at Walmart?",
        "answer": "Yes. Walmart cashes cashier's checks under the same up-to-$4 or up-to-$8 fee schedule, with a $5,000 per-check limit ($7,500 January through April)."
      },
      {
        "question": "Does Walmart cash checks for free?",
        "answer": "No. Walmart charges a check-cashing fee of up to $4 or $8 depending on the amount, and the fee is deducted from your check."
      },
      {
        "question": "What ID do you need to cash a check at Walmart?",
        "answer": "You need a valid government-issued photo ID, such as a driver's license, state ID or US passport, plus the endorsed check."
      }
    ],
    "corrections": [
      [
        "| Two-party personal checks | ✓ Yes (select locations, lower limits) |",
        "| Two-party personal checks | ✓ Yes (select locations, up to $200, max $6 fee) |"
      ],
      [
        "| **Daily limit** | $5,000 (some locations enforce per-day caps) |",
        "| **Daily limit** | Not published (varies by store) |"
      ],
      [
        "| **Check cashing app (Ingo)** | 1% (min $5) + instant fee | 3–4% for instant | No |",
        "| **Check cashing app (Ingo)** | ~$10–$25 (2–5% for funds in minutes) | ~$30–$75 (2–5% for funds in minutes) | No |"
      ],
      [
        "- **Tax preparation** (seasonal) — Many locations offer H&R Block tax services during tax season",
        "- **Tax preparation** (seasonal) — Jackson Hewitt operates tax offices inside thousands of Walmart stores during tax season"
      ],
      [
        "During prior stimulus rounds, Walmart temporarily waived the fee on stimulus checks; check your local store for current policy on any future government payments.",
        "Standard check-cashing fees apply unless Walmart announces otherwise, so check your local store for current policy on any future government payments."
      ]
    ],
    "sources": [
      {
        "claim": "Walmart fees $4 up to $1,000, $8 for $1,000.01–$5,000; $5,000 limit rising to $7,500 Jan–Apr",
        "url": "https://www.walmart.com/cp/check-cashing/632047"
      },
      {
        "claim": "Two-party personal checks at select locations, up to $200, max $6 fee",
        "url": "https://dealnews.com/features/walmart/cash-checks"
      },
      {
        "claim": "Accepted check types; photo ID required; fee deducted from check",
        "url": "https://www.mybanktracker.com/news/how-to-cash-check-walmart"
      },
      {
        "claim": "Ingo Money: 2% payroll/government, 5% other checks for funds in minutes",
        "url": "https://app.ingomoney.com/faq/"
      },
      {
        "claim": "Jackson Hewitt offices inside 2,600+ Walmart stores",
        "url": "https://www.jacksonhewitt.com/file-taxes-options-products/file-taxes-walmart/"
      }
    ]
  },
  "does-best-buy-price-match-amazon": {
    "heading": "Quick answers: Best Buy price match and Amazon",
    "faqs": [
      {
        "question": "Does Best Buy price match Amazon?",
        "answer": "Yes. Best Buy matches Amazon.com prices on identical new, in-stock items that are sold and shipped by Amazon itself, not third-party sellers."
      },
      {
        "question": "Does Amazon price match Best Buy?",
        "answer": "No. Amazon has no price-match policy, so it will not lower its price to match Best Buy."
      },
      {
        "question": "Does Best Buy price match other online stores?",
        "answer": "Yes. Best Buy's Price Match Guarantee covers a set list of qualified competitors, including Amazon, Walmart, Target, Costco and Apple."
      },
      {
        "question": "Which Amazon prices does Best Buy not match?",
        "answer": "Best Buy won't match Prime-exclusive prices, third-party Marketplace listings, open-box or renewed items, bundles, coupon prices or limited-time daily deals."
      },
      {
        "question": "How do I get Best Buy to price match Amazon online?",
        "answer": "Start a chat on BestBuy.com or in the Best Buy app, or call 1-888-237-8289, and share the live Amazon product page. In store, show the listing to an associate at checkout."
      }
    ],
    "corrections": [
      [
        "- **No return shipping**: Bring it back to any location within 15 days (30 days for Elite members, 45 for Elite Plus)",
        "- **No return shipping**: Bring it back to any location within 15 days for most products (60 days for My Best Buy Plus and Total members)"
      ]
    ],
    "sources": [
      {
        "claim": "Qualified competitors incl. Amazon; Amazon must be seller; exclusions; request via chat or 1-888-237-8289",
        "url": "https://visualping.io/blog/best-buy-price-match"
      },
      {
        "claim": "My Best Buy Plus and Total members get a 60-day return window; standard is 15 days",
        "url": "https://www.bestbuy.com/membership"
      },
      {
        "claim": "Amazon does not price match competitors",
        "url": "https://www.pricefy.io/articles/amazon-price-matching"
      }
    ]
  },
  "does-home-depot-take-apple-pay": {
    "heading": "Quick answers: Apple Pay, Google Pay and tap to pay at Home Depot",
    "faqs": [
      {
        "question": "Does Home Depot accept Google Pay?",
        "answer": "Yes, at contactless-enabled registers in US stores. Google Pay works on the same tap-to-pay readers as Apple Pay, which Home Depot began rolling out in October 2024."
      },
      {
        "question": "Does Home Depot take Apple Pay in store?",
        "answer": "Yes. Home Depot accepts Apple Pay at contactless-enabled registers in its US stores after rolling out tap-to-pay starting in October 2024."
      },
      {
        "question": "Does Home Depot do tap to pay?",
        "answer": "Yes. Home Depot began rolling out contactless tap-to-pay in US stores in October 2024 and expected most stores and registers to have it by year-end."
      },
      {
        "question": "Can I use Apple Pay on HomeDepot.com or the Home Depot app?",
        "answer": "Not reliably. Home Depot has not officially announced Apple Pay for its website or app, so check the payment options shown at checkout; PayPal is accepted online."
      },
      {
        "question": "Has Home Depot always taken Apple Pay?",
        "answer": "No. Home Depot dropped Apple Pay in 2015 and only brought contactless payments back to US stores starting in October 2024."
      },
      {
        "question": "Does Lowe's take Apple Pay?",
        "answer": "Yes. Lowe's enabled Apple Pay in its US stores in December 2023, about a year before Home Depot began its own rollout."
      }
    ],
    "corrections": [
      [
        "**Yes — Home Depot accepts Apple Pay** at all of its U.S. store locations.",
        "**Yes — Home Depot accepts Apple Pay** at contactless-enabled registers in its U.S. stores."
      ],
      [
        "Apple Pay is also accepted on the Home Depot website and mobile app.",
        "Home Depot has not officially announced Apple Pay for its website or app, so check the payment options shown at checkout."
      ],
      [
        "**Yes.** Home Depot has NFC-enabled (near-field communication) payment terminals at all checkout lanes, including self-checkout.",
        "**Yes.** Home Depot began rolling out NFC-enabled (near-field communication) contactless payment in its U.S. stores in October 2024, and said it expected most stores and registers to have it by the end of that year."
      ],
      [
        "Apple Pay works when shopping on HomeDepot.com from Safari on iPhone, iPad, or Mac:",
        "If Apple Pay appears as a payment option when you check out on HomeDepot.com in Safari on iPhone, iPad, or Mac:"
      ],
      [
        "Apple Pay is available in the Home Depot iOS app:",
        "If Apple Pay is offered at checkout in the Home Depot iOS app:"
      ],
      [
        "| **Apple Pay** | ✓ Yes | ✓ Yes | ✓ Yes |",
        "| **Apple Pay** | ✓ Yes (contactless registers) | Check at checkout | Check at checkout |"
      ],
      [
        "| Google Pay | ✓ Yes | ✓ Yes | — |",
        "| Google Pay | ✓ Yes (contactless registers) | — | — |"
      ],
      [
        "**Yes.** The Home Depot iOS app supports Apple Pay at checkout. This is particularly useful for:",
        "**Check at checkout.** Home Depot has not officially announced Apple Pay support in its iOS app, so look for it among the payment options when you check out. App checkout is particularly useful for:"
      ],
      [
        "The **Home Depot Pro** app (for contractors and professional buyers) also supports Apple Pay. Pro Xtra account holders can complete purchases and track spending through the app using Apple Pay.",
        "The **Home Depot Pro** app (for contractors and professional buyers) lets Pro Xtra account holders complete purchases and track spending; in stores, they can still tap Apple Pay at contactless-enabled registers."
      ],
      [
        "2. **Enable NFC** — Go to Settings and ensure NFC is enabled on your iPhone.",
        "2. **Position your phone correctly** — iPhones have no NFC toggle; hold the top of your iPhone near the reader, where the NFC antenna sits."
      ],
      [
        "| **Apple Pay in-store** | ✓ Yes (all U.S. stores) | ✓ Yes (all U.S. stores) |",
        "| **Apple Pay in-store** | ✓ Yes (contactless rollout began Oct. 2024) | ✓ Yes (since December 2023) |"
      ],
      [
        "| **Apple Pay online** | ✓ Yes (via Safari) | ✓ Yes (via Safari) |",
        "| **Apple Pay online** | Check at checkout | Check at checkout |"
      ],
      [
        "| **Apple Pay in app** | ✓ Yes | ✓ Yes |",
        "| **Apple Pay in app** | Check at checkout | Check at checkout |"
      ],
      [
        "Both stores have fully implemented contactless payments across their networks.",
        "Both stores now take contactless payments in store — Lowe's since December 2023 and Home Depot since its rollout began in October 2024."
      ],
      [
        "Home Depot accepts Apple Pay everywhere — in all U.S. stores (including self-checkout), on HomeDepot.com, and in the iOS app.",
        "Home Depot accepts Apple Pay at contactless-enabled registers in its U.S. stores; for online and app orders, check the payment options shown at checkout."
      ]
    ],
    "sources": [
      {
        "claim": "Home Depot began rolling out contactless in U.S. stores Oct 2024",
        "url": "https://9to5mac.com/2024/10/08/home-depot-apple-pay-support/"
      },
      {
        "claim": "Home Depot rolling out Apple Pay (Oct 2024); Lowe's enabled Apple Pay Dec 2023",
        "url": "https://macrumors.com/2024/10/09/home-depot-and-heb-rolling-out-apple-pay"
      },
      {
        "claim": "Home Depot dropped Apple Pay in 2015",
        "url": "https://www.macrumors.com/2015/05/05/home-depot-quietly-drops-apple-pay/"
      },
      {
        "claim": "Home Depot online accepts PayPal; no official Apple Pay online announcement",
        "url": "https://dealnews.com/features/home-depot/apple-pay"
      }
    ],
    "excerpt": "Yes — Home Depot accepts Apple Pay at contactless-enabled registers in its U.S. stores, after starting its tap-to-pay rollout in October 2024. Google Pay works on the same readers. Home Depot hasn't announced Apple Pay for its website or app, so check the options at checkout. Here's how to use it and what to know."
  },
  "best-food-delivery-apps-2026-a-complete-comparison": {
    "heading": "Quick answers: best food delivery apps",
    "faqs": [
      {
        "question": "What is the best food delivery app?",
        "answer": "DoorDash is the best all-around food delivery app for most US users, with the biggest restaurant selection and an estimated 60–67% market share. Uber Eats is the strongest runner-up, especially if you already use Uber."
      },
      {
        "question": "What are the best alternatives to Uber Eats?",
        "answer": "DoorDash and Grubhub are the main US alternatives to Uber Eats for restaurant delivery. For groceries, Instacart is the leader, and Gopuff covers convenience items and late-night snacks."
      },
      {
        "question": "Who are DoorDash's biggest competitors?",
        "answer": "Uber Eats is DoorDash's biggest competitor, with Grubhub a distant third at under 10% of US meal delivery. Instacart and Gopuff compete with DoorDash for grocery and convenience orders."
      },
      {
        "question": "How much do food delivery memberships cost?",
        "answer": "DashPass, Uber One and Grubhub+ each cost $9.99 per month, and DashPass and Uber One also offer $96 annual plans. Grubhub+ free delivery applies to eligible orders of $12 or more."
      },
      {
        "question": "What is the best grocery delivery app in 2026?",
        "answer": "Instacart is the best grocery delivery app for most shoppers because it partners with major supermarket chains and offers same-day delivery. DoorDash, Uber Eats and Grubhub also deliver groceries in many areas."
      },
      {
        "question": "What are good food delivery apps besides DoorDash and Grubhub?",
        "answer": "Uber Eats is the largest alternative, and Wonder, Gopuff and direct ordering through restaurant apps are worth checking locally. Lyft Go members also get DoorDash DashPass included for $9.99 a month."
      }
    ],
    "corrections": [
      [
        "**Market Position:** The market leader with over 65% of the food delivery market share",
        "**Market Position:** The U.S. market leader, with an estimated 60–67% share of meal-delivery sales depending on the source"
      ],
      [
        "- Partnerships with over 825,000 restaurants",
        "- More than 600,000 U.S. merchant partners (as of December 2025)"
      ],
      [
        "- Over 825,000 restaurant partnerships",
        "- More than 1.5 million active merchants worldwide"
      ],
      [
        "- Expanded to include restaurant delivery in select markets",
        "- Restaurant delivery powered by Uber Eats inside the Instacart app"
      ],
      [
        "| DoorDash | 825,000+ | 65% | Fast | Maximum choice | DashPass |",
        "| DoorDash | 600,000+ (U.S.) | ~60–67% | Fast | Maximum choice | DashPass |"
      ],
      [
        "| Uber Eats | 825,000+ | ~25% | Variable | Uber integration | Uber Pass |",
        "| Uber Eats | 1.5M+ (global) | ~23–25% | Variable | Uber integration | Uber One |"
      ],
      [
        "| Grubhub | 400,000+ | ~10% | Moderate | Local restaurants | Grubhub+ |",
        "| Grubhub | 415,000+ | Under 10% | Moderate | Local restaurants | Grubhub+ |"
      ],
      [
        "| Lyft Food | Regional | <5% | Good | Budget-conscious | Standard |",
        "| Gopuff | N/A (convenience items) | Small | Fast | Snacks, essentials and alcohol | Membership |"
      ],
      [
        "### Uber Pass",
        "### Uber One"
      ],
      [
        "Integrates with Uber Pass ($9.99/month) for:",
        "Uber One costs $9.99/month (or $96/year) and offers:"
      ],
      [
        "- **Wonder:** Focuses on convenience and quick delivery",
        "- **Wonder:** Food-hall-style delivery from multiple restaurant concepts in one order (Wonder also owns Grubhub)"
      ],
      [
        "- **Relay:** Emphasizes sustainability and local restaurants",
        "- **Lyft Go:** Lyft's $9.99/month membership that includes DoorDash DashPass plus Lyft credit back"
      ]
    ],
    "sources": [
      {
        "claim": "DoorDash ~60–67% US share; Uber Eats ~23%; Grubhub under 10%",
        "url": "https://fortune.com/article/doordash-delivery-wars-ceo-tony-xu-fortune-500-grubhub-uber-eats-suburbs-mark-zuckerberg"
      },
      {
        "claim": "DoorDash ~67% share, Uber Eats second, Grubhub third",
        "url": "https://www.nrn.com/delivery-takeout-solutions/why-the-restaurant-delivery-wars-have-a-clear-winner"
      },
      {
        "claim": "DoorDash: more than 600,000 merchants as of December 2025",
        "url": "https://about.doordash.com/en-us/news/2025-eir"
      },
      {
        "claim": "Uber Eats: over 1.5 million active merchants globally",
        "url": "https://merchants.ubereats.com/us/en/resources/community/merchant-impact/"
      },
      {
        "claim": "Grubhub: over 415,000 merchants in 4,000+ US cities",
        "url": "https://about.grubhub.com"
      },
      {
        "claim": "Uber Eats powers restaurant delivery in the Instacart app",
        "url": "https://investor.uber.com/news-events/news/press-release-details/2024/Uber-Eats-to-Power-Restaurant-Delivery-on-Instacart/default.aspx"
      },
      {
        "claim": "Uber One $9.99/month or $96/year",
        "url": "https://www.ubereats.com/page/membership/index.html"
      },
      {
        "claim": "Grubhub+ $9.99/month; free delivery minimum $12",
        "url": "https://www.restaurantdive.com/news/grubhub-debuts-benefits-focused-subscription-service/572997/"
      },
      {
        "claim": "Wonder acquired Grubhub",
        "url": "https://www.emarketer.com/content/grubhub-instacart-grocery-partnership-competition-doordash-uber"
      },
      {
        "claim": "Lyft Go $9.99/month includes DashPass",
        "url": "https://thenextweb.com/news/uber-eats-on-amazon-prime-grubhub-lyft-go-doordash"
      }
    ]
  },
  "ai-chatbots-compared-chatgpt-vs-claude-vs-gemini": {
    "heading": "Quick answers: ChatGPT vs Claude vs Gemini",
    "faqs": [
      {
        "question": "Which is best: ChatGPT, Claude or Gemini?",
        "answer": "No single chatbot wins everything: Claude is a top pick for writing and coding, ChatGPT is the best all-rounder, and Gemini is best inside Google apps. Try the free tiers of all three before paying."
      },
      {
        "question": "How much do ChatGPT, Claude and Gemini cost?",
        "answer": "All three have free tiers, and the main paid plans cost about $20 a month: ChatGPT Plus $20, Claude Pro $20 and Google AI Pro $19.99. Heavy-use tiers start around $100 a month, and ChatGPT Go costs $8."
      },
      {
        "question": "What are the latest ChatGPT, Claude and Gemini models?",
        "answer": "As of November 2026, the newest models are OpenAI's GPT-6 family, Anthropic's Claude Opus 5.5 and Sonnet 5.5, and Google's Gemini 4 family. Each company ships updates every few months."
      },
      {
        "question": "Is Claude, ChatGPT or Gemini best for coding?",
        "answer": "Claude and ChatGPT are the strongest coding assistants, backed by dedicated coding agents in Claude Code and OpenAI's Codex. Gemini is capable too and fits teams already built on Google tools."
      },
      {
        "question": "Which AI chatbot is best for writing?",
        "answer": "Claude is the usual pick for writing because it produces nuanced, well-structured prose that needs less editing. ChatGPT is a close second and adds built-in image generation for creative projects."
      },
      {
        "question": "Which AI can handle the longest documents?",
        "answer": "Claude and Gemini handle the longest documents, with context windows of up to 1M tokens versus about 256K in ChatGPT Plus and 400K in ChatGPT Pro."
      },
      {
        "question": "What do you get for free with ChatGPT, Claude and Gemini?",
        "answer": "All three offer free plans with current models but tighter usage limits than paid plans. Claude Free includes the Sonnet and Haiku models, and ChatGPT and Gemini give free users their fast everyday models."
      },
      {
        "question": "Which is best for business: ChatGPT, Claude or Gemini?",
        "answer": "All three sell team plans with admin controls: ChatGPT Business and Enterprise, Claude Team and Enterprise, and Gemini through Google Workspace. Claude Team starts at $20 per seat per month billed annually."
      }
    ],
    "corrections": [
      [
        "| Latest Model | GPT-5 | Claude 4.6 | Gemini 2.5 |",
        "| Latest Model | GPT-6 family | Claude Opus 5.5 | Gemini 4 family |"
      ],
      [
        "| Long Context | 128K | 1M | 2M |",
        "| Long Context | Up to 256K (Plus) / 400K (Pro) | Up to 1M | 1M (AI Pro) |"
      ],
      [
        "Claude 4.6's 1M token context window is game-changing for research and analysis.",
        "Claude's context window of up to 1M tokens is game-changing for research and analysis."
      ],
      [
        "Its multimodal capabilities are particularly strong, and the 2M context window leads the industry.",
        "Its multimodal capabilities are particularly strong, and Google AI Pro subscribers get a 1M-token context window."
      ],
      [
        "- **Creative Work**: ChatGPT's DALL-E integration makes it the creative powerhouse",
        "- **Creative Work**: ChatGPT's built-in image generation makes it the creative powerhouse"
      ],
      [
        "Premium plans range from $20-30/month for individual users.",
        "Standard paid plans cost about $20/month: ChatGPT Plus is $20, Claude Pro is $20 ($17/month billed annually) and Google AI Pro is $19.99. Heavy-use tiers start around $100/month (ChatGPT Pro, Claude Max, Google AI Ultra), and ChatGPT Go costs $8/month."
      ]
    ],
    "sources": [
      {
        "claim": "ChatGPT plan models and context windows (Plus 256K, Pro 400K)",
        "url": "https://chatgpt.com/pricing"
      },
      {
        "claim": "GPT-6 Sol and Luna launched Sept 22, 2026",
        "url": "https://openai.com/index/introducing-gpt-6-sol-and-luna"
      },
      {
        "claim": "ChatGPT Go $8, Plus $20",
        "url": "https://openai.com/index/introducing-chatgpt-go"
      },
      {
        "claim": "ChatGPT Pro $100 tier",
        "url": "https://techcrunch.com/2026/04/09/chatgpt-pro-plan-100-month-codex/"
      },
      {
        "claim": "Claude Free (Sonnet, Haiku), Pro $20 ($17 annual), Max $100, Team $20 per seat, up to 1M context",
        "url": "https://claude.com/pricing"
      },
      {
        "claim": "Claude Opus 5.5 and Sonnet 5.5 released Sept 2026",
        "url": "https://support.claude.com/en/articles/12138966-release-notes"
      },
      {
        "claim": "Gemini 4 family (Hydrogen, Neon, Carbon); AI Pro 1M-token context",
        "url": "https://gemini.google/subscriptions/"
      },
      {
        "claim": "Google AI Pro $19.99/month; AI Ultra tiers",
        "url": "https://blog.google/products-and-platforms/products/google-one/google-ai-subscriptions/"
      }
    ]
  },
  "golden-corral-menu": {
    "heading": "Quick answers: Golden Corral menu and prices",
    "faqs": [
      {
        "question": "How much is Golden Corral for adults?",
        "answer": "Adult dinner at Golden Corral typically runs about $16.99–$19.99 and weekday lunch about $12.99–$15.99, depending on location and day. Drinks usually cost extra."
      },
      {
        "question": "How much is Golden Corral breakfast?",
        "answer": "Golden Corral's weekend breakfast buffet typically costs about $11.99–$13.99 for adults, though each location sets its own price. Through the end of 2026, many locations run a $2.50 kids weekend breakfast buffet deal."
      },
      {
        "question": "Are Golden Corral prices the same at every location?",
        "answer": "No, prices differ by restaurant because about 99% of Golden Corral locations are franchise-owned and set their own prices. Call or check your local restaurant for exact prices."
      },
      {
        "question": "How much does Golden Corral cost for kids?",
        "answer": "Kids' prices vary by location and age, but children 3 and under usually eat free and older kids pay well below the adult price. Golden Corral's $2.50 kids weekend breakfast buffet promotion runs through the end of 2026."
      },
      {
        "question": "What is on the Golden Corral buffet?",
        "answer": "Golden Corral's buffet includes carved pot roast and turkey, fried and baked chicken, hot sides, a salad bar, and desserts. The dessert bar is known for its chocolate fountain."
      },
      {
        "question": "How many Golden Corral locations are there?",
        "answer": "Golden Corral had 348 restaurants at the end of 2025, according to its franchise disclosure document. The chain confirmed at least six closures in 2026 while six new restaurants were in development."
      }
    ],
    "corrections": [
      [
        "with approximately 350 locations in 40+ states, most concentrated in the South, Midwest, and Southeast",
        "with about 350 locations (348 at the end of 2025, per its franchise disclosure document), most concentrated in the South, Midwest, and Southeast"
      ],
      [
        "Here is everything on the Golden Corral buffet with 2026 prices.",
        "Here is everything on the Golden Corral buffet with estimated 2026 price ranges."
      ],
      [
        "All prices reflect 2026 US national averages and may vary by location.",
        "All prices are estimated 2026 ranges; about 99% of Golden Corral restaurants are franchise-owned and set their own prices, so check with your local restaurant."
      ]
    ],
    "sources": [
      {
        "claim": "348 restaurants at end of 2025; ~99% franchised; at least six 2026 closures; $2.50 kids weekend breakfast through year-end",
        "url": "https://www.restaurantdive.com/news/golden-corral-uptick-closure-rate-2026/833138/"
      },
      {
        "claim": "America $2.50 Value Deals incl. kids buffet",
        "url": "https://www.fsrmagazine.com/industry-news/golden-corral-launches-america-2-50-value-deals-to-celebrate-nations-250th-anniversary/"
      },
      {
        "claim": "Adult dinner ~$16–$20, lunch ~$12–$15 (estimates, vary by location)",
        "url": "https://www.thepricer.org/golden-corral-cost-per-person/"
      }
    ]
  },
  "how-to-ask-for-a-raise": {
    "heading": "Quick answers: how to ask for a raise",
    "faqs": [
      {
        "question": "What is the best way to ask for a raise?",
        "answer": "Book a dedicated meeting, present quantified wins and market salary data, and name one specific number rather than a range. Then stop talking and let your manager respond."
      },
      {
        "question": "How much of a raise should I ask for?",
        "answer": "Ask for 10–20% above your current salary or the market median for your role, whichever is higher; 8–12% is reasonable for a first request. Base the number on salary data, not personal need."
      },
      {
        "question": "What is the average raise in 2026?",
        "answer": "US salary increase budgets averaged about 3.4%–3.6% in 2026, according to WTW, Payscale and WorldatWork. Strong performers and people paid below market can justify more."
      },
      {
        "question": "When is the best time to ask for a raise?",
        "answer": "The best time to ask for a raise is just before your annual review or budget cycle, or right after a clear, measurable win. Avoid layoff periods and budget freezes."
      },
      {
        "question": "Should I ask for a raise in person or by email?",
        "answer": "Ask in person or on a video call so you can have a real conversation, then follow up with a short email summarizing what was agreed."
      },
      {
        "question": "What should I do if my boss says no to a raise?",
        "answer": "Ask what it would take to get the raise, agree on a timeline to revisit it, and document the conversation. If nothing changes, use your market data to benchmark outside offers."
      }
    ],
    "corrections": [
      [
        "found that employees who negotiate their salary earn an average of $5,000 more per year than those who accept the first offer,",
        "found that graduates who negotiated their starting salary raised it by 7.4% on average (about $4,000) versus those who accepted the first offer,"
      ],
      [
        "Industry estimates put the cost of replacing a mid-level employee at 50–200% of their annual salary (Society for Human Resource Management research).",
        "Gallup estimates the cost of replacing an employee at one-half to two times their annual salary."
      ],
      [
        "8–15% is typical for a strong performer asking at an appropriate moment.",
        "Average U.S. salary increase budgets were about 3.5% in 2026, so 8–15% is an ambitious but defensible ask for a strong performer asking at an appropriate moment."
      ]
    ],
    "sources": [
      {
        "claim": "Babcock: CMU graduates who negotiated raised starting pay 7.4% (~$4,053) on average",
        "url": "https://cpi.stanford.edu/_media/pdf/journalism/4.29.07%20Her%20Pay%20Gap.html"
      },
      {
        "claim": "Gallup: replacing an employee costs one-half to two times annual salary",
        "url": "https://www.gallup.com/workplace/247391/fixable-problem-costs-businesses-trillion.aspx"
      },
      {
        "claim": "WTW: 2026 US salary increase budget 3.5%",
        "url": "https://www.wtwco.com/en-us/insights/2026/08/answers-about-salary-increase-budgets-in-2027-and-beyond"
      },
      {
        "claim": "Payscale: 2026 salary increase 3.4%",
        "url": "https://www.cfodive.com/news/fewer-companies-plan-peanut-butter-pay-increases-in-2027-payscale/827012/"
      },
      {
        "claim": "WorldatWork salary budget survey (~3.6%)",
        "url": "https://worldatwork.org/publications/workspan-daily/worldatwork-employers-2027-pay-budget-projections-point-to-stability"
      }
    ]
  }
};

/** Hand-written title/description for the same posts (only where the stored one was stale). */
export const BLOG_FIXES_2026_11_META: Record<string, { title: string; description: string }> = {
  "home-depot-credit-card": {
    "title": "Home Depot Credit Card: 6–24 Month Financing & Fees",
    "description": "No annual fee, 6 months no interest on $299+ and up to 24 months during promos, but it's deferred interest. See how to avoid the interest trap."
  },
  "marcus-goldman-sachs-hysa-rate-2026": {
    "title": "Goldman Sachs High Yield Savings (Marcus) Rate 2026",
    "description": "See the current Marcus by Goldman Sachs savings APY, fees and minimums, plus how it stacks up against Ally and SoFi. Check the rate before you open."
  }
};
