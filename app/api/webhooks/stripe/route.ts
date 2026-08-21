import { NextRequest, NextResponse } from "next/server";
import { getStripe } from "@/integrations/stripe/client";
import { createAdminClient } from "@/lib/supabase/admin";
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
      const productId = session.metadata?.productId;

      try {
        if (process.env.NEXT_PUBLIC_SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
          const admin = createAdminClient();

          const { data: order, error: orderError } = await admin
            .from("evara_orders")
            .upsert(
              {
                stripe_session_id: session.id,
                stripe_payment_intent:
                  typeof session.payment_intent === "string" ? session.payment_intent : null,
                customer_email: session.customer_email ?? session.customer_details?.email ?? null,
                status: "paid",
                amount_total: session.amount_total ? session.amount_total / 100 : null,
                currency: session.currency?.toUpperCase() ?? "USD",
                metadata: session.metadata ?? {},
              },
              { onConflict: "stripe_session_id" }
            )
            .select("id")
            .single();

          if (orderError) throw orderError;

          if (order && productId) {
            const { data: product } = await admin
              .from("evara_products")
              .select("id, name, retail_price")
              .eq("id", productId)
              .maybeSingle();

            if (product) {
              await admin.from("evara_order_items").insert({
                order_id: order.id,
                product_id: product.id,
                product_name: product.name,
                quantity: 1,
                unit_price: product.retail_price,
              });
            }
          }
        }
      } catch (err) {
        console.error("[stripe webhook] failed to persist order", err);
      }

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
