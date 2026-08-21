"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const tiers = [
  {
    name: "Access",
    tag: "Free",
    description: "Account, wishlist, basic recommendations & order tracking.",
  },
  {
    name: "Elite",
    tag: "Premium",
    description: "Early access, member pricing, AI styling & exclusive collections.",
  },
  {
    name: "Prestige",
    tag: "High-value",
    description: "Private assistance, priority support, limited releases.",
  },
  {
    name: "Monarch",
    tag: "Invitation",
    description: "Private concierge, VIP drops, personal shopping experience.",
  },
];

export function MembershipSection() {
  return (
    <section className="border-t border-white/[0.04] bg-evara-obsidian py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-6 text-center lg:px-8">
        <p className="text-[11px] tracking-[0.35em] text-evara-champagne uppercase">
          Exclusivity
        </p>
        <h2 className="mt-4 font-serif text-3xl tracking-wide text-evara-white md:text-4xl">
          Evara Society
        </h2>
        <p className="mx-auto mt-5 max-w-md text-sm leading-relaxed text-evara-platinum/65">
          Four levels of access. Designed for those who expect more than a store.
        </p>

        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="rounded-2xl border border-white/[0.06] bg-evara-titanium/40 px-6 py-8 text-left transition-colors hover:border-evara-platinum/15"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-lg tracking-wide text-evara-white">
                  {tier.name}
                </h3>
                <span className="text-[10px] tracking-wider text-evara-champagne/80 uppercase">
                  {tier.tag}
                </span>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-evara-platinum/55">
                {tier.description}
              </p>
            </motion.div>
          ))}
        </div>

        <Link href="/membership" className="btn-champagne mt-12 inline-flex">
          Discover membership
        </Link>
      </div>
    </section>
  );
}
