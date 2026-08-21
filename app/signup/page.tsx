"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { EmblemBackground } from "@/components/brand/EmblemBackground";
import { EvaraEmblem } from "@/components/brand/EvaraEmblem";
import { createClient } from "@/lib/supabase/client";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [referral, setReferral] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();
      const { error: authError } = await supabase.auth.signUp({
        email,
        password,
        options: {
          data: {
            full_name: fullName,
            referral_code: referral || null,
          },
        },
      });

      if (authError) {
        setError(authError.message || "Unable to create account");
        setLoading(false);
        return;
      }

      router.push("/login?registered=1");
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
            Create Your Evara Account
          </h1>
          <p className="mt-2 text-sm text-evara-platinum/60">
            Join the future of luxury commerce
          </p>
        </div>

        <form onSubmit={handleSubmit} className="glass rounded-2xl p-8">
          {error && (
            <div className="mb-5 rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase">
                Full Name
              </label>
              <input
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="Your name"
              />
            </div>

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
                autoComplete="email"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase">
                Password
              </label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="Min. 8 characters"
                autoComplete="new-password"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase">
                Confirm Password
              </label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="Confirm password"
                autoComplete="new-password"
              />
            </div>

            <div>
              <label className="mb-1.5 block text-xs tracking-wide text-evara-platinum uppercase">
                Referral Code <span className="normal-case opacity-50">(optional)</span>
              </label>
              <input
                type="text"
                value={referral}
                onChange={(e) => setReferral(e.target.value)}
                className="w-full rounded-lg border border-white/10 bg-evara-black/50 px-4 py-3 text-sm text-evara-white outline-none transition focus:border-evara-platinum/40"
                placeholder="Optional"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="mt-2 w-full rounded-full bg-evara-white py-3.5 text-sm font-medium tracking-wide text-evara-black transition hover:bg-evara-silver disabled:opacity-60"
            >
              {loading ? "Creating account…" : "Create Account"}
            </button>
          </div>

          <p className="mt-6 text-center text-sm text-evara-platinum/50">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-evara-platinum transition hover:text-evara-white"
            >
              Sign in
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
}
