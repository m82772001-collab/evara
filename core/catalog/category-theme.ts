/**
 * Defines the visual identity contract every category theme must satisfy.
 * Every category looks different, but every category must still resolve
 * to a valid CategoryTheme so the storefront never breaks.
 */

export type GridLayout = "editorial-split" | "uniform-grid" | "pair-grid" | "cinematic-single" | "dense-grid";
export type AnimationStyle = "rotate-3d" | "fade-scale" | "editorial-slow" | "collectible-slow" | "cinematic-drift";

export interface CategoryPalette {
  background: string;
  surface: string;
  primaryText: string;
  secondaryText: string;
  accent: string;
}

export interface CategoryTypography {
  headingFont: string;
  bodyFont: string;
  headingTracking: string;
}

export interface CategoryHero {
  eyebrow?: string;
  headline: string;
  subheadline: string;
}

export interface CategoryAiPersonality {
  tone: string;
  sampleMessage: string;
}

export interface CategoryTheme {
  slug: string;
  name: string;
  palette: CategoryPalette;
  typography: CategoryTypography;
  hero: CategoryHero;
  gridLayout: GridLayout;
  animationStyle: AnimationStyle;
  cardStyle: "minimal" | "editorial" | "collectible" | "cinematic" | "spec-forward";
  aiPersonality: CategoryAiPersonality;
}

/** Transition duration between category environments, per the spec (600–1000ms). */
export const CATEGORY_TRANSITION_MS = 800;
