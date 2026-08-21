"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const collections = [
  {
    title: "Luxury Technology",
    description: "Intelligent devices refined for the discerning.",
    href: "/store?category=luxury-technology",
  },
  {
    title: "Smart Living",
    description: "Homes that anticipate. Spaces that elevate.",
    href: "/store?category=home-luxury",
  },
  {
    title: "Exclusive Fashion",
    description: "Timeless form. Contemporary intelligence.",
    href: "/store?category=fashion",
  },
];

export function FeaturedCollection() {
  return (
    <section className="border-t border-white/[0.04] bg-evara-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] text-evara-champagne uppercase">
            Featured By Evara
          </p>
          <h2 className="mt-4 font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
            Curated Collections
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {collections.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <Link
                href={item.href}
                className="group relative flex min-h-[280px] flex-col justify-end overflow-hidden rounded-2xl border border-white/[0.05] bg-card-gradient p-8 transition-all duration-500 hover:border-evara-platinum/20 hover:shadow-luxury"
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-80 transition-opacity duration-500 group-hover:opacity-100" />
                <div className="relative z-10">
                  <h3 className="font-serif text-xl text-evara-white md:text-2xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 max-w-[240px] text-sm leading-relaxed text-evara-platinum/65">
                    {item.description}
                  </p>
                  <span className="mt-6 inline-flex items-center gap-2 text-[11px] tracking-[0.2em] text-evara-champagne uppercase opacity-0 transition-all duration-400 group-hover:opacity-100 group-hover:translate-x-1">
                    Explore
                    <span aria-hidden>→</span>
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
