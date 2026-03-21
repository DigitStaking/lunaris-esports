"use client";

import { useEffect, useMemo, useState } from "react";
import Navbar from "@/components/navbar";
import { createBrowserSupabase } from "@/lib/supabase-browser";

type StatsForm = {
  id?: number;
  total_events_organized: string;
  total_players_reached: string;
  total_instagram_followers: string;
  total_discord_members: string;
  total_monthly_views: string;
};

const initialForm: StatsForm = {
  total_events_organized: "",
  total_players_reached: "",
  total_instagram_followers: "",
  total_discord_members: "",
  total_monthly_views: "",
};

export default function AdminStatsPage() {
  const supabase = useMemo(() => createBrowserSupabase(), []);
  const [form, setForm] = useState<StatsForm>(initialForm);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    void loadStats();
  }, []);

  async function loadStats() {
    setLoading(true);
    setError("");
    setSuccess("");

    const { data, error } = await supabase
      .from("site_stats")
      .select("*")
      .limit(1)
      .single();

    if (error) {
      setError(error.message);
      setLoading(false);
      return;
    }

    setForm({
      id: data.id,
      total_events_organized: String(data.total_events_organized ?? ""),
      total_players_reached: String(data.total_players_reached ?? ""),
      total_instagram_followers: data.total_instagram_followers ?? "",
      total_discord_members: data.total_discord_members ?? "",
      total_monthly_views: data.total_monthly_views ?? "",
    });

    setLoading(false);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    setError("");
    setSuccess("");

    try {
      const payload = {
        total_events_organized: Number(form.total_events_organized) || 0,
        total_players_reached: Number(form.total_players_reached) || 0,
        total_instagram_followers: form.total_instagram_followers,
        total_discord_members: form.total_discord_members,
        total_monthly_views: form.total_monthly_views,
      };

      if (form.id) {
        const { error } = await supabase
          .from("site_stats")
          .update(payload)
          .eq("id", form.id);

        if (error) throw new Error(error.message);
      } else {
        const { error } = await supabase.from("site_stats").insert(payload);

        if (error) throw new Error(error.message);
      }

      setSuccess("stats updated successfully");
      await loadStats();
    } catch (err: any) {
      setError(err.message || "failed to save stats");
    } finally {
      setSaving(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-10 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <h1 className="text-4xl font-black uppercase sm:text-5xl">
            Admin • Stats
          </h1>
        </div>
      </section>

      <section className="px-6 py-8 lg:px-12">
        <div className="mx-auto max-w-4xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <h2 className="mb-6 text-2xl font-black uppercase">
            Website Stats
          </h2>

          {loading ? (
            <p className="text-white/60">loading stats...</p>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="number"
                  placeholder="events organized"
                  value={form.total_events_organized}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      total_events_organized: e.target.value,
                    }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />

                <input
                  type="number"
                  placeholder="players reached"
                  value={form.total_players_reached}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      total_players_reached: e.target.value,
                    }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="instagram followers (example: 32K+)"
                  value={form.total_instagram_followers}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      total_instagram_followers: e.target.value,
                    }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />

                <input
                  type="text"
                  placeholder="discord members (example: 3.3K+)"
                  value={form.total_discord_members}
                  onChange={(e) =>
                    setForm((prev) => ({
                      ...prev,
                      total_discord_members: e.target.value,
                    }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />
              </div>

              <input
                type="text"
                placeholder="monthly views (example: 4M+)"
                value={form.total_monthly_views}
                onChange={(e) =>
                  setForm((prev) => ({
                    ...prev,
                    total_monthly_views: e.target.value,
                  }))
                }
                className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
              />

              {error ? <p className="text-sm text-red-500">{error}</p> : null}
              {success ? (
                <p className="text-sm text-green-400">{success}</p>
              ) : null}

              <button
                type="submit"
                disabled={saving}
                className="bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {saving ? "saving..." : "save stats"}
              </button>
            </form>
          )}
        </div>
      </section>
    </main>
  );
}