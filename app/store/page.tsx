import Link from "next/link";
import { getCategories, getProductsByCategoryAsync } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export const revalidate = 60;

export default async function StorePage({
  searchParams,
}: {
  searchParams: { category?: string; filter?: string };
}) {
  const category = searchParams.category;
  const [categories, products] = await Promise.all([
    getCategories(),
    getProductsByCategoryAsync(category),
  ]);

  return (
    <div className="min-h-screen bg-evara-black">
      <div className="border-b border-white/5 bg-evara-obsidian">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
          <p className="text-xs tracking-[0.3em] text-evara-platinum uppercase">
            Evara Collection
          </p>
          <h1 className="mt-2 font-serif text-3xl tracking-wide text-evara-white sm:text-4xl">
            Store
          </h1>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          <Link
            href="/store"
            className={`rounded-full border px-4 py-1.5 text-xs tracking-wide transition ${
              !category
                ? "border-evara-platinum/40 bg-evara-white/5 text-evara-white"
                : "border-white/10 text-evara-platinum/70 hover:border-white/20"
            }`}
          >
            All
          </Link>
          {categories.slice(0, 8).map((cat) => (
            <Link
              key={cat.slug}
              href={`/store?category=${cat.slug}`}
              className={`rounded-full border px-4 py-1.5 text-xs tracking-wide transition ${
                category === cat.slug
                  ? "border-evara-platinum/40 bg-evara-white/5 text-evara-white"
                  : "border-white/10 text-evara-platinum/70 hover:border-white/20"
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Product grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((product) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className="group overflow-hidden rounded-2xl border border-white/5 bg-evara-obsidian transition-all duration-300 hover:border-evara-platinum/20"
            >
              <div className="aspect-square bg-gradient-to-br from-evara-titanium to-evara-black" />
              <div className="p-5">
                {product.featured && (
                  <span className="mb-2 inline-block rounded-full border border-evara-champagne/30 px-2.5 py-0.5 text-[10px] tracking-wider text-evara-champagne uppercase">
                    Evara AI Pick
                  </span>
                )}
                <h2 className="font-medium text-evara-white group-hover:text-evara-silver">
                  {product.name}
                </h2>
                <p className="mt-1 text-xs text-evara-platinum/50">
                  {product.category}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm text-evara-platinum">
                    {formatPrice(product.retailPrice)}
                  </span>
                  {product.rating && (
                    <span className="text-xs text-evara-platinum/60">
                      ★ {product.rating}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 && (
          <div className="py-20 text-center text-evara-platinum/50">
            No products in this collection yet.
          </div>
        )}
      </div>
    </div>
  );
}
