"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight } from "lucide-react";

export function AIShoppingSection() {
  return (
    <section className="relative overflow-hidden border-t border-white/[0.04] bg-evara-obsidian py-28 md:py-36">
      <div className="pointer-events-none absolute inset-0 bg-champagne-glow opacity-40" />
      <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-8 flex h-16 w-16 items-center justify-center rounded-full border border-evara-platinum/15 bg-evara-titanium shadow-champagne"
        >
          <Sparkles className="text-evara-champagne" size={24} strokeWidth={1.4} />
        </motion.div>

        <h2 className="font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
          Traditional Shopping → Evara AI
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-[15px] leading-relaxed text-evara-platinum/70">
          AI product discovery. Personalized recommendations.
          A private shopping assistant that understands luxury.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-[13px] text-evara-platinum/50">
          <span>AI product discovery</span>
          <span className="hidden h-1 w-1 rounded-full bg-evara-platinum/30 sm:block" />
          <span>Personalized recommendations</span>
          <span className="hidden h-1 w-1 rounded-full bg-evara-platinum/30 sm:block" />
          <span>Smart assistant</span>
        </div>

        <Link
          href="/ai"
          className="btn-ghost mt-12 inline-flex items-center gap-2.5"
        >
          Experience Evara AI
          <ArrowRight size={15} strokeWidth={1.5} />
        </Link>
      </div>
    </section>
  );
}
