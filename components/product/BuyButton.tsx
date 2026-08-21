"use client";

import { useState } from "react";

interface BuyButtonProps {
  productId: string;
  productName: string;
  price: number;
}

/**
 * Buy Now → creates Stripe Checkout Session via server route.
 * Order is only marked paid after Stripe webhook confirmation.
 */
export function BuyButton({ productId, productName, price }: BuyButtonProps) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function handleBuy() {
    setLoading(true);
    setError(null);

    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ productId, productName, price }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Unable to start checkout");
        setLoading(false);
        return;
      }

      if (data.url) {
        window.location.href = data.url;
      } else {
        setError("Checkout session could not be created");
        setLoading(false);
      }
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div>
      <button
        onClick={handleBuy}
        disabled={loading}
        className="w-full rounded-full bg-evara-white py-4 text-sm font-medium tracking-wide text-evara-black transition hover:bg-evara-silver disabled:opacity-60 sm:w-auto sm:min-w-[240px]"
      >
        {loading ? "Preparing checkout…" : "Buy Now"}
      </button>
      {error && (
        <p className="mt-3 text-sm text-red-400">{error}</p>
      )}
      <p className="mt-3 text-xs text-evara-platinum/40">
        Secure payment via Stripe. Order confirmed only after payment.
      </p>
    </div>
  );
}
