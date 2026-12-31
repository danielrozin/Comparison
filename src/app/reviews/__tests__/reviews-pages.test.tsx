import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

vi.mock("@/lib/db/prisma", () => ({ getPrisma: () => null, prisma: null, default: null }));

import ReviewsPage from "../page";
import ProductReviewRoute, { dynamicParams, generateMetadata, generateStaticParams } from "../[slug]/page";
import { getProductReview, PRODUCT_REVIEWS } from "@/lib/data/product-reviews";

const params = (slug: string) => ({ params: Promise.resolve({ slug }) });
const jsonLd = (root: HTMLElement) =>
  [...root.querySelectorAll('script[type="application/ld+json"]')].map((s) => JSON.parse(s.innerHTML));

describe("/reviews", () => {
  it("links every review, and the other products to their comparison", () => {
    const { container } = render(<ReviewsPage />);
    const hrefs = [...container.querySelectorAll("a")].map((a) => a.getAttribute("href"));
    for (const r of PRODUCT_REVIEWS) expect(hrefs).toContain(`/reviews/${r.slug}`);
    expect(hrefs.some((h) => h?.startsWith("/compare/") && h.endsWith("#user-experience"))).toBe(true);
  });

  it("claims no ratings from other sites", () => {
    const { container } = render(<ReviewsPage />);
    expect(container.innerHTML).not.toMatch(/SmartScore|SmartReview|G2|Trustpilot|aggregateRating|ratingValue/i);
  });
});

describe("/reviews/[slug]", () => {
  it("builds a page for each review and answers 404 for anything else", async () => {
    expect(dynamicParams).toBe(false);
    expect(generateStaticParams()).toEqual(PRODUCT_REVIEWS.map((r) => ({ slug: r.slug })));
    await expect(ProductReviewRoute(params("iphone-16"))).rejects.toMatchObject({ digest: expect.stringContaining("404") });
  });

  it.each(PRODUCT_REVIEWS.map((r) => r.slug))("%s: numbered sources, links and structured data match", async (slug) => {
    const { container } = render(await ProductReviewRoute(params(slug)));
    const listed = [...container.querySelectorAll("ol.list-decimal a")].map((a) => a.getAttribute("href"));
    expect(new Set(listed).size).toBe(listed.length);
    const cites = [...container.querySelectorAll("a")].filter((a) => /^\[\d+\]/.test(a.textContent ?? ""));
    expect(cites.length).toBeGreaterThan(5);
    for (const a of cites) expect(listed[Number(a.textContent!.match(/\d+/)![0]) - 1]).toBe(a.getAttribute("href"));
    for (const c of getProductReview(slug)!.comparisons) {
      expect(container.querySelectorAll(`a[href="/compare/${c.slug}"]`).length).toBe(2);
    }
    const article = jsonLd(container).find((s) => s["@type"] === "Article");
    expect(article.citation).toEqual(listed);
    expect(JSON.stringify(jsonLd(container))).not.toMatch(/ratingValue|reviewRating|aggregateRating|SoftwareApplication|"Product"/);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(/review$/);
    const untested = /We haven't tested .+ ourselves/;
    if (getProductReview(slug)!.review.handsOn) expect(container.textContent).not.toMatch(untested);
    else expect(container.textContent).toMatch(untested);
  });

  it("shows the labeled partner link where there is an approved program, and none elsewhere", async () => {
    const wix = render(await ProductReviewRoute(params("wix")));
    const box = wix.getByRole("complementary", { name: "Sponsored partner links" });
    const link = within(box).getByRole("link", { name: /See Wix plans/ });
    expect(link.getAttribute("href")).toContain("subId1=review-wix");
    expect(link.getAttribute("rel")).toContain("sponsored");
    wix.unmount();
    render(await ProductReviewRoute(params("clickup")));
    expect(screen.queryByRole("complementary", { name: "Sponsored partner links" })).toBeNull();
  });

  it("has a title and description of its own", async () => {
    const meta = await Promise.all(PRODUCT_REVIEWS.map((r) => generateMetadata(params(r.slug))));
    expect(new Set(meta.map((m) => m.title)).size).toBe(meta.length);
    expect(new Set(meta.map((m) => m.description)).size).toBe(meta.length);
    expect(meta[0].alternates?.canonical).toMatch(/\/reviews\/monday-com$/);
  });
});
