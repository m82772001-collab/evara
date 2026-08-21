/**
 * Shopify Admin API client — prepared for future integration.
 * Flow: CJ → Evara backend → Shopify → Evara storefront → Customer
 */
export function getShopifyConfig() {
  return {
    store: process.env.SHOPIFY_STORE || "",
    token: process.env.SHOPIFY_ADMIN_TOKEN || "",
    configured: Boolean(
      process.env.SHOPIFY_STORE && process.env.SHOPIFY_ADMIN_TOKEN
    ),
  };
}
