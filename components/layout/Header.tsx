"use client";

import Link from "next/link";
import { useState } from "react";
import { Search, User, ShoppingBag, Menu, X } from "lucide-react";
import { EvaraLogo } from "@/components/brand/EvaraLogo";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/store?filter=new", label: "New Arrivals" },
  { href: "/store", label: "Collections" },
  { href: "/store", label: "Categories" },
  { href: "/ai", label: "AI" },
];

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/5 bg-evara-black/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <EvaraLogo emblemSize={32} />

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm tracking-wide text-evara-platinum transition-colors hover:text-evara-white"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className="flex items-center gap-4">
          <button
            aria-label="Search"
            className="text-evara-platinum transition-colors hover:text-evara-white"
          >
            <Search size={20} strokeWidth={1.5} />
          </button>
          <Link
            href="/login"
            aria-label="Account"
            className="hidden text-evara-platinum transition-colors hover:text-evara-white sm:block"
          >
            <User size={20} strokeWidth={1.5} />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative text-evara-platinum transition-colors hover:text-evara-white"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
            <span className="absolute -right-1.5 -top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-evara-champagne text-[10px] font-medium text-evara-black">
              0
            </span>
          </Link>
          <button
            className="text-evara-platinum md:hidden"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Menu"
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          "border-t border-white/5 bg-evara-obsidian md:hidden",
          mobileOpen ? "block" : "hidden"
        )}
      >
        <nav className="flex flex-col px-4 py-4">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="py-3 text-sm tracking-wide text-evara-platinum"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/login"
            onClick={() => setMobileOpen(false)}
            className="py-3 text-sm tracking-wide text-evara-platinum"
          >
            Account
          </Link>
        </nav>
      </div>
    </header>
  );
}
