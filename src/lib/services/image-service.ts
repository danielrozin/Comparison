/**
 * Image Service — fetches entity images from free APIs
 * Sources: hand-picked (entity-pictures) → Wikipedia API → Clearbit (brands) →
 * null fallback (shows initials)
 */

import { getEntityPicture } from "@/lib/data/entity-pictures";
import { getRedis } from "@/lib/services/redis";
import { getSharedNamePicture } from "@/lib/data/shared-name-pictures";

const CACHE_TTL = 60 * 60 * 24 * 7; // 7 days in seconds
const CACHE_PREFIX = "image:v2:";
const NEG_CACHE_VALUE = "__none__";

/**
 * Entities that must not get an automatic picture, by entity slug. The lookup
 * takes the lead image of the Wikipedia article with the entity's name, and for
 * these that image is about something else:
 * - trump-account: a news photo of the president at the launch event, on a
 *   neutral savings-account page.
 * - peacock: bird feathers, not the streaming service.
 * - elevenlabs: a skyline of Manhattan, where the company has an office. Older pages
 *   use the slug elevenlabs-cloning.
 * They show the letter tile, unless a page sets its own picture.
 */
const NO_AUTO_IMAGE_SLUGS: ReadonlySet<string> = new Set(["trump-account", "peacock", "elevenlabs", "elevenlabs-cloning"]);

/** Hosts the automatic lookup returns; a stored URL there wasn't chosen by hand. */
const AUTO_IMAGE_HOST = /^https?:\/\/([a-z0-9-]+\.)*(wikimedia\.org|wikipedia\.org|clearbit\.com)\//i;

/**
 * True when `imageUrl` came from the automatic lookup and must not be used: the
 * entity opts out, or its name belongs to something else on Wikipedia.
 */
export function isBlockedAutoImage(slug: string, imageUrl: string | null, name = slug): boolean {
  if (!imageUrl || !AUTO_IMAGE_HOST.test(imageUrl)) return false;
  return NO_AUTO_IMAGE_SLUGS.has(slug) || getSharedNamePicture(name) !== undefined;
}

/**
 * Fetch logo from Clearbit Logo API (best for brands/companies).
 * Returns URL or null.
 */
async function fetchFromClearbit(entityName: string): Promise<string | null> {
  // Try common TLD patterns: name.com, nameshort.com
  const cleanName = entityName
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "")
    .slice(0, 20);

  if (!cleanName) return null;

  const url = `https://logo.clearbit.com/${cleanName}.com`;
  try {
    const res = await fetch(url, {
      method: "HEAD",
      signal: AbortSignal.timeout(3000),
    });
    if (res.ok) return url;
  } catch {
    // non-critical
  }
  return null;
}

/** The article's lead picture, or null when it has none. `failed` means we never got an answer. */
type WikipediaPicture = { url: string | null; failed: boolean };

/**
 * Fetch an image URL for an entity from Wikipedia. A lookup that fails (rate
 * limit, server error, timeout) is logged and reported apart from an article
 * without a picture, because only the second is worth remembering.
 */
async function fetchFromWikipedia(entityName: string): Promise<WikipediaPicture> {
  try {
    const url = `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(entityName)}`;
    const res = await fetch(url, {
      headers: { "User-Agent": "ComparisonApp/1.0 (contact@example.com)" },
      signal: AbortSignal.timeout(5000),
    });

    if (res.status === 404) return { url: null, failed: false };
    if (!res.ok) {
      console.warn(`[image-service] Wikipedia answered ${res.status} for "${entityName}"`);
      return { url: null, failed: true };
    }

    const data = await res.json();
    return { url: data?.thumbnail?.source || null, failed: false };
  } catch (e) {
    console.warn(`[image-service] Wikipedia lookup failed for "${entityName}":`, e instanceof Error ? e.name : e);
    return { url: null, failed: true };
  }
}

/**
 * Generate a deterministic placeholder URL using UI Avatars.
 */
export function generatePlaceholderUrl(entityName: string, entityType: string): string {
  // Pick color based on entity type for visual variety
  const typeColors: Record<string, string> = {
    person: "6366f1",
    country: "059669",
    product: "d97706",
    team: "dc2626",
    company: "7c3aed",
    brand: "db2777",
    technology: "0891b2",
    event: "ea580c",
    software: "4f46e5",
    place: "16a34a",
  };
  const bg = typeColors[entityType?.toLowerCase()] || "6366f1";

  return `https://ui-avatars.com/api/?name=${encodeURIComponent(entityName)}&size=400&background=${bg}&color=fff&bold=true`;
}

/**
 * Fetch image for a single entity.
 * Tries the hand-picked pictures → Wikipedia → Clearbit (for brands/companies) →
 * null (shows initials). Caches hits and real misses in Redis, never a lookup
 * that failed.
 */
export async function fetchEntityImage(
  entityName: string,
  entityType: string,
  slug?: string
): Promise<string | null> {
  // Before the cache: a picture cached earlier must not come back.
  if (slug && NO_AUTO_IMAGE_SLUGS.has(slug)) return null;

  const picked = slug ? getEntityPicture(slug) : null;
  if (picked) return picked;

  const cacheKey = `${CACHE_PREFIX}${slug || entityName.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  // The name belongs to something else on Wikipedia: never cached, never looked up.
  const sharedNamePicture = getSharedNamePicture(entityName);
  if (sharedNamePicture !== undefined) return sharedNamePicture;

  // Check cache first (includes negative results)
  const redis = getRedis();
  if (redis) {
    try {
      const cached = await redis.get<string>(cacheKey);
      if (cached === NEG_CACHE_VALUE) return null;
      if (cached) return cached;
    } catch {
      // Redis errors are non-critical
    }
  }

  // Try Wikipedia first (works for people, countries, most products)
  const wikipedia = await fetchFromWikipedia(entityName);
  let resolvedImage = wikipedia.url;

  // For brands/companies/software, also try Clearbit if Wikipedia failed
  if (!resolvedImage) {
    const type = entityType?.toLowerCase() || "";
    if (["brand", "company", "software", "product", "technology"].includes(type)) {
      resolvedImage = await fetchFromClearbit(entityName);
    }
  }

  // Cache the result (including null as negative cache, unless the lookup failed)
  if (redis && (resolvedImage || !wikipedia.failed)) {
    try {
      await redis.set(cacheKey, resolvedImage || NEG_CACHE_VALUE, { ex: CACHE_TTL });
    } catch {
      // Redis errors are non-critical
    }
  }

  return resolvedImage;
}

/**
 * Fetch images for multiple entities in parallel.
 * Returns a Map of slug -> imageUrl.
 */
export async function fetchEntityImages(
  entities: { name: string; type: string; slug: string }[]
): Promise<Map<string, string>> {
  const results = new Map<string, string>();

  const promises = entities.map(async (entity) => {
    try {
      const imageUrl = await fetchEntityImage(entity.name, entity.type, entity.slug);
      if (imageUrl) {
        results.set(entity.slug, imageUrl);
      }
    } catch {
      // Non-critical — skip this entity
    }
  });

  await Promise.all(promises);
  return results;
}

/**
 * Enrich a comparison's entities array with imageUrl values.
 * Only fetches for entities that don't already have a valid image.
 * Falls back to null (shows initials) if nothing is found.
 */
export async function enrichEntitiesWithImages<
  T extends {
    name: string;
    slug: string;
    entityType: string;
    imageUrl: string | null;
  },
>(input: T[]): Promise<T[]> {
  const entities = input.map((e) =>
    isBlockedAutoImage(e.slug, e.imageUrl, e.name) ? { ...e, imageUrl: null } : e
  );
  const needImages = entities.filter(
    (e) => !e.imageUrl || e.imageUrl.includes("ui-avatars.com")
  );

  if (needImages.length === 0) return entities;

  const imageMap = await fetchEntityImages(
    needImages.map((e) => ({ name: e.name, type: e.entityType, slug: e.slug }))
  );

  return entities.map((entity) => {
    if (entity.imageUrl && !entity.imageUrl.includes("ui-avatars.com")) {
      return entity;
    }
    const fetched = imageMap.get(entity.slug);
    return fetched ? { ...entity, imageUrl: fetched } : { ...entity, imageUrl: null };
  });
}
