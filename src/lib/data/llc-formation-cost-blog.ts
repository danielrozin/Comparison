/**
 * How much does it cost to form an LLC? New repo post, 22 December 2026 (LLC formation, daily build 3).
 *
 * Sources read 22 December 2026:
 * - State fees, official pages: California sos.ca.gov (LLC-1 $70; LLC-12 Statement of Information $20
 *   within 90 days); Florida dos.fl.gov/sunbiz (Articles of Organization $100 + registered agent
 *   designation $25 = $125; annual report $138.75, $538.75 if filed after May 1); Texas
 *   direct.sos.state.tx.us (Form 205 certificate of formation $300; 2.7% card convenience fee).
 * - Services: zenbusiness.com/llc-pricing-plans; legalzoom.com start-an-llc and registered agent
 *   services ($249/yr); northwestregisteredagent.com/formation and its $39 page ("+ state filing fee");
 *   bizee.com/llc/pricing. Details in the matching compare packs.
 * - irs.gov: EIN free.
 * Totals are our arithmetic. No affiliate links.
 */

import type { BlogArticle } from "@/lib/services/blog-generator";

export const LLC_FORMATION_COST_BLOG_SLUG = "how-much-does-it-cost-to-form-an-llc";

const PUBLISHED_AT = "2026-12-22T00:00:00Z";

const CA_FEES = "https://www.sos.ca.gov/business-programs/business-entities/forms/limited-liability-companies-california-domestic";
const FL_FEES = "https://dos.fl.gov/sunbiz/forms/fees/llc-fees/";
const TX_FEES = "https://direct.sos.state.tx.us/help/help-corp-filing-205.html";
const IRS_EIN = "https://www.irs.gov/businesses/small-businesses-self-employed/get-an-employer-identification-number";

export const LLC_FORMATION_COST_FAQS = [
  {
    question: "How much does it cost to form an LLC?",
    answer:
      "At minimum, your state's filing fee: for example $70 in California (plus a $20 Statement of Information within 90 days), $125 in Florida and $300 in Texas. A formation service adds $0 to $299 for the filing and $99 to $249 a year for a registered agent, unless you act as your own agent. Prices as of December 2026.",
  },
  {
    question: "What is the cheapest way to form an LLC?",
    answer:
      "File directly with your state, act as your own registered agent and get your EIN free from the IRS. You then pay only the state's fee. If you want a registered agent, Bizee Basic ($0 with a free first-year agent) and Northwest Basic ($39 with a free first-year agent) cost the least in year one.",
  },
  {
    question: "Do LLC services include the state fee?",
    answer:
      "No. ZenBusiness, LegalZoom, Northwest Registered Agent and Bizee all charge your state's filing fee on top of their package price. The state fee is the same whichever service you use.",
  },
  {
    question: "Which LLC service has the cheapest registered agent?",
    answer:
      "Northwest Registered Agent, at $125 a year after a free first year. Bizee charges $149 a year after a free first year, ZenBusiness $99 for year one then $199, and LegalZoom $249 a year, as of December 2026.",
  },
  {
    question: "Do I have to pay for an EIN?",
    answer:
      "No. The IRS issues EINs free online and warns that you never have to pay a fee for one. The IRS also suggests forming your LLC with your state first.",
  },
];

const CONTENT = `**Updated December 22, 2026.** Forming an LLC costs your **state's filing fee** plus whatever you add on top. The state fee runs from **$70 in California** to **$300 in Texas**. If you use a formation service, the filing itself can cost **$0**, but most people also need a **registered agent**, which costs **$125 to $249 a year** after the first year depending on the service. The cheapest route is to file with your state yourself, act as your own registered agent and get your EIN free from the IRS.

## Step 1: Your state's fee

Every LLC pays its state, whether you file yourself or through a service. Three large states, from their official fee pages:

| State | To form the LLC | Due soon after | Ongoing |
| --- | --- | --- | --- |
| California | $70 Articles of Organization | $20 Statement of Information, within 90 days | Not covered here |
| Florida | $125 ($100 filing + $25 registered agent designation) | None | $138.75 annual report ($538.75 if filed after May 1) |
| Texas | $300 certificate of formation | None | Not covered here |

*Table: fees from each state's official page, read December 22, 2026. Texas adds a 2.7% convenience fee for card payments.*

Sources: [California Secretary of State](${CA_FEES}), [Florida Division of Corporations](${FL_FEES}), [Texas Secretary of State](${TX_FEES}).

## Step 2: What a formation service adds

All four services below charge your state fee on top.

| Service | Basic filing | With EIN and operating agreement | Registered agent |
| --- | --- | --- | --- |
| ZenBusiness | Starter $0 | Pro $199 a year | $99 year one, then $199 a year |
| LegalZoom | Basic $0 | Managed Service $249, then $49 a month after 30 days unless cancelled | $249 a year |
| Northwest Registered Agent | Basic $39 (agent included year one) | Deluxe $139 | Free year one, then $125 a year |
| Bizee | Basic $0 (agent included year one) | Standard $199 | Free year one, then $149 a year |

*Table: list prices before state fees, read on each company's pricing page December 22, 2026.*

## What the first three years cost with a registered agent

| Service, basic filing + agent | Year one | Years two and three | Three-year total |
| --- | --- | --- | --- |
| Bizee Basic | $0 | $149 a year | $298 |
| Northwest Basic | $39 | $125 a year | $289 |
| ZenBusiness Starter + agent | $99 | $199 a year | $497 |
| LegalZoom Basic + agent | $249 | $249 a year | $747 |

*Table: our arithmetic, before state fees and any optional extras.*

Bizee is cheapest in year one, Northwest is cheapest over three years, and LegalZoom costs the most because its registered agent is $249 every year. For the detail, see [Bizee vs ZenBusiness](/compare/bizee-vs-zenbusiness), [Northwest vs ZenBusiness](/compare/northwest-registered-agent-vs-zenbusiness) and [LegalZoom vs ZenBusiness](/compare/legalzoom-vs-zenbusiness).

## Costs you can skip

- **EIN:** the IRS issues one free online and says you never have to pay for it ([IRS](${IRS_EIN})). Services charge $70 (Bizee) or $99 (ZenBusiness) to do it for you on their basic packages.
- **Registered agent:** many owners act as their own, so check your state's rules first. A service is worth paying for if you want your home address kept off public records or are often away.
- **Rush filing:** ZenBusiness charges $79 and Bizee from $50, depending on state.
- **Monthly add-ons:** LegalZoom's Managed and Expert packages continue at $49 or $99 a month after 30 days, and Bizee's virtual address at $29 a month after the first month, unless you cancel.

## Which route fits you

1. **Lowest total cost:** file with your state, be your own registered agent, get your EIN from the IRS. You pay only the state fee.
2. **You want a registered agent and the lowest bill over time:** Northwest Basic, $39 plus state fee, then $125 a year.
3. **You want a registered agent and nothing up front:** Bizee Basic, $0 plus state fee, then $149 a year.
4. **You want an attorney to review the formation:** LegalZoom Expert Service, $299 plus state fee.

Prices and state fees change, so check your state's fee page and the service's checkout before you pay.`;

export const LLC_FORMATION_COST_ARTICLE: BlogArticle = {
  id: "blog-llc-formation-cost",
  slug: LLC_FORMATION_COST_BLOG_SLUG,
  title: "How Much Does It Cost to Form an LLC? State Fees and Service Costs (December 2026)",
  excerpt:
    "Your state's fee ($70 in California to $300 in Texas), plus $0 to $299 for a formation service and $125 to $249 a year for a registered agent. The cheapest route is to file yourself.",
  content: CONTENT,
  category: "business",
  tags: ["LLC", "business formation", "ZenBusiness", "LegalZoom", "Northwest Registered Agent", "Bizee", "registered agent", "state filing fees"],
  metaTitle: "How Much Does It Cost to Form an LLC?",
  metaDescription:
    "LLC costs in December 2026: state fees from $70 to $300, formation services from $0, registered agents from $125 a year, and three-year totals.",
  relatedComparisonSlugs: ["legalzoom-vs-zenbusiness", "northwest-registered-agent-vs-zenbusiness", "bizee-vs-zenbusiness"],
  status: "published",
  publishedAt: PUBLISHED_AT,
  createdAt: PUBLISHED_AT,
  updatedAt: PUBLISHED_AT,
  viewCount: 0,
};
