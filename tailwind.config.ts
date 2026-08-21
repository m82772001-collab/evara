import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        evara: {
          black: "#050505",
          obsidian: "#0B0B0D",
          white: "#F8F8F8",
          platinum: "#C8C8C8",
          silver: "#E5E5E5",
          champagne: "#D6B36A",
          titanium: "#111111",
        },
      },
      fontFamily: {
        serif: ["Playfair Display", "Georgia", "Cambria", "Times New Roman", "serif"],
        sans: ["Inter", "Helvetica Neue", "Helvetica", "Arial", "sans-serif"],
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(ellipse 80% 60% at 50% 0%, #1a1a1c 0%, #050505 70%)",
        "card-gradient":
          "linear-gradient(165deg, #141416 0%, #0B0B0D 50%, #050505 100%)",
        "metallic-gradient":
          "linear-gradient(135deg, #C8C8C8 0%, #E5E5E5 25%, #A0A0A0 50%, #E5E5E5 75%, #C8C8C8 100%)",
        "champagne-glow":
          "radial-gradient(circle at center, rgba(214,179,106,0.12) 0%, transparent 70%)",
      },
      boxShadow: {
        luxury: "0 25px 50px -12px rgba(0,0,0,0.6)",
        glass: "0 8px 32px rgba(0,0,0,0.35)",
        champagne: "0 0 40px rgba(214,179,106,0.15)",
      },
      animation: {
        "float-slow": "float 9s ease-in-out infinite",
        "pulse-soft": "pulseSoft 4s ease-in-out infinite",
        "fade-up": "fadeUp 0.8s ease-out forwards",
        shimmer: "shimmer 2.5s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-14px)" },
        },
        pulseSoft: {
          "0%, 100%": { opacity: "0.35" },
          "50%": { opacity: "0.65" },
        },
        fadeUp: {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      transitionTimingFunction: {
        luxury: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
