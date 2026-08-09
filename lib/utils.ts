// ─── Utility helpers ──────────────────────────────────────────────────────────

/**
 * Merge class names — lightweight replacement for clsx/cn.
 * Filters out falsy values and joins with a space.
 */
export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(" ");
}

/**
 * Parse a formatted number string like "2,245,341" → 2245341
 */
export function parseNum(str: string): number {
  return parseInt(str.replace(/,/g, ""), 10);
}

/**
 * Format a raw integer to a comma-separated string like 2245341 → "2,245,341"
 */
export function formatNum(n: number): string {
  return n.toLocaleString("en-US");
}
