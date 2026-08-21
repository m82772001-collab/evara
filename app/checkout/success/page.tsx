import Link from "next/link";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";

export default function CheckoutSuccessPage() {
  return (
    <div className="flex min-h-[calc(100vh-4rem)] flex-col items-center justify-center bg-evara-black px-4 py-20 text-center">
      <EvaraEmblem size={72} />
      <h1 className="mt-8 font-serif text-2xl tracking-wide text-evara-white">
        Thank you
      </h1>
      <p className="mt-4 max-w-md text-sm text-evara-platinum/70">
        Your order is being processed. You will receive confirmation once payment
        is verified by our systems.
      </p>
      <Link
        href="/store"
        className="mt-10 rounded-full border border-evara-platinum/30 px-8 py-3 text-sm tracking-wide text-evara-platinum transition hover:border-evara-platinum/50 hover:text-evara-white"
      >
        Continue shopping
      </Link>
    </div>
  );
}
