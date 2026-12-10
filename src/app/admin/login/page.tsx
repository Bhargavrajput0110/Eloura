"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("admin@eloura.com");
  const [password, setPassword] = useState("eloura2026");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || "Invalid credentials");
        setLoading(false);
        return;
      }
      router.push("/admin");
      router.refresh();
    } catch {
      setError("Unable to reach server.");
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-espresso text-cream flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-cream text-espresso p-9 sm:p-11 border border-cream/20">
        <Link
          href="/"
          className="inline-block text-[10px] uppercase tracking-[0.26em] text-taupe hover:text-terracotta mb-8 transition"
        >
          ← Return to Site
        </Link>

        <div className="mb-8 pb-6 border-b border-espresso/12">
          <p className="font-display text-3xl tracking-[0.3em] text-espresso">ELOURA</p>
          <p className="text-[10px] uppercase tracking-[0.26em] text-terracotta mt-2">
            Desk · Orders · Events · CMS
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
              Email
            </label>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm focus:outline-none focus:border-terracotta"
            />
          </div>
          <div>
            <label className="block text-[10px] uppercase tracking-[0.22em] text-taupe mb-1.5">
              Password
            </label>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-transparent border-b border-espresso/25 py-2 text-sm focus:outline-none focus:border-terracotta"
            />
          </div>

          {error && (
            <p className="text-xs text-terracotta border-l-2 border-terracotta pl-3 py-1">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-terracotta hover:bg-terracotta-deep disabled:opacity-50 text-cream py-4 text-[11px] uppercase tracking-[0.24em] font-medium transition"
          >
            {loading ? "Signing In..." : "Sign In"}
          </button>
        </form>

        <p className="mt-8 pt-5 border-t border-espresso/10 text-[11px] text-taupe text-center">
          Local admin: <strong className="text-espresso">admin@eloura.com</strong> /{" "}
          <strong className="text-espresso">eloura2026</strong>
        </p>
      </div>
    </div>
  );
}
