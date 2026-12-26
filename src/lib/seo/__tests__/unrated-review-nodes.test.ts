import { describe, it, expect } from "vitest";

import { stripUnratedReviewNodes } from "../compare-jsonld";

describe("stripUnratedReviewNodes", () => {
  it("removes unrated reviews from a stored graph and keeps the rest", () => {
    const graph = {
      "@graph": [
        {
          "@type": "Article",
          headline: "X vs Y",
          review: [
            { "@type": "Review", reviewBody: "Unrated" },
            { "@type": "Review", reviewBody: "Rated", reviewRating: { "@type": "Rating", ratingValue: "4" } },
          ],
        },
        { "@type": "Review", reviewBody: "Unrated top level" },
      ],
    };
    expect(stripUnratedReviewNodes(graph)).toEqual({
      "@graph": [
        {
          "@type": "Article",
          headline: "X vs Y",
          review: [{ "@type": "Review", reviewBody: "Rated", reviewRating: { "@type": "Rating", ratingValue: "4" } }],
        },
      ],
    });
  });

  it("drops the review key when every review was unrated, and keeps lists that were already empty", () => {
    expect(stripUnratedReviewNodes({ "@type": "Article", review: [{ "@type": "Review" }], url: [] })).toEqual({
      "@type": "Article",
      url: [],
    });
  });
});
