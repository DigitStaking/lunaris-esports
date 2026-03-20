"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createBrowserSupabase } from "@/lib/supabase-browser";
type Team = {
  id: number;
  name: string;
  slug: string;
};

type Game = {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
};

type Achievement = {
  id: number;
  team_slug: string;
  title: string;
  event: string | null;
  placement: string | null;
  achievement_date: string | null;
};

export default function AdminAchievementsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [achievements, setAchievements] = useState<Achievement[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
const supabase = useMemo(() => createBrowserSupabase(), []);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [teamSlug, setTeamSlug] = useState("");
  const [gameTitle, setGameTitle] = useState("");
  const [event, setEvent] = useState("");
  const [placement, setPlacement] = useState("");
  const [achievementDate, setAchievementDate] = useState("");

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  async function loadData() {
    const { data: teamsData } = await supabase
      .from("teams")
      .select("id, name, slug")
      .order("id", { ascending: true });

    const { data: gamesData } = await supabase
      .from("games")
      .select("id, name, slug, logo")
      .order("id", { ascending: true });

    const { data: achievementsData } = await supabase
      .from("achievements")
      .select("*")
      .order("achievement_date", { ascending: false });

    setTeams(teamsData ?? []);
    setGames(gamesData ?? []);
    setAchievements(achievementsData ?? []);
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setTeamSlug("");
    setGameTitle("");
    setEvent("");
    setPlacement("");
    setAchievementDate("");
    setMessage("");
  }

  function startEdit(item: Achievement) {
    setEditingId(item.id);
    setTeamSlug(item.team_slug);
    setGameTitle(item.title);
    setEvent(item.event ?? "");
    setPlacement(item.placement ?? "");
    setAchievementDate(item.achievement_date ? item.achievement_date.slice(0, 10) : "");
    setMessage(`editing ${item.title}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      if (isEditing && editingId !== null) {
        const { error } = await supabase
          .from("achievements")
          .update({
            team_slug: teamSlug,
            title: gameTitle,
            event: event || null,
            placement: placement || null,
            achievement_date: achievementDate || null,
          })
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        setMessage("achievement updated successfully");
      } else {
        const { error } = await supabase.from("achievements").insert({
          team_slug: teamSlug,
          title: gameTitle,
          event: event || null,
          placement: placement || null,
          achievement_date: achievementDate || null,
        });

        if (error) throw new Error(error.message);

        setMessage("achievement added successfully");
      }

      resetForm();
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed: ${error.message}`);
      } else {
        setMessage("failed to save achievement");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(item: Achievement) {
    const confirmed = window.confirm(`delete ${item.title} - ${item.event}?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase
        .from("achievements")
        .delete()
        .eq("id", item.id);

      if (error) throw new Error(error.message);

      if (editingId === item.id) {
        resetForm();
      }

      setMessage("achievement deleted successfully");
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed to delete: ${error.message}`);
      } else {
        setMessage("failed to delete achievement");
      }
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-4xl font-black uppercase">
            admin • achievements
          </h1>

          {isEditing ? (
            <button
              type="button"
              onClick={resetForm}
              className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50"
            >
              cancel edit
            </button>
          ) : null}
        </div>

        <form
          onSubmit={handleSubmit}
          className="mb-10 border border-white/10 bg-white/[0.03] p-6"
        >
          <h2 className="text-xl font-black uppercase">
            {isEditing ? "edit achievement" : "add achievement"}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <select
              value={teamSlug}
              onChange={(e) => setTeamSlug(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            >
              <option value="">select team</option>
              {teams.map((team) => (
                <option key={team.id} value={team.slug}>
                  {team.name}
                </option>
              ))}
            </select>

            <select
              value={gameTitle}
              onChange={(e) => setGameTitle(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            >
              <option value="">select game</option>
              {games.map((game) => (
                <option key={game.id} value={game.name}>
                  {game.name}
                </option>
              ))}
            </select>

            <input
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="tournament / event"
            />

            <input
              value={placement}
              onChange={(e) => setPlacement(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="placement (ex: 1st, 2nd, top 8)"
            />

            <input
              type="date"
              value={achievementDate}
              onChange={(e) => setAchievementDate(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
            />
          </div>

          {message ? (
            <p className="mt-4 text-sm uppercase tracking-[0.1em] text-[#D5182A]">
              {message}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={loading}
            className="mt-4 border border-[#D5182A] bg-[#D5182A] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A] disabled:opacity-50"
          >
            {loading
              ? isEditing
                ? "updating..."
                : "saving..."
              : isEditing
              ? "update achievement"
              : "save achievement"}
          </button>
        </form>

        <div className="space-y-4">
          {achievements.map((item) => (
            <div
              key={item.id}
              className="flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
            >
              <div>
                <h3 className="text-xl font-black uppercase">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-white/65">
                  {item.team_slug} • {item.event || "no event"} •{" "}
                  {item.placement || "no placement"} •{" "}
                  {item.achievement_date || "no date"}
                </p>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => startEdit(item)}
                  className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50"
                >
                  edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(item)}
                  className="border border-[#D5182A] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D5182A] transition hover:bg-[#D5182A] hover:text-white"
                >
                  delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </main>
  );
}