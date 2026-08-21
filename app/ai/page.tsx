import { EmblemBackground } from "@/components/brand/EmblemBackground";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";
import { Sparkles } from "lucide-react";

export default function AIPage() {
  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-evara-black px-4 py-20">
      <EmblemBackground opacity={0.05} />
      <div className="relative z-10 mx-auto max-w-2xl text-center">
        <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full border border-evara-platinum/20 bg-evara-obsidian">
          <Sparkles className="text-evara-champagne" size={28} strokeWidth={1.5} />
        </div>
        <EvaraEmblem size={48} className="mx-auto mb-6 opacity-80" />
        <h1 className="font-serif text-3xl tracking-wide text-evara-white sm:text-4xl">
          Evara AI
        </h1>
        <p className="mt-4 text-base leading-relaxed text-evara-platinum/70">
          Your private luxury shopping intelligence.
          <br />
          Product discovery, personalization, and concierge — coming in a later phase.
        </p>
        <p className="mt-8 text-xs tracking-widest text-evara-platinum/40 uppercase">
          Architecture prepared · Full automation in Phase 2+
        </p>
      </div>
    </div>
  );
}
