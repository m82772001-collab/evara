import { NextRequest, NextResponse } from "next/server";
import { createCheckoutSession } from "@/integrations/stripe/checkout";

export async function POST(req: NextRequest) {
  try {
    if (!process.env.STRIPE_SECRET_KEY) {
      return NextResponse.json(
        {
          error:
            "Payment system is not configured yet. Please set STRIPE_SECRET_KEY.",
        },
        { status: 503 }
      );
    }

    const body = await req.json();
    const { productId, productName, price } = body;

    if (!productId || !productName || typeof price !== "number") {
      return NextResponse.json(
        { error: "Invalid product data" },
        { status: 400 }
      );
    }

    const origin = req.headers.get("origin") || process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const session = await createCheckoutSession({
      productId,
      productName,
      price,
      successUrl: `${origin}/checkout/success?session_id={CHECKOUT_SESSION_ID}`,
      cancelUrl: `${origin}/product/${productId}`,
    });

    return NextResponse.json({ url: session.url, sessionId: session.id });
  } catch (err) {
    console.error("[checkout]", err);
    return NextResponse.json(
      { error: "Unable to create checkout session" },
      { status: 500 }
    );
  }
}
