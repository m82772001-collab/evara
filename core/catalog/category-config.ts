import type { CategoryTheme } from "./category-theme";

/**
 * Single source of truth for how each category looks and feels.
 * Every entry must stay recognizably "Evara Lux" while giving each
 * category its own visual atmosphere, per the brand directive.
 *
 * Keys match evara_categories.slug in Supabase.
 */
export const CATEGORY_THEMES: Record<string, CategoryTheme> = {
  "new-arrivals": {
    slug: "new-arrivals",
    name: "New Arrivals",
    palette: {
      background: "#0B0B0D",
      surface: "#161618",
      primaryText: "#F5F4F0",
      secondaryText: "#A8A6A0",
      accent: "#C9A961",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.02em" },
    hero: {
      eyebrow: "NEW AT EVARA",
      headline: "Recently curated by Evara Intelligence",
      subheadline: "The newest additions to the collection, selected for their singularity.",
    },
    gridLayout: "dense-grid",
    animationStyle: "fade-scale",
    cardStyle: "minimal",
    aiPersonality: {
      tone: "current, curatorial",
      sampleMessage: "This just entered the collection — worth a look.",
    },
  },

  "luxury-technology": {
    slug: "luxury-technology",
    name: "Luxury Technology",
    palette: {
      background: "#0A0B0D",
      surface: "#14161A",
      primaryText: "#F2F3F5",
      secondaryText: "#9AA3AD",
      accent: "#4A9EFF",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.04em" },
    hero: {
      eyebrow: "LUXURY TECHNOLOGY",
      headline: "Intelligent technology, curated for the modern world.",
      subheadline: "Aerospace materials. Adaptive intelligence. Objects built for people who expect more.",
    },
    gridLayout: "uniform-grid",
    animationStyle: "rotate-3d",
    cardStyle: "spec-forward",
    aiPersonality: {
      tone: "precise, forward-looking",
      sampleMessage: "This model outperforms its predecessor across every spec that matters.",
    },
  },

  "smart-devices": {
    slug: "smart-devices",
    name: "Smart Devices",
    palette: {
      background: "#101113",
      surface: "#1B1D20",
      primaryText: "#F5F5F5",
      secondaryText: "#9FA6AD",
      accent: "#5FB8E8",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.03em" },
    hero: {
      eyebrow: "SMART DEVICES",
      headline: "Designed to disappear into daily life.",
      subheadline: "Clean hardware, quietly intelligent.",
    },
    gridLayout: "uniform-grid",
    animationStyle: "fade-scale",
    cardStyle: "spec-forward",
    aiPersonality: {
      tone: "helpful, technical",
      sampleMessage: "Here's how this fits into your existing setup.",
    },
  },

  fashion: {
    slug: "fashion",
    name: "Fashion",
    palette: {
      background: "#F7F4EE",
      surface: "#FFFFFF",
      primaryText: "#181614",
      secondaryText: "#5C574F",
      accent: "#B08A5A",
    },
    typography: { headingFont: "var(--font-editorial)", bodyFont: "var(--font-body)", headingTracking: "0.01em" },
    hero: {
      eyebrow: "FASHION",
      headline: "Editorial luxury, wearable every day.",
      subheadline: "Considered silhouettes. Quiet confidence.",
    },
    gridLayout: "editorial-split",
    animationStyle: "editorial-slow",
    cardStyle: "editorial",
    aiPersonality: {
      tone: "editorial, warm",
      sampleMessage: "This pairs beautifully with pieces you've viewed recently.",
    },
  },

  accessories: {
    slug: "accessories",
    name: "Accessories",
    palette: {
      background: "#FAFAF9",
      surface: "#FFFFFF",
      primaryText: "#161616",
      secondaryText: "#6B6B6B",
      accent: "#1A1A1A",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.02em" },
    hero: {
      eyebrow: "ACCESSORIES",
      headline: "The details that finish everything.",
      subheadline: "Minimal by design, considered in every material.",
    },
    gridLayout: "uniform-grid",
    animationStyle: "fade-scale",
    cardStyle: "minimal",
    aiPersonality: {
      tone: "minimal, direct",
      sampleMessage: "A clean pairing for what's already in your cart.",
    },
  },

  "watches-jewelry": {
    slug: "watches-jewelry",
    name: "Watches & Jewelry",
    palette: {
      background: "#08080A",
      surface: "#121214",
      primaryText: "#F5F1E8",
      secondaryText: "#A69A7C",
      accent: "#D4B96A",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.06em" },
    hero: {
      eyebrow: "WATCHES & JEWELRY",
      headline: "Objects meant to be kept.",
      subheadline: "Collectible by nature. Presented with nothing in the way.",
    },
    gridLayout: "pair-grid",
    animationStyle: "collectible-slow",
    cardStyle: "collectible",
    aiPersonality: {
      tone: "reverent, unhurried",
      sampleMessage: "This piece is part of a limited run — availability is finite.",
    },
  },

  "beauty-wellness": {
    slug: "beauty-wellness",
    name: "Beauty & Wellness",
    palette: {
      background: "#FBF7F2",
      surface: "#FFFFFF",
      primaryText: "#241F1A",
      secondaryText: "#7A6F62",
      accent: "#C6A87D",
    },
    typography: { headingFont: "var(--font-editorial)", bodyFont: "var(--font-body)", headingTracking: "0.015em" },
    hero: {
      eyebrow: "BEAUTY & WELLNESS",
      headline: "Calm, considered rituals.",
      subheadline: "Formulated for restraint, not spectacle.",
    },
    gridLayout: "editorial-split",
    animationStyle: "editorial-slow",
    cardStyle: "editorial",
    aiPersonality: {
      tone: "calm, reassuring",
      sampleMessage: "A gentler alternative that fits your recent picks.",
    },
  },

  "home-luxury": {
    slug: "home-luxury",
    name: "Home Luxury",
    palette: {
      background: "#F5F3EF",
      surface: "#FFFFFF",
      primaryText: "#1D1B18",
      secondaryText: "#6E695F",
      accent: "#8C8272",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.02em" },
    hero: {
      eyebrow: "HOME LUXURY",
      headline: "Architecture for how you live.",
      subheadline: "Considered objects for considered spaces.",
    },
    gridLayout: "editorial-split",
    animationStyle: "fade-scale",
    cardStyle: "editorial",
    aiPersonality: {
      tone: "grounded, spatial",
      sampleMessage: "This is often placed alongside pieces you've saved.",
    },
  },

  "travel-essentials": {
    slug: "travel-essentials",
    name: "Travel Essentials",
    palette: {
      background: "#0D0D0E",
      surface: "#18181A",
      primaryText: "#F2F0EC",
      secondaryText: "#9C978E",
      accent: "#B7A88C",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.04em" },
    hero: {
      eyebrow: "TRAVEL ESSENTIALS",
      headline: "The art of going further.",
      subheadline: "Curated essentials for extraordinary journeys.",
    },
    gridLayout: "uniform-grid",
    animationStyle: "cinematic-drift",
    cardStyle: "cinematic",
    aiPersonality: {
      tone: "adventurous, efficient",
      sampleMessage: "Built for cabin-to-city transitions without a second bag.",
    },
  },

  exclusive: {
    slug: "exclusive",
    name: "Exclusive Collection",
    palette: {
      background: "#000000",
      surface: "#0A0A0A",
      primaryText: "#F0EAD8",
      secondaryText: "#B8A97C",
      accent: "#E4C77A",
    },
    typography: { headingFont: "var(--font-display)", bodyFont: "var(--font-body)", headingTracking: "0.08em" },
    hero: {
      eyebrow: "PRIVATE ACCESS",
      headline: "The Private Collection.",
      subheadline: "Not searched. Not browsed. Found.",
    },
    gridLayout: "cinematic-single",
    animationStyle: "cinematic-drift",
    cardStyle: "cinematic",
    aiPersonality: {
      tone: "exclusive, sparse",
      sampleMessage: "This selection is shown to very few members.",
    },
  },
};

export const DEFAULT_CATEGORY_SLUG = "new-arrivals";

export function getCategoryTheme(slug: string): CategoryTheme {
  return CATEGORY_THEMES[slug] ?? CATEGORY_THEMES[DEFAULT_CATEGORY_SLUG];
}
