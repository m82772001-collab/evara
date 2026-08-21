"use client";

import { motion } from "framer-motion";

const points = [
  {
    title: "Curated Intelligence",
    body: "Every product is evaluated by Evara Intelligence for quality, design, and relevance before it reaches the storefront.",
  },
  {
    title: "Transparent Luxury",
    body: "Clear pricing, authentic materials, and honest availability. No marketplace noise. No compromise.",
  },
  {
    title: "Future-Ready Commerce",
    body: "Built for seamless AI assistance, personalized discovery, and a private shopping experience that scales with you.",
  },
];

export function WhyEvara() {
  return (
    <section className="border-t border-white/[0.04] bg-evara-black py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 text-center">
          <p className="text-[11px] tracking-[0.35em] text-evara-platinum uppercase">
            The Difference
          </p>
          <h2 className="mt-3 font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
            Why Evara Lux
          </h2>
        </div>
        <div className="grid gap-6 md:grid-cols-3">
          {points.map((p, i) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.65 }}
              className="rounded-2xl border border-white/[0.05] bg-evara-obsidian/60 p-8 md:p-9"
            >
              <h3 className="font-serif text-xl text-evara-white">{p.title}</h3>
              <p className="mt-4 text-sm leading-relaxed text-evara-platinum/65">
                {p.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
