import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

const redisGet = vi.fn(async (): Promise<string | null> => null);
const redisSet = vi.fn(async () => "OK");
vi.mock("@/lib/services/redis", () => ({ getRedis: () => ({ get: redisGet, set: redisSet }) }));

const { enrichEntitiesWithImages, fetchEntityImage } = await import("@/lib/services/image-service");
const { getEntityPicture } = await import("@/lib/data/entity-pictures");
const { getEditorialComparison } = await import("@/lib/data/editorial-compares");

const LETTER_TILE_ON_PURPOSE = new Set(["peacock", "youtube-tv"]);
const STREAMING_PAGES = [
  "amazon-vs-hulu",
  "apple-tv-plus-vs-disney-plus",
  "disney-plus-vs-hulu",
  "disney-plus-vs-peacock",
  "disney-vs-hbo-max",
  "entertainment-style-netflix-shines-with-a-wide-variety-vs-youtube-tv-comparison-2026",
  "hbo-max-vs-netflix",
  "hbo-max-vs-peacock",
  "hulu-vs-paramount-plus",
  "hulu-vs-peacock",
  "netflix-vs-apple-tv-plus",
  "netflix-vs-peacock-comparison-2026",
];

const realFetch = globalThis.fetch;
const fetchMock = vi.fn();

beforeEach(() => {
  fetchMock.mockReset();
  redisGet.mockClear();
  redisSet.mockClear();
  vi.spyOn(console, "warn").mockImplementation(() => {});
  globalThis.fetch = fetchMock as unknown as typeof fetch;
});
afterEach(() => {
  globalThis.fetch = realFetch;
  vi.restoreAllMocks();
});

describe("hand-picked pictures", () => {
  it.each(STREAMING_PAGES)("%s shows its pictures even when every lookup fails", async (slug) => {
    fetchMock.mockRejectedValue(new Error("offline"));
    const page = getEditorialComparison(slug);
    expect(page).not.toBeNull();
    const entities = await enrichEntitiesWithImages(page!.entities);
    for (const e of entities) {
      if (LETTER_TILE_ON_PURPOSE.has(e.slug)) expect(e.imageUrl).toBeNull();
      else expect(e.imageUrl, e.slug).toBe(getEntityPicture(e.slug));
    }
  });

  it("uses no lookup and no cache for them", async () => {
    expect(await fetchEntityImage("HBO Max", "product", "hbo-max")).toContain("HBO_Max");
    expect(fetchMock).not.toHaveBeenCalled();
    expect(redisGet).not.toHaveBeenCalled();
  });

  it("keeps a picture the page sets itself", async () => {
    const own = "https://www.aversusb.net/images/own.png";
    const [e] = await enrichEntitiesWithImages([
      { slug: "netflix", name: "Netflix", entityType: "product", imageUrl: own },
    ]);
    expect(e.imageUrl).toBe(own);
  });

  it("covers the consoles and tablets whose old pages had a picture", () => {
    for (const slug of ["ps5", "ipad", "ipad-air", "ipad-pro", "xbox-series-x", "xbox-series-s"]) {
      expect(getEntityPicture(slug), slug).toMatch(/^https:\/\/(thumb|upload)\.wikimedia\.org\//);
    }
  });
});

describe("Wikipedia lookups", () => {
  const answer = (status: number, body: unknown = {}) => new Response(JSON.stringify(body), { status });

  it.each([429, 403, 500])("does not remember a %s as 'no picture'", async (status) => {
    fetchMock.mockResolvedValue(answer(status));
    expect(await fetchEntityImage("Lisbon", "place", "lisbon")).toBeNull();
    expect(redisSet).not.toHaveBeenCalled();
    expect(console.warn).toHaveBeenCalledTimes(1);
  });

  it("does not remember a timeout as 'no picture'", async () => {
    fetchMock.mockRejectedValue(new DOMException("timed out", "TimeoutError"));
    expect(await fetchEntityImage("Lisbon", "place", "lisbon")).toBeNull();
    expect(redisSet).not.toHaveBeenCalled();
  });

  it.each([
    ["an article without a picture", 200],
    ["no article", 404],
  ])("remembers %s", async (_label, status) => {
    fetchMock.mockResolvedValue(answer(status));
    expect(await fetchEntityImage("Lisbon", "place", "lisbon")).toBeNull();
    expect(redisSet).toHaveBeenCalledWith("image:v2:lisbon", "__none__", expect.anything());
    expect(console.warn).not.toHaveBeenCalled();
  });

  it("remembers a picture it found", async () => {
    const source = "https://upload.wikimedia.org/lisbon.jpg";
    fetchMock.mockResolvedValue(answer(200, { thumbnail: { source } }));
    expect(await fetchEntityImage("Lisbon", "place", "lisbon")).toBe(source);
    expect(redisSet).toHaveBeenCalledWith("image:v2:lisbon", source, expect.anything());
  });
});
