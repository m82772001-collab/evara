import { getStripe } from "./client";

export interface CreateCheckoutParams {
  productId: string;
  productName: string;
  price: number; // in major currency units (e.g. dollars)
  currency?: string;
  quantity?: number;
  successUrl: string;
  cancelUrl: string;
  customerEmail?: string;
  metadata?: Record<string, string>;
}

/**
 * Creates a Stripe Checkout Session.
 * Order status remains pending until webhook confirms payment.
 */
export async function createCheckoutSession(params: CreateCheckoutParams) {
  const stripe = getStripe();
  const {
    productId,
    productName,
    price,
    currency = "usd",
    quantity = 1,
    successUrl,
    cancelUrl,
    customerEmail,
    metadata = {},
  } = params;

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    payment_method_types: ["card"],
    line_items: [
      {
        price_data: {
          currency,
          product_data: {
            name: productName,
            metadata: { productId },
          },
          unit_amount: Math.round(price * 100), // cents
        },
        quantity,
      },
    ],
    success_url: successUrl,
    cancel_url: cancelUrl,
    customer_email: customerEmail,
    metadata: {
      productId,
      ...metadata,
    },
  });

  return session;
}
