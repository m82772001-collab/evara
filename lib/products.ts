import type { EvaraProduct, EvaraCategory } from "@/types/product";
import { createPublicClient } from "@/lib/supabase/public";

/**
 * Product data layer.
 * Reads live from Supabase (evara_categories / evara_products) when
 * NEXT_PUBLIC_SUPABASE_URL is configured. Falls back to the mock
 * catalog below so `npm run dev` still works with zero setup.
 * No supplier cost or credentials are ever exposed to the client.
 */

function hasSupabaseEnv() {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

// Row shape from public.evara_products
interface EvaraProductRow {
  id: string;
  slug: string;
  name: string;
  short_description: string | null;
  description: string | null;
  retail_price: number;
  compare_at_price: number | null;
  currency: string;
  category_slug: string | null;
  inventory_status: EvaraProduct["inventoryStatus"];
  shipping_information: string | null;
  rating: number | null;
  review_count: number | null;
  featured: boolean;
  features: string[] | null;
  specifications: Record<string, string> | null;
  images: string[] | null;
}

interface EvaraCategoryRow {
  id: string;
  name: string;
  slug: string;
}

function mapProductRow(row: EvaraProductRow, categoryName: string): EvaraProduct {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    shortDescription: row.short_description ?? "",
    description: row.description ?? "",
    retailPrice: Number(row.retail_price),
    compareAtPrice: row.compare_at_price ? Number(row.compare_at_price) : undefined,
    currency: row.currency,
    images: row.images ?? [],
    category: categoryName,
    categorySlug: row.category_slug ?? "",
    inventoryStatus: row.inventory_status,
    shippingInformation: row.shipping_information ?? undefined,
    rating: row.rating ?? undefined,
    reviewCount: row.review_count ?? undefined,
    featured: row.featured,
    features: row.features ?? undefined,
    specifications: row.specifications ?? undefined,
  };
}

export async function getCategories(): Promise<EvaraCategory[]> {
  if (!hasSupabaseEnv()) return MOCK_CATEGORIES;

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("evara_categories")
    .select("id, name, slug")
    .order("sort_order", { ascending: true });

  if (error || !data) return MOCK_CATEGORIES;

  return (data as EvaraCategoryRow[]).map((c) => ({
    id: c.id,
    name: c.name,
    slug: c.slug,
  }));
}

export async function getAllProducts(): Promise<EvaraProduct[]> {
  if (!hasSupabaseEnv()) return MOCK_PRODUCTS;

  const supabase = createPublicClient();
  const [{ data: products, error }, categories] = await Promise.all([
    supabase.from("evara_products").select("*").order("created_at", { ascending: false }),
    getCategories(),
  ]);

  if (error || !products) return MOCK_PRODUCTS;

  const categoryMap = new Map(categories.map((c) => [c.slug, c.name]));
  return (products as EvaraProductRow[]).map((row) =>
    mapProductRow(row, categoryMap.get(row.category_slug ?? "") ?? "")
  );
}

export async function getProductBySlugAsync(slug: string): Promise<EvaraProduct | undefined> {
  if (!hasSupabaseEnv()) return MOCK_PRODUCTS.find((p) => p.slug === slug);

  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("evara_products")
    .select("*")
    .eq("slug", slug)
    .maybeSingle();

  if (error || !data) return undefined;

  const categories = await getCategories();
  const categoryName = categories.find((c) => c.slug === data.category_slug)?.name ?? "";
  return mapProductRow(data as EvaraProductRow, categoryName);
}

export async function getProductsByCategoryAsync(categorySlug?: string): Promise<EvaraProduct[]> {
  const all = await getAllProducts();
  if (!categorySlug) return all;
  return all.filter((p) => p.categorySlug === categorySlug);
}

export async function getFeaturedProductsAsync(): Promise<EvaraProduct[]> {
  const all = await getAllProducts();
  return all.filter((p) => p.featured);
}

// ---------------------------------------------------------------------------
// Mock fallback catalog (used only when Supabase env vars are not set)
// ---------------------------------------------------------------------------

const MOCK_CATEGORIES: EvaraCategory[] = [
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

const MOCK_PRODUCTS: EvaraProduct[] = [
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


