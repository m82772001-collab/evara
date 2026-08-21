export type InventoryStatus = "in_stock" | "low_stock" | "out_of_stock" | "preorder";

export interface EvaraProduct {
  id: string;
  slug: string;
  name: string;
  shortDescription: string;
  description: string;
  retailPrice: number;
  compareAtPrice?: number;
  currency: string;
  images: string[];
  videos?: string[];
  category: string;
  categorySlug: string;
  inventoryStatus: InventoryStatus;
  shippingInformation?: string;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  features?: string[];
  specifications?: Record<string, string>;
  tags?: string[];
}

export interface EvaraCategory {
  id: string;
  name: string;
  slug: string;
  description?: string;
  image?: string;
  productCount?: number;
}
