import Stripe from "stripe";

/**
 * Server-side Stripe client only.
 * Never import this in client components.
 */
export function getStripe() {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    throw new Error("STRIPE_SECRET_KEY is not configured");
  }
  return new Stripe(key, {
    apiVersion: "2024-06-20",
    typescript: true,
  });
}
