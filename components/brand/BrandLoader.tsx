"use client";

import { motion } from "framer-motion";
import { EvaraEmblem } from "./EvaraEmblem";

export function BrandLoader() {
  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-evara-black">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative"
      >
        <motion.div
          animate={{
            boxShadow: [
              "0 0 30px rgba(200, 200, 200, 0.15)",
              "0 0 60px rgba(214, 179, 106, 0.25)",
              "0 0 30px rgba(200, 200, 200, 0.15)",
            ],
          }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="rounded-full p-4"
        >
          <EvaraEmblem size={96} priority />
        </motion.div>
      </motion.div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.6 }}
        className="mt-8 font-serif text-sm tracking-[0.35em] text-evara-platinum uppercase"
      >
        Evara Lux
      </motion.p>
    </div>
  );
}
