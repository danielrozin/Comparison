import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const redisGet = vi.fn(async () => "https://upload.wikimedia.org/cached-photo.jpg");
vi.mock("@/lib/services/redis", () => ({ getRedis: () => ({ get: redisGet, set: vi.fn() }) }));

const { enrichEntitiesWithImages, fetchEntityImage, isBlockedAutoImage } = await import("@/lib/services/image-service");

const entity = (slug: string, name: string, imageUrl: string | null = null) => ({
  slug,
  name,
  entityType: "product",
  imageUrl,
});

describe("entities that opt out of the automatic picture", () => {
  const realFetch = globalThis.fetch;
  const fetchMock = vi.fn();
  beforeEach(() => {
    fetchMock.mockReset();
    redisGet.mockClear();
    globalThis.fetch = fetchMock as unknown as typeof fetch;
  });
  afterEach(() => {
    globalThis.fetch = realFetch;
  });

  it.each([
    ["trump-account", "Trump Account"],
    ["peacock", "Peacock"],
  ])("%s ignores the cached picture and looks nothing up", async (slug, name) => {
    expect(await fetchEntityImage(name, "product", slug)).toBeNull();
    expect(redisGet).not.toHaveBeenCalled();
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it("drops a stored automatic picture but keeps one set on purpose", async () => {
    const [auto, own, other] = await enrichEntitiesWithImages([
      entity("peacock", "Peacock", "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Peacock_Plumage.jpg"),
      entity("peacock", "Peacock", "https://www.aversusb.net/images/peacock-logo.png"),
      entity("hulu", "Hulu", "https://upload.wikimedia.org/hulu-logo.png"),
    ]);
    expect(auto.imageUrl).toBeNull();
    expect(own.imageUrl).toBe("https://www.aversusb.net/images/peacock-logo.png");
    expect(other.imageUrl).toBe("https://upload.wikimedia.org/hulu-logo.png");
  });

  it("only blocks automatic pictures, and only for the listed entities", () => {
    const wiki = "https://upload.wikimedia.org/x.jpg";
    expect(isBlockedAutoImage("trump-account", wiki)).toBe(true);
    expect(isBlockedAutoImage("trump-account", null)).toBe(false);
    expect(isBlockedAutoImage("peacock", "https://www.aversusb.net/images/peacock-logo.png")).toBe(false);
    expect(isBlockedAutoImage("hulu", wiki)).toBe(false);
  });

  it("other entities still get their picture", async () => {
    const [spotify] = await enrichEntitiesWithImages([entity("spotify", "Spotify")]);
    expect(spotify.imageUrl).toBe("https://upload.wikimedia.org/cached-photo.jpg");
  });
});
