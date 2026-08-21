/**
 * Future AI layer — prepared architecture only.
 * Not implemented in Phase 1.
 *
 * Modules planned:
 * - product-scout
 * - trend-analyzer
 * - content-generator
 * - sales-agent
 * - customer-agent
 *
 * AI provider must remain replaceable.
 */

export const AI_MODULES = [
  "product-scout",
  "trend-analyzer",
  "content-generator",
  "sales-agent",
  "customer-agent",
] as const;

export type AIModule = (typeof AI_MODULES)[number];
