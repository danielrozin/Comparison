import { useRef } from "react";
import { render } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const trackAffiliateCtaViewed = vi.fn();
vi.mock("@/lib/utils/analytics", () => ({
  trackAffiliateCtaViewed: (...args: unknown[]) => trackAffiliateCtaViewed(...args),
}));

import { useCtaViewedOnce } from "../useCtaViewedOnce";

function visibleObserver() {
  return class {
    private cb: IntersectionObserverCallback;
    constructor(cb: IntersectionObserverCallback) {
      this.cb = cb;
    }
    observe(target: Element) {
      this.cb([{ isIntersecting: true, intersectionRatio: 1, target } as IntersectionObserverEntry], this as never);
    }
    disconnect() {}
    unobserve() {}
    takeRecords() {
      return [];
    }
  } as unknown as typeof IntersectionObserver;
}

function Box({ enabled }: { enabled: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  useCtaViewedOnce(ref, "verdict_pick", "ps5-vs-xbox-series-x", { position: "verdict", partner: undefined }, enabled);
  return <div ref={ref}>shop</div>;
}

describe("useCtaViewedOnce", () => {
  let previous: typeof IntersectionObserver | undefined;
  beforeEach(() => {
    trackAffiliateCtaViewed.mockReset();
    trackAffiliateCtaViewed.mockReturnValue(true);
    previous = window.IntersectionObserver;
    window.IntersectionObserver = visibleObserver();
  });
  afterEach(() => {
    window.IntersectionObserver = previous as typeof IntersectionObserver;
  });

  it("sends one view with the placement, page and set properties", () => {
    render(<Box enabled />);
    expect(trackAffiliateCtaViewed).toHaveBeenCalledTimes(1);
    expect(trackAffiliateCtaViewed).toHaveBeenCalledWith("verdict_pick", "ps5-vs-xbox-series-x", {
      position: "verdict",
    });
  });

  it("sends nothing while the button is not shown", () => {
    render(<Box enabled={false} />);
    expect(trackAffiliateCtaViewed).not.toHaveBeenCalled();
  });
});
