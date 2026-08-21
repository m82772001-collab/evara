import Link from "next/link";
import { EvaraLogo } from "@/components/brand/EvaraLogo";

const footerLinks = {
  Shop: [
    { href: "/store?filter=new", label: "New Arrivals" },
    { href: "/store", label: "Collections" },
    { href: "/store", label: "Categories" },
  ],
  Experience: [
    { href: "/ai", label: "Evara AI" },
    { href: "/membership", label: "Membership" },
  ],
  Support: [
    { href: "/support", label: "Support" },
    { href: "/privacy", label: "Privacy" },
    { href: "/contact", label: "Contact" },
  ],
};

export function Footer() {
  return (
    <footer className="border-t border-white/5 bg-evara-titanium">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-1">
            <EvaraLogo emblemSize={40} />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-evara-platinum/70">
              The future of luxury commerce powered by AI.
            </p>
          </div>

          {Object.entries(footerLinks).map(([title, links]) => (
            <div key={title}>
              <h4 className="mb-4 text-xs font-medium tracking-[0.2em] text-evara-silver uppercase">
                {title}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-evara-platinum/70 transition-colors hover:text-evara-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/5 pt-8 sm:flex-row">
          <p className="text-xs text-evara-platinum/50">
            © {new Date().getFullYear()} Evara Lux. All rights reserved.
          </p>
          <p className="text-xs tracking-widest text-evara-platinum/40 uppercase">
            Intelligent Luxury
          </p>
        </div>
      </div>
    </footer>
  );
}
