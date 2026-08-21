import type { EvaraProduct, EvaraCategory } from "@/types/product";

/**
 * Internal product catalog.
 * In production this will be populated from Supabase / CJ → EvaraProduct mapping.
 * No supplier cost or credentials are ever exposed.
 */
export const CATEGORIES: EvaraCategory[] = [
  { id: "1", name: "New Arrivals", slug: "new-arrivals" },
  { id: "2", name: "Luxury Technology", slug: "luxury-technology" },
  { id: "3", name: "Smart Devices", slug: "smart-devices" },
  { id: "4", name: "Fashion", slug: "fashion" },
  { id: "5", name: "Accessories", slug: "accessories" },
  { id: "6", name: "Watches & Jewelry", slug: "watches-jewelry" },
  { id: "7", name: "Beauty & Wellness", slug: "beauty-wellness" },
  { id: "8", name: "Home Luxury", slug: "home-luxury" },
  { id: "9", name: "Travel Essentials", slug: "travel-essentials" },
  { id: "10", name: "Exclusive Collection", slug: "exclusive" },
];

export const PRODUCTS: EvaraProduct[] = [
  {
    id: "prod_001",
    slug: "evara-horizon-watch",
    name: "Horizon Intelligent Watch",
    shortDescription: "Titanium intelligence on the wrist.",
    description:
      "The Horizon Intelligent Watch combines aerospace-grade titanium with adaptive AI assistance. Designed for those who demand both precision and presence.",
    retailPrice: 1890,
    compareAtPrice: 2200,
    currency: "USD",
    images: [],
    category: "Watches & Jewelry",
    categorySlug: "watches-jewelry",
    inventoryStatus: "in_stock",
    shippingInformation: "Complimentary express shipping worldwide",
    rating: 4.9,
    reviewCount: 128,
    featured: true,
    features: [
      "Aerospace titanium case",
      "Adaptive AI health insights",
      "Sapphire crystal",
      "7-day battery life",
    ],
    specifications: {
      Case: "42mm titanium",
      Water: "100m",
      Display: "Always-on OLED",
      Connectivity: "Bluetooth 5.3 / LTE optional",
    },
  },
  {
    id: "prod_002",
    slug: "lumen-acoustic-sphere",
    name: "Lumen Acoustic Sphere",
    shortDescription: "360° sound. Zero visual noise.",
    description:
      "A sculptural smart speaker that disappears into any interior while delivering room-filling, AI-tuned audio.",
    retailPrice: 640,
    currency: "USD",
    images: [],
    category: "Smart Devices",
    categorySlug: "smart-devices",
    inventoryStatus: "in_stock",
    rating: 4.8,
    reviewCount: 86,
    featured: true,
    features: [
      "360° spatial audio",
      "Voice-first Evara AI",
      "Matte ceramic shell",
      "Multi-room sync",
    ],
  },
  {
    id: "prod_003",
    slug: "noir-leather-folio",
    name: "Noir Leather Folio",
    shortDescription: "Hand-finished Italian leather.",
    description:
      "Minimal folio in full-grain Italian leather with integrated RFID shielding and magnetic closure.",
    retailPrice: 420,
    currency: "USD",
    images: [],
    category: "Accessories",
    categorySlug: "accessories",
    inventoryStatus: "in_stock",
    rating: 4.7,
    reviewCount: 54,
  },
  {
    id: "prod_004",
    slug: "aura-scent-diffuser",
    name: "Aura Intelligent Diffuser",
    shortDescription: "Scent that adapts to the room.",
    description:
      "AI-calibrated fragrance diffusion that learns your space and schedule for perfect intensity throughout the day.",
    retailPrice: 310,
    currency: "USD",
    images: [],
    category: "Home Luxury",
    categorySlug: "home-luxury",
    inventoryStatus: "low_stock",
    rating: 4.9,
    reviewCount: 41,
    featured: true,
  },
  {
    id: "prod_005",
    slug: "voyage-carry-system",
    name: "Voyage Carry System",
    shortDescription: "Modular travel, refined.",
    description:
      "A modular carry system in ballistic nylon and leather accents. Designed for seamless transitions between cabin and city.",
    retailPrice: 890,
    currency: "USD",
    images: [],
    category: "Travel Essentials",
    categorySlug: "travel-essentials",
    inventoryStatus: "in_stock",
    rating: 4.8,
    reviewCount: 67,
  },
  {
    id: "prod_006",
    slug: "lumen-desk-lamp",
    name: "Lumen Adaptive Desk Lamp",
    shortDescription: "Light that understands focus.",
    description:
      "Adaptive lighting that tracks circadian rhythm and task context for optimal visual comfort.",
    retailPrice: 380,
    currency: "USD",
    images: [],
    category: "Home Luxury",
    categorySlug: "home-luxury",
    inventoryStatus: "in_stock",
    rating: 4.6,
    reviewCount: 33,
  },
];

export function getProductBySlug(slug: string): EvaraProduct | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function getProductsByCategory(categorySlug?: string): EvaraProduct[] {
  if (!categorySlug) return PRODUCTS;
  return PRODUCTS.filter((p) => p.categorySlug === categorySlug);
}

export function getFeaturedProducts(): EvaraProduct[] {
  return PRODUCTS.filter((p) => p.featured);
}
