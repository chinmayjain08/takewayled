const SUFFIX = ' | TakewayLED';
const MAX_TITLE = 60;

/**
 * Longest version of a title that fits in Google's results (about 60 characters).
 * Drops the brand suffix first, then details in brackets.
 */
export function fitTitle(title: string): { absolute: string } {
  const full = title.trim();
  const short = full.replace(/\s*\([^)]*\)/g, '').trim() || full;
  const options = [full + SUFFIX, full, short + SUFFIX, short];
  return { absolute: options.find((o) => o.length <= MAX_TITLE) || short };
}

/** "Takeway" already appears in the site name, so it is not repeated in product titles. */
export function productTitle(name: string): { absolute: string } {
  return fitTitle(name.replace(/^takeway\s+/i, ''));
}
