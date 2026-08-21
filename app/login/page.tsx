"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EmblemBackground } from "@/components/brand/EmblemBackground";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";
import { createClient } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      });

      if (authError) {
        // Generic message — do not reveal if email exists
        setError("Incorrect email or password");
        setLoading(false);
        return;
      }

      router.push("/");
      router.refresh();
    } catch {
      setError("Something went wrong. Please try again.");
      setLoading(false);
    }
  }

  return (
    <div className="relative flex min-h-[calc(100vh-4rem)] items-center justify-center overflow-hidden bg-evara-black px-4 py-16">
      <EmblemBackground opacity={0.07} />

      <div className="relative z-10 w-full max-w-md">
        <div className="mb-8 flex flex-col items-center">
          <EvaraEmblem size={64} priority />
          <h1 className="mt-6 font-serif text-2xl tracking-wide text-evara-white">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-evara-platinum/60">
            Sign in to your Evara account
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="glass rounded-2xl p-8"
        >
          {error && (
            <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase"
              >
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="you@example.com"
                autoComplete="email"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="••••••••"
                autoComplete="current-password"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-evara-platinum/70">
                <input
                  type="checkbox"
                  checked={remember}
                  onChange={(e) => setRemember(e.target.checked)}
                  className="rounded border-white/20 bg-transparent"
                />
                Remember me
              </label>
              <Link
                href="/forgot-password"
                className="text-evara-platinum/70 transition hover:text-evara-white"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-full bg-evara-white py-3.5 text-sm font-medium tracking-wide text-evara-black transition hover:bg-evara-silver disabled:opacity-60"
            >
              {loading ? "Signing in…" : "Login"}
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-evara-platinum/50">
            Don&apos;t have an account?{" "}
            <Link
              href="/signup"
              className="text-evara-platinum transition hover:text-evara-white"
            >
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
