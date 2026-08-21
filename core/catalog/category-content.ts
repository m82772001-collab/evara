import { getCategoryTheme } from "./category-config";

/**
 * Content-level helpers for category pages: page <title>/meta description
 * generation and the copy shown mid-transition when switching categories.
 */

export function getCategoryPageMeta(slug: string) {
  const theme = getCategoryTheme(slug);
  return {
    title: `${theme.name} | Evara Lux`,
    description: theme.hero.subheadline,
  };
}

/** Shown briefly (emblem + this line) during the 600–1000ms category transition. */
export function getCategoryTransitionLabel(slug: string): string {
  const theme = getCategoryTheme(slug);
  return theme.hero.eyebrow ?? theme.name.toUpperCase();
}
