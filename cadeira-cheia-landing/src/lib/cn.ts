/** Joins truthy class names. No merging: callers avoid conflicting utilities. */
export function cn(...c: (string | false | null | undefined)[]): string {
  return c.filter(Boolean).join(" ");
}
