"use client";

import { useState } from "react";
import Link from "next/link";
import { EmblemBackground } from "@/components/brand/EmblemBackground";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";
import { createClient } from "@/lib/supabase/client";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const supabase = createClient();
      const { error: resetError } = await supabase.auth.resetPasswordForEmail(
        email,
        {
          redirectTo: `${window.location.origin}/reset-password`,
        }
      );

      if (resetError) {
        setError("Unable to send reset email. Please try again.");
        setLoading(false);
        return;
      }

      setSent(true);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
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
            Reset Password
          </h1>
          <p className="mt-2 text-sm text-evara-platinum/60">
            We&apos;ll send you a secure link
          </p>
        </div>

        <div className="glass rounded-2xl p-8">
          {sent ? (
            <div className="text-center">
              <p className="text-sm text-evara-platinum">
                If an account exists for that email, a reset link has been sent.
              </p>
              <Link
                href="/login"
                className="mt-6 inline-block text-sm text-evara-champagne"
              >
                Return to login
              </Link>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {error && (
                <div className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
                  {error}
                </div>
              )}
              <div>
                <label className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                  placeholder="you@example.com"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-full bg-evara-white py-3.5 text-sm font-medium tracking-wide text-evara-black transition hover:bg-evara-silver disabled:opacity-60"
              >
                {loading ? "Sending…" : "Send Reset Link"}
              </button>
              <p className="text-center text-sm text-evara-platinum/50">
                <Link href="/login" className="hover:text-evara-white">
                  Back to login
                </Link>
              </p>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
