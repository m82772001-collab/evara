import Link from "next/link";
import { getCategories, getProductsByCategoryAsync } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { getCategoryTheme, DEFAULT_CATEGORY_SLUG } from "@/core/catalog/category-config";
import { getGridRecipe } from "@/core/catalog/category-layout";

export const revalidate = 60;

export default async function StorePage({
  searchParams,
}: {
  searchParams: { category?: string; filter?: string };
}) {
  const category = searchParams.category;
  const theme = getCategoryTheme(category ?? DEFAULT_CATEGORY_SLUG);
  const grid = getGridRecipe(theme.gridLayout);

  const [categories, products] = await Promise.all([
    getCategories(),
    getProductsByCategoryAsync(category),
  ]);

  return (
    <div
      className="min-h-screen transition-colors duration-700"
      style={{ backgroundColor: theme.palette.background }}
    >
      {/* Category-aware hero — atmosphere changes per category, brand stays constant */}
      <div
        className="border-b transition-colors duration-700"
        style={{ borderColor: `${theme.palette.accent}22`, backgroundColor: theme.palette.surface }}
      >
        <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
          {theme.hero.eyebrow && (
            <p
              className="text-xs uppercase"
              style={{ color: theme.palette.accent, letterSpacing: theme.typography.headingTracking }}
            >
              {theme.hero.eyebrow}
            </p>
          )}
          <h1
            className="mt-2 font-serif text-3xl sm:text-4xl"
            style={{ color: theme.palette.primaryText, letterSpacing: theme.typography.headingTracking }}
          >
            {theme.hero.headline}
          </h1>
          <p className="mt-2 max-w-xl text-sm" style={{ color: theme.palette.secondaryText }}>
            {theme.hero.subheadline}
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        {/* Filters */}
        <div className="mb-10 flex flex-wrap gap-2">
          <Link
            href="/store"
            className="rounded-full border px-4 py-1.5 text-xs tracking-wide transition"
            style={{
              borderColor: !category ? `${theme.palette.accent}66` : `${theme.palette.secondaryText}22`,
              backgroundColor: !category ? `${theme.palette.accent}14` : "transparent",
              color: !category ? theme.palette.primaryText : `${theme.palette.secondaryText}` ,
            }}
          >
            All
          </Link>
          {categories.slice(0, 10).map((cat) => (
            <Link
              key={cat.slug}
              href={`/store?category=${cat.slug}`}
              className="rounded-full border px-4 py-1.5 text-xs tracking-wide transition"
              style={{
                borderColor: category === cat.slug ? `${theme.palette.accent}66` : `${theme.palette.secondaryText}22`,
                backgroundColor: category === cat.slug ? `${theme.palette.accent}14` : "transparent",
                color: category === cat.slug ? theme.palette.primaryText : theme.palette.secondaryText,
              }}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Product grid — layout shape itself changes per category */}
        <div className={grid.container}>
          {products.map((product, index) => (
            <Link
              key={product.id}
              href={`/product/${product.slug}`}
              className={`group overflow-hidden rounded-2xl border transition-all duration-300 ${grid.cardClassAt(index)}`}
              style={{ borderColor: `${theme.palette.secondaryText}1a`, backgroundColor: theme.palette.surface }}
            >
              <div
                className="aspect-square"
                style={{
                  background: `linear-gradient(135deg, ${theme.palette.accent}33, ${theme.palette.background})`,
                }}
              />
              <div className="p-5">
                {product.featured && (
                  <span
                    className="mb-2 inline-block rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider"
                    style={{ borderColor: `${theme.palette.accent}55`, color: theme.palette.accent }}
                  >
                    Evara AI Pick
                  </span>
                )}
                <h2 className="font-medium" style={{ color: theme.palette.primaryText }}>
                  {product.name}
                </h2>
                <p className="mt-1 text-xs" style={{ color: `${theme.palette.secondaryText}` }}>
                  {product.category}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="text-sm" style={{ color: theme.palette.secondaryText }}>
                    {formatPrice(product.retailPrice)}
                  </span>
                  {product.rating && (
                    <span className="text-xs" style={{ color: theme.palette.secondaryText }}>
                      ★ {product.rating}
                    </span>
                  )}
                </div>
              </div>
            </Link>
          ))}
        </div>

        {products.length === 0 && (
          <div className="py-20 text-center" style={{ color: theme.palette.secondaryText }}>
            No products in this collection yet.
          </div>
        )}
      </div>
    </div>
  );
}
