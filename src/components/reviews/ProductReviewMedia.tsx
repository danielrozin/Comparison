"use client";

import { useState } from "react";
import { DemoPlayer, ProductLook } from "@/components/comparison/UxReviewSection";
import type { UxProfile } from "@/lib/data/ux-reviews/types";
import { trackUxDemoPlay } from "@/lib/utils/analytics";

/** The product's picture, or our drawing with the maker's video one press away. */
export function ProductReviewMedia({ product }: { product: UxProfile }) {
  const [playing, setPlaying] = useState(false);
  if (playing && product.media.kind === "drawing-video") return <DemoPlayer media={product.media} />;
  return (
    <ProductLook
      product={product}
      sizes="(min-width: 768px) 672px, 100vw"
      onPlay={() => {
        setPlaying(true);
        trackUxDemoPlay(`review-${product.slug}`, product.slug);
      }}
    />
  );
}
