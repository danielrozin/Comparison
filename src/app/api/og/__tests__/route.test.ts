// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { isValidElement, type ReactElement, type ReactNode } from "react";
import { NextRequest } from "next/server";

const drawn = vi.hoisted(() => ({ texts: [] as string[] }));

/** Every text in the element, with function components called. */
function textOf(node: ReactNode): string {
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(textOf).join(" ");
  if (!isValidElement(node)) return "";
  const element = node as ReactElement<{ children?: ReactNode }>;
  if (typeof element.type === "function") {
    return textOf((element.type as (props: unknown) => ReactNode)(element.props));
  }
  return textOf(element.props.children);
}

// Like next/og: text outside the built-in Latin font waits for a download.
// Here that download never answers, as on December 24, 2026.
vi.mock("next/og", () => ({
  ImageResponse: class extends Response {
    private readonly stalls: boolean;
    constructor(element: ReactNode, init?: ResponseInit) {
      super(new Uint8Array([1, 2, 3]), init);
      const text = textOf(element);
      drawn.texts.push(text);
      this.stalls = /[^\u0000-\u00ff]/.test(text);
    }
    arrayBuffer(): Promise<ArrayBuffer> {
      return this.stalls ? new Promise(() => {}) : super.arrayBuffer();
    }
  },
}));

import { GET } from "../route";

const get = (query: string) => GET(new NextRequest(`http://localhost/api/og?${query}`));

describe("GET /api/og", () => {
  beforeEach(() => {
    vi.useFakeTimers();
    drawn.texts.length = 0;
  });
  afterEach(() => {
    vi.useRealTimers();
  });

  it("draws a normal title once and keeps it for a day", async () => {
    const response = await get("a=PS5&b=Xbox&type=comparison");
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")).toBe("image/png");
    expect(response.headers.get("cache-control")).toContain("max-age=86400");
    expect(drawn.texts).toHaveLength(1);
    expect(drawn.texts[0]).toContain("PS5");
    expect((await response.arrayBuffer()).byteLength).toBe(3);
  });

  it("answers with a plain picture when a font download stalls", async () => {
    const pending = Promise.resolve(get(`title=${encodeURIComponent("Pokémon → ポケモン guide")}&type=blog`)).then(
      async (response) => ({ response, bytes: (await response.arrayBuffer()).byteLength }),
    );
    await vi.advanceTimersByTimeAsync(10_000);
    const { response, bytes } = await pending;
    expect(bytes).toBe(3);
    expect(response.headers.get("cache-control")).toContain("max-age=300");
    expect(drawn.texts).toHaveLength(2);
    expect(drawn.texts[1]).toContain("Pokémon guide");
  }, 3_000);

  it("keeps the letters of a name it cannot draw as written", async () => {
    // U+0099 is what a wrongly decoded apostrophe leaves behind.
    const query = `a=${encodeURIComponent("Škoda\u0099")}&b=${encodeURIComponent("Citroën")}&type=comparison`;
    const pending = Promise.resolve(get(query)).then((response) => response.arrayBuffer());
    await vi.advanceTimersByTimeAsync(10_000);
    await pending;
    expect(drawn.texts[1]).toContain("Skoda");
    expect(drawn.texts[1]).toContain("Citroën");
    expect(drawn.texts[1]).not.toMatch(/[\u007f-\u009f]/);
  }, 3_000);

  it("falls back to the site line when nothing is left to draw", async () => {
    const pending = Promise.resolve(get(`title=${encodeURIComponent("ポケモン")}&type=blog`)).then((response) =>
      response.arrayBuffer(),
    );
    await vi.advanceTimersByTimeAsync(10_000);
    await pending;
    expect(drawn.texts[1]).toContain("Compare Anything");
  }, 3_000);
});
