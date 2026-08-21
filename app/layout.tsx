import type { Metadata } from "next";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileNav } from "@/components/layout/MobileNav";

export const metadata: Metadata = {
  title: "Evara Lux | The Future of Luxury Commerce",
  description:
    "Intelligent products. Curated for a new generation. AI-powered luxury commerce.",
  icons: {
    icon: "/brand/evara-emblem.jpeg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-evara-black text-evara-white antialiased">
        <Header />
        <main className="min-h-[calc(100vh-4rem)] pb-20 md:pb-0">
          {children}
        </main>
        <Footer />
        <MobileNav />
      </body>
    </html>
  );
}
