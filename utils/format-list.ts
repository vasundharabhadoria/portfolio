/**
 * Joins a list into a natural-language sentence: "a", "a and b", or
 * "a, b, and c". Used to build a static, screen-reader-friendly sentence
 * out of content that's presented visually as an animated rotation.
 */
export function formatList(items: string[]): string {
  if (items.length === 0) return "";
  if (items.length === 1) return items[0]!;
  if (items.length === 2) return `${items[0]} and ${items[1]}`;
  return `${items.slice(0, -1).join(", ")}, and ${items[items.length - 1]}`;
}
