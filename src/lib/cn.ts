/**
 * Conditionally join classNames together.
 * Filters out falsy values for clean conditional class application.
 */
export function cn(...classes: (string | boolean | undefined | null)[]): string {
  return classes.filter(Boolean).join(" ");
}
