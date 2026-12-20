/**
 * Up to two letters for an avatar when an entity has no image.
 *
 * Only words that start with a letter or digit count, so "Mac (macOS)" gives
 * "M" rather than "M(" and "AT&T / Verizon" gives "AV" rather than "A/".
 */
export function entityInitials(name: string): string {
  const words = name
    .replace(/\([^)]*\)|\[[^\]]*\]/g, " ")
    .split(/\s+/)
    .map((w) => w.replace(/^[^\p{L}\p{N}]+/u, ""))
    .filter((w) => w.length > 0);
  const initials = words
    .slice(0, 2)
    .map((w) => Array.from(w)[0])
    .join("")
    .toUpperCase();
  if (initials) return initials;
  const first = Array.from(name.trim())[0];
  return first ? first.toUpperCase() : "?";
}
