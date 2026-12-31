import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const LOOKED_UP = "https://upload.wikimedia.org/looked-up.jpg";
vi.mock("@/lib/services/redis", () => ({ getRedis: () => null }));

const { enrichEntitiesWithImages } = await import("@/lib/services/image-service");

const entity = (slug: string, name: string, imageUrl: string | null = null) => ({
  slug,
  name,
  entityType: "software",
  imageUrl,
});

describe("names Wikipedia uses for something else", () => {
  const realFetch = globalThis.fetch;
  const fetchMock = vi.fn(async () => Response.json({ thumbnail: { source: LOOKED_UP } }));
  beforeEach(() => {
    fetchMock.mockClear();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  it("shows letters, not a boat paddle, for Paddle", async () => {
    const [paddle] = await enrichEntitiesWithImages([entity("paddle", "Paddle")]);
    expect(paddle.imageUrl).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it.each(["Aura", "Basecamp", "Coda", "Confluence", "Framer", "Norton", "Quip", "Shortcut", "Sketch", "Sweep"])(
    "shows letters, not the word's other meaning, for %s",
    async (name) => {
      const river = "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b0/Devprayag.jpg/330px-Devprayag.jpg";
      const [tool] = await enrichEntitiesWithImages([entity(name.toLowerCase(), name, river)]);
      expect(tool.imageUrl).toBeNull();
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it.each(["steam", "steam-features", "steam-infrastructure"])(
    "replaces the stored geyser on %s",
    async (slug) => {
      const geyser = "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Steam_phase_eruption_of_Castle_Geyser.jpg";
      const [steam] = await enrichEntitiesWithImages([entity(slug, "Steam", geyser)]);
      expect(steam.imageUrl).toContain("Steam_%28service%29.png");
      expect(fetchMock).not.toHaveBeenCalled();
    },
  );

  it("replaces the stored yoga poses on Asana", async () => {
    const yoga = "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9b/Asanas_Composite.jpg/330px-Asanas_Composite.jpg";
    const [asana] = await enrichEntitiesWithImages([entity("asana", "Asana", yoga)]);
    expect(asana.imageUrl).toBeNull();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("keeps a picture the page sets on another host", async () => {
    const own = "https://cdn.aversusb.net/paddle.png";
    const [paddle] = await enrichEntitiesWithImages([entity("paddle", "Paddle", own)]);
    expect(paddle.imageUrl).toBe(own);
  });

  it.each([
    ["RTX 5070", null],
    ["RTX 5070 Ti", null],
    ["NVIDIA GeForce RTX 4080", null],
    ["RTX 5090", LOOKED_UP],
    ["RX 9070 XT", LOOKED_UP],
    ["Steam Deck", LOOKED_UP],
    ["Microsoft Surface", LOOKED_UP],
  ])("%s", async (name, expected) => {
    const [card] = await enrichEntitiesWithImages([entity("x", name)]);
    expect(card.imageUrl).toBe(expected);
  });
});
