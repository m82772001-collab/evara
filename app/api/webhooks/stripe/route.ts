import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/integrations/stripe/client";
import Stripe from "stripe";

/**
 * Stripe webhook handler.
 * Orders are only marked paid after successful payment confirmation.
 * Never mark paid solely because the user landed on the success page.
 */
export async function POST(req: NextRequest) {
  const body = await req.text();
  const signature = req.headers.get("stripe-signature");

  if (!signature || !process.env.STRIPE_WEBHOOK_SECRET) {
    return NextResponse.json({ error: "Webhook not configured" }, { status: 400 });
  }

  let event: Stripe.Event;

  try {
    const stripe = getStripe();
    event = stripe.webhooks.constructEvent(
      body,
      signature,
      process.env.STRIPE_WEBHOOK_SECRET
    );
  } catch (err) {
    console.error("[stripe webhook] signature verification failed", err);
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 });
  }

  switch (event.type) {
    case "checkout.session.completed": {
      const session = event.data.object as Stripe.Checkout.Session;
      // TODO: Update order status to 'paid' in Supabase
      // using session.metadata.productId / session.id
      console.log("[stripe] payment confirmed", session.id);
      break;
    }
    case "payment_intent.payment_failed": {
      console.log("[stripe] payment failed");
      break;
    }
    default:
      break;
  }

  return NextResponse.json({ received: true });
}
