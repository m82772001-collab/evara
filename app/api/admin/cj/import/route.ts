import { NextRequest, NextResponse } from "next/server";
import { cjClient } from "@/integrations/cj/client";
import { createAdminClient } from "@/lib/supabase/admin";

/**
 * POST /api/admin/cj/import
 * Body: { pid: string, categorySlug: string, slug?: string, markupPercent?: number }
 *
 * Pulls a product from CJ by its CJ product id (pid), maps it into the
 * evara_products shape, and upserts it. Supplier cost is never stored —
 * only the marked-up retail price is written.
 *
 * TODO: gate this behind real admin auth (currently protected only by
 * requiring the request to know the shared secret below). Wire up
 * proper Supabase-role-based admin check before going live.
 */
export async function POST(req: NextRequest) {
  const adminSecret = req.headers.get("x-admin-secret");
  if (!process.env.ADMIN_IMPORT_SECRET || adminSecret !== process.env.ADMIN_IMPORT_SECRET) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  if (!cjClient.isConfigured()) {
    return NextResponse.json({ error: "CJ integration not configured" }, { status: 500 });
  }

  const body = await req.json().catch(() => null);
  const pid = body?.pid as string | undefined;
  const categorySlug = body?.categorySlug as string | undefined;
  const markupPercent = Number(body?.markupPercent ?? 40); // default 40% markup over CJ cost

  if (!pid || !categorySlug) {
    return NextResponse.json({ error: "pid and categorySlug are required" }, { status: 400 });
  }

  let cjProduct;
  try {
    cjProduct = await cjClient.getProduct(pid);
  } catch (err) {
    return NextResponse.json({ error: `CJ fetch failed: ${(err as Error).message}` }, { status: 502 });
  }

  if (!cjProduct) {
    return NextResponse.json({ error: "Product not found on CJ" }, { status: 404 });
  }

  const costPrice = Number(cjProduct.sellPrice ?? cjProduct.productPrice ?? 0);
  const retailPrice = Math.round(costPrice * (1 + markupPercent / 100) * 100) / 100;
  const slug = (body?.slug as string) || slugify(cjProduct.productNameEn ?? cjProduct.productName ?? pid);
  const images: string[] = Array.isArray(cjProduct.productImageSet) ? cjProduct.productImageSet : [];

  const admin = createAdminClient();
  const { data, error } = await admin
    .from("evara_products")
    .upsert(
      {
        slug,
        name: cjProduct.productNameEn ?? cjProduct.productName,
        short_description: (cjProduct.productNameEn ?? "").slice(0, 140),
        description: cjProduct.description ?? "",
        retail_price: retailPrice,
        currency: "USD",
        category_slug: categorySlug,
        inventory_status: "in_stock",
        images,
        cj_pid: pid,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "slug" }
    )
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ product: data });
}

function slugify(input: string): string {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")
    .slice(0, 80);
}
