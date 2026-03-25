"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { createBrowserSupabase } from "@/lib/supabase-browser";
import { useMemo } from "react";

export default function AdminLoginPage() {
  const router = useRouter();
  const supabase = useMemo(() => createBrowserSupabase(), []);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError("invalid login credentials");
      setLoading(false);
      return;
    }

    router.replace("/admin");
    router.refresh();
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#0A0B0C] px-6 text-[#F5F5F5]">
      <div className="w-full max-w-md border border-white/10 bg-white/[0.03] p-8">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
          restricted access
        </p>
        <h1 className="text-3xl font-black uppercase">admin login</h1>
        <p className="mt-3 text-sm text-white/65">
          enter your admin email and password to access the dashboard.
        </p>

        <form onSubmit={handleLogin} className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="admin email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white outline-none"
            required
          />

          <input
            type="password"
            placeholder="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white outline-none"
            required
          />

          {error ? (
            <p className="text-sm uppercase tracking-[0.1em] text-[#D5182A]">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="w-full border border-[#D5182A] bg-[#D5182A] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A] disabled:opacity-50"
          >
            {loading ? "signing in..." : "login"}
          </button>
        </form>
      </div>
    </main>
  );
}