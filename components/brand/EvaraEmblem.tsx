"use client";

import Image from "next/image";
import { cn } from "@/lib/utils";

interface EvaraEmblemProps {
  size?: number;
  className?: string;
  priority?: boolean;
}

export function EvaraEmblem({
  size = 80,
  className,
  priority = false,
}: EvaraEmblemProps) {
  return (
    <Image
      src="/brand/evara-emblem.jpeg"
      alt="Evara Lux Emblem"
      width={size}
      height={size}
      priority={priority}
      className={cn("object-contain", className)}
    />
  );
}
