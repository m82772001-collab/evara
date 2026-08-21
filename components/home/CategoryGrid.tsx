"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const categories = [
  { name: "Luxury Technology", slug: "luxury-technology" },
  { name: "Fashion", slug: "fashion" },
  { name: "Watches & Jewelry", slug: "watches-jewelry" },
  { name: "Beauty & Wellness", slug: "beauty-wellness" },
  { name: "Home Luxury", slug: "home-luxury" },
  { name: "Travel Essentials", slug: "travel-essentials" },
];

export function CategoryGrid() {
  return (
    <section className="border-t border-white/[0.04] bg-evara-obsidian py-24 md:py-28">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 text-center">
          <p className="text-[11px] tracking-[0.35em] text-evara-platinum uppercase">
            Browse
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
            Categories
          </h2>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.slug}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05, duration: 0.55 }}
            >
              <Link
                href={`/store?category=${cat.slug}`}
                className="group flex aspect-[3/4] flex-col items-center justify-end rounded-xl border border-white/[0.05] bg-evara-titanium p-4 transition-all duration-400 hover:border-evara-platinum/20 hover:bg-evara-black"
              >
                <span className="text-center text-[12px] font-medium tracking-wide text-evara-silver transition-colors group-hover:text-evara-white">
                  {cat.name}
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
