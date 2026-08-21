import { cjClient } from "./client";
import type { EvaraProduct } from "@/types/product";

/**
 * Maps raw CJ product data → EvaraProduct.
 * Supplier cost, credentials, and internal fields are stripped.
 */
export async function fetchAndMapCJProduct(
  cjProductId: string
): Promise<Partial<EvaraProduct> | null> {
  if (!cjClient.isConfigured()) {
    return null;
  }

  try {
    const raw = await cjClient.getProduct(cjProductId);
    // Map only public-facing fields. Never include cost price.
    return {
      // id, slug, name, description, retailPrice, images, etc.
      // will be filled from mapped + curated data
    };
  } catch (err) {
    console.error("[cj/products]", err);
    return null;
  }
}
