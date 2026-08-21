"use client";

import Link from "next/link";
import { EvaraEmblem } from "./EvaraEmblem";
import { cn } from "@/lib/utils";

interface EvaraLogoProps {
  showText?: boolean;
  emblemSize?: number;
  className?: string;
  href?: string;
}

export function EvaraLogo({
  showText = true,
  emblemSize = 36,
  className,
  href = "/",
}: EvaraLogoProps) {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-3 group transition-opacity hover:opacity-90",
        className
      )}
    >
      <EvaraEmblem size={emblemSize} priority />
      {showText && (
        <span className="font-serif text-lg tracking-[0.2em] text-evara-white uppercase">
          Evara Lux
        </span>
      )}
    </Link>
  );
}
