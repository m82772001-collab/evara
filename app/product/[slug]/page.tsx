import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductBySlugAsync, getAllProducts } from "@/lib/products";
import { formatPrice } from "@/lib/utils";
import { BuyButton } from "@/components/product/BuyButton";

export const revalidate = 60;

export async function generateStaticParams() {
  const products = await getAllProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export default async function ProductPage({
  params,
}: {
  params: { slug: string };
}) {
  const product = await getProductBySlugAsync(params.slug);
  if (!product) notFound();

  const allProducts = await getAllProducts();
  const related = allProducts
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-evara-black">
      <div className="mx-auto max-w-7xl px-6 py-10 lg:px-8 lg:py-14">
        {/* Breadcrumb */}
        <nav className="mb-10 text-[12px] tracking-wide text-evara-platinum/45">
          <Link href="/store" className="transition hover:text-evara-platinum">
            Store
          </Link>
          <span className="mx-2.5 opacity-40">/</span>
          <Link
            href={`/store?category=${product.categorySlug}`}
            className="transition hover:text-evara-platinum"
          >
            {product.category}
          </Link>
          <span className="mx-2.5 opacity-40">/</span>
          <span className="text-evara-platinum/75">{product.name}</span>
        </nav>

        <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
          {/* Gallery */}
          <div className="space-y-4">
            <div className="relative aspect-square overflow-hidden rounded-2xl border border-white/[0.05] bg-gradient-to-br from-[#1c1c1e] via-evara-titanium to-evara-black shadow-luxury">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_35%_25%,rgba(200,200,200,0.07),transparent_55%)]" />
            </div>
            <div className="grid grid-cols-4 gap-3">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl border border-white/[0.05] bg-evara-obsidian transition hover:border-evara-platinum/20"
                />
              ))}
            </div>

            {/* 3D Viewer ready */}
            <div className="rounded-xl border border-dashed border-white/[0.08] bg-evara-obsidian/40 px-6 py-7 text-center">
              <p className="text-[11px] tracking-[0.25em] text-evara-platinum/40 uppercase">
                Experience Product
              </p>
              <p className="mt-2 text-xs text-evara-platinum/30">
                Rotate · Zoom · Explore — GLB-ready architecture
              </p>
            </div>
          </div>

          {/* Information */}
          <div className="lg:pt-2">
            {product.featured && (
              <span className="mb-5 inline-block rounded-full border border-evara-champagne/30 px-3.5 py-1 text-[10px] tracking-[0.14em] text-evara-champagne uppercase">
                Evara AI Recommendation
              </span>
            )}

            <h1 className="font-serif text-3xl tracking-wide text-evara-white md:text-4xl lg:text-[2.75rem] lg:leading-tight">
              {product.name}
            </h1>

            {product.rating && (
              <p className="mt-3 text-sm text-evara-platinum/60">
                <span className="text-evara-champagne">★</span> {product.rating}
                <span className="mx-1.5 opacity-40">·</span>
                {product.reviewCount} reviews
              </p>
            )}

            <p className="mt-6 text-2xl tracking-wide text-evara-white">
              {formatPrice(product.retailPrice)}
              {product.compareAtPrice && (
                <span className="ml-3 text-base text-evara-platinum/35 line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </p>

            <p className="mt-7 text-[15px] leading-relaxed text-evara-platinum/80">
              {product.shortDescription}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-evara-platinum/55">
              {product.description}
            </p>

            {/* Why Evara selected */}
            <div className="mt-8 rounded-xl border border-white/[0.05] bg-evara-obsidian/50 p-5">
              <p className="text-[11px] tracking-[0.2em] text-evara-champagne uppercase">
                Why Evara Selected This
              </p>
              <p className="mt-2 text-sm leading-relaxed text-evara-platinum/65">
                Evaluated by Evara Intelligence for craftsmanship, design integrity,
                and lasting relevance.
              </p>
            </div>

            {product.features && (
              <ul className="mt-9 space-y-3">
                {product.features.map((f) => (
                  <li
                    key={f}
                    className="flex items-start gap-3 text-sm text-evara-platinum/80"
                  >
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-evara-champagne" />
                    {f}
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-11">
              <BuyButton
                productId={product.id}
                productName={product.name}
                price={product.retailPrice}
              />
            </div>

            {product.shippingInformation && (
              <p className="mt-6 text-xs tracking-wide text-evara-platinum/40">
                {product.shippingInformation}
              </p>
            )}
          </div>
        </div>

        {/* Specifications */}
        {product.specifications && (
          <div className="mt-20 border-t border-white/[0.04] pt-14">
            <h2 className="font-serif text-xl text-evara-white">Specifications</h2>
            <dl className="mt-8 grid gap-0 sm:grid-cols-2">
              {Object.entries(product.specifications).map(([key, value]) => (
                <div
                  key={key}
                  className="flex justify-between border-b border-white/[0.04] py-4"
                >
                  <dt className="text-sm text-evara-platinum/50">{key}</dt>
                  <dd className="text-sm text-evara-white">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        )}

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-20 border-t border-white/[0.04] pt-14">
            <h2 className="font-serif text-xl text-evara-white">
              You May Also Like
            </h2>
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((p) => (
                <Link
                  key={p.id}
                  href={`/product/${p.slug}`}
                  className="group overflow-hidden rounded-xl border border-white/[0.05] bg-evara-obsidian transition hover:border-evara-platinum/15"
                >
                  <div className="aspect-square bg-gradient-to-br from-[#1a1a1c] to-evara-black" />
                  <div className="p-4">
                    <h3 className="text-sm text-evara-white group-hover:text-evara-silver">
                      {p.name}
                    </h3>
                    <p className="mt-1.5 text-sm text-evara-platinum">
                      {formatPrice(p.retailPrice)}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
