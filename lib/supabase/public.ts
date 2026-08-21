import { createClient as createSupabaseClient } from "@supabase/supabase-js";

/**
 * Public, cookie-free Supabase client for reading public data (products,
 * categories). Safe to call at build time (generateStaticParams) and in
 * any server context, since it doesn't depend on request-scoped cookies.
 * Do not use this for anything that requires the current user's session.
 */
export function createPublicClient() {
  return createSupabaseClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
