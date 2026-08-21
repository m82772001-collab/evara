"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";
import { FeaturedCollection } from "@/components/home/FeaturedCollection";
import { CategoryGrid } from "@/components/home/CategoryGrid";
import { TrendingProducts } from "@/components/home/TrendingProducts";
import { AIShoppingSection } from "@/components/home/AIShoppingSection";
import { WhyEvara } from "@/components/home/WhyEvara";
import { MembershipSection } from "@/components/home/MembershipSection";

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: 0.15 + i * 0.12, duration: 0.9, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function HomePage() {
  return (
    <>
      {/* CINEMATIC HERO */}
      <section className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-hero-gradient">
        {/* Soft radial champagne glow */}
        <div className="pointer-events-none absolute inset-0 bg-champagne-glow opacity-60" />

        {/* Floating emblem watermark */}
        <motion.div
          className="pointer-events-none absolute inset-0 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 0.045, scale: 1 }}
          transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
        >
          <div className="animate-float-slow">
            <EvaraEmblem size={640} />
          </div>
        </motion.div>

        {/* Content */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <motion.p
            custom={0}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mb-7 text-[11px] tracking-[0.45em] text-evara-platinum uppercase"
          >
            Evara Lux
          </motion.p>

          <motion.h1
            custom={1}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="font-serif text-[2.75rem] leading-[1.1] tracking-wide text-evara-white sm:text-5xl md:text-6xl lg:text-7xl"
          >
            The Future of
            <br />
            <span className="text-evara-platinum">Luxury Commerce</span>
          </motion.h1>

          <motion.p
            custom={2}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mx-auto mt-7 max-w-lg text-[15px] leading-relaxed text-evara-platinum/75 sm:text-base"
          >
            Intelligent products.
            <br className="hidden sm:block" />
            Curated for a new generation.
          </motion.p>

          <motion.div
            custom={3}
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            className="mt-11 flex flex-col items-center justify-center gap-4 sm:flex-row"
          >
            <Link href="/store" className="btn-primary min-w-[200px]">
              Explore Collection
            </Link>
            <Link href="/ai" className="btn-ghost min-w-[200px]">
              Meet Evara AI
            </Link>
          </motion.div>
        </div>

        {/* Bottom fade */}
        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-evara-black via-evara-black/80 to-transparent" />

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-10 left-1/2 -translate-x-1/2"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 1.6, duration: 1 }}
        >
          <div className="h-10 w-[1px] bg-gradient-to-b from-evara-platinum/50 to-transparent" />
        </motion.div>
      </section>

      <FeaturedCollection />
      <CategoryGrid />
      <TrendingProducts />
      <AIShoppingSection />
      <WhyEvara />
      <MembershipSection />
    </>
  );
}
