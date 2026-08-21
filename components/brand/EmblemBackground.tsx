"use client";

import { motion } from "framer-motion";
import { EvaraEmblem } from "./EvaraEmblem";
import { cn } from "@/lib/utils";

interface EmblemBackgroundProps {
  className?: string;
  opacity?: number;
}

export function EmblemBackground({
  className,
  opacity = 0.06,
}: EmblemBackgroundProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
      aria-hidden
    >
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ opacity }}
        animate={{
          scale: [1, 1.03, 1],
          rotate: [0, 1.5, 0],
        }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "easeInOut",
        }}
      >
        <div className="blur-[2px]">
          <EvaraEmblem size={520} />
        </div>
      </motion.div>
      {/* Soft metallic gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-evara-obsidian/40 to-evara-black" />
    </div>
  );
}
