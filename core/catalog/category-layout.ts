import type { GridLayout } from "./category-theme";

/**
 * Resolves a category's abstract gridLayout into concrete Tailwind
 * grid classes. Keeps components ignorant of the actual class strings —
 * they just ask for a layout and get back className recipes.
 */
export interface GridRecipe {
  container: string;
  /** className for the Nth card (0-indexed), cycling if grid repeats a pattern. */
  cardClassAt: (index: number) => string;
}

const RECIPES: Record<GridLayout, GridRecipe> = {
  "editorial-split": {
    container: "grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8",
    cardClassAt: (index) => (index % 3 === 0 ? "md:col-span-2 md:row-span-2" : "md:col-span-1"),
  },
  "uniform-grid": {
    container: "grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6",
    cardClassAt: () => "",
  },
  "pair-grid": {
    container: "grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12",
    cardClassAt: () => "",
  },
  "cinematic-single": {
    container: "grid grid-cols-1 gap-16 md:gap-24 max-w-4xl mx-auto",
    cardClassAt: () => "",
  },
  "dense-grid": {
    container: "grid grid-cols-2 md:grid-cols-5 gap-3 md:gap-4",
    cardClassAt: () => "",
  },
};

export function getGridRecipe(layout: GridLayout): GridRecipe {
  return RECIPES[layout];
}
