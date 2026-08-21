"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { formatPrice } from "@/lib/utils";

const products = [
  {
    id: "1",
    slug: "evara-horizon-watch",
    name: "Horizon Intelligent Watch",
    price: 1890,
    rating: 4.9,
    badge: "Evara AI Pick",
  },
  {
    id: "2",
    slug: "lumen-acoustic-sphere",
    name: "Lumen Acoustic Sphere",
    price: 640,
    rating: 4.8,
    badge: "Trending",
  },
  {
    id: "3",
    slug: "noir-leather-folio",
    name: "Noir Leather Folio",
    price: 420,
    rating: 4.7,
  },
  {
    id: "4",
    slug: "aura-scent-diffuser",
    name: "Aura Intelligent Diffuser",
    price: 310,
    rating: 4.9,
    badge: "New",
  },
];

export function TrendingProducts() {
  return (
    <section className="border-t border-white/[0.04] bg-evara-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] tracking-[0.35em] text-evara-champagne uppercase">
              Chosen by Evara Intelligence
            </p>
            <h2 className="mt-3 font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
              Trending Now
            </h2>
          </div>
          <Link
            href="/store"
            className="text-sm tracking-wide text-evara-platinum/70 transition-colors hover:text-evara-white"
          >
            View all →
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={`/product/${product.slug}`}
                className="group block overflow-hidden rounded-2xl border border-white/[0.05] bg-evara-obsidian transition-all duration-500 hover:border-evara-platinum/18 hover:shadow-luxury"
              >
                <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-[#1a1a1c] via-evara-titanium to-evara-black">
                  <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(200,200,200,0.06),transparent_55%)]" />
                </div>
                <div className="p-5">
                  {product.badge && (
                    <span className="mb-2.5 inline-block rounded-full border border-evara-champagne/25 px-2.5 py-0.5 text-[10px] tracking-[0.12em] text-evara-champagne uppercase">
                      {product.badge}
                    </span>
                  )}
                  <h3 className="text-[15px] font-medium leading-snug text-evara-white transition-colors group-hover:text-evara-silver">
                    {product.name}
                  </h3>
                  <div className="mt-3 flex items-center justify-between">
                    <span className="text-sm text-evara-platinum">
                      {formatPrice(product.price)}
                    </span>
                    <span className="text-xs text-evara-platinum/50">
                      ★ {product.rating}
                    </span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
