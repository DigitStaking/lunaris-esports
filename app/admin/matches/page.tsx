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
};

type Match = {
  id: number;
  team_slug: string;
  opponent: string | null;
  event: string | null;
  game: string | null;
  match_date: string | null;
  status: string | null;
  score: string | null;
  result: string | null;
  placement: string | null;
  add_to_achievement?: boolean | null;
  created_at?: string | null;
};

function formatDate(dateString: string | null) {
  if (!dateString) return "no date";
  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export default function AdminMatchesPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [matches, setMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
const supabase = useMemo(() => createBrowserSupabase(), []);
  const [editingId, setEditingId] = useState<number | null>(null);

  const [entryType, setEntryType] = useState<"tournament" | "match">("tournament");
  const [teamSlug, setTeamSlug] = useState("");
  const [opponent, setOpponent] = useState("");
  const [event, setEvent] = useState("");
  const [game, setGame] = useState("");
  const [matchDate, setMatchDate] = useState("");
  const [status, setStatus] = useState("upcoming");
  const [score, setScore] = useState("");
  const [result, setResult] = useState("");
  const [placement, setPlacement] = useState("");
  const [addToAchievement, setAddToAchievement] = useState(false);

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  async function loadData() {
    const { data: teamsData } = await supabase
      .from("teams")
      .select("id, name, slug")
      .order("id", { ascending: true });

    const { data: gamesData } = await supabase
      .from("games")
      .select("id, name, slug")
      .order("id", { ascending: true });

    const { data: matchesData } = await supabase
      .from("matches")
      .select("*")
      .order("created_at", { ascending: false });

    setTeams(teamsData ?? []);
    setGames(gamesData ?? []);
    setMatches(matchesData ?? []);
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setEntryType("tournament");
    setTeamSlug("");
    setOpponent("");
    setEvent("");
    setGame("");
    setMatchDate("");
    setStatus("upcoming");
    setScore("");
    setResult("");
    setPlacement("");
    setAddToAchievement(false);
    setMessage("");
  }

  function startEdit(item: Match) {
    setEditingId(item.id);
    setEntryType(item.opponent ? "match" : "tournament");
    setTeamSlug(item.team_slug);
    setOpponent(item.opponent ?? "");
    setEvent(item.event ?? "");
    setGame(item.game ?? "");
    setMatchDate(item.match_date ? item.match_date.slice(0, 10) : "");
    setStatus(item.status ?? "upcoming");
    setScore(item.score ?? "");
    setResult(item.result ?? "");
    setPlacement(item.placement ?? "");
    setAddToAchievement(Boolean(item.add_to_achievement));
    setMessage(`editing ${item.event ?? "entry"}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function maybeCreateAchievement() {
    if (!addToAchievement) return;
    if (status !== "past") return;
    if (!placement || !game || !event || !matchDate || !teamSlug) return;

    const { error } = await supabase.from("achievements").insert({
      team_slug: teamSlug,
      title: game,
      event,
      placement,
      achievement_date: matchDate,
    });

    if (error) throw new Error(error.message);
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const payload = {
        team_slug: teamSlug,
        opponent: entryType === "match" ? opponent || null : null,
        event: event || null,
        game: game || null,
        match_date: matchDate || null,
        status,
        score: entryType === "match" ? score || null : null,
        result: status === "past" && entryType === "match" ? result || null : null,
        placement: status === "past" ? placement || null : null,
        add_to_achievement:
          status === "past" && !!placement ? addToAchievement : false,
      };

      if (isEditing && editingId !== null) {
        const { error } = await supabase
          .from("matches")
          .update(payload)
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        await maybeCreateAchievement();
        setMessage("entry updated successfully");
      } else {
        const { error } = await supabase.from("matches").insert(payload);

        if (error) throw new Error(error.message);

        await maybeCreateAchievement();
        setMessage("entry added successfully");
      }

      resetForm();
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed: ${error.message}`);
      } else {
        setMessage("failed to save entry");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(item: Match) {
    const confirmed = window.confirm(`delete ${item.event || "this entry"}?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase.from("matches").delete().eq("id", item.id);
      if (error) throw new Error(error.message);

      if (editingId === item.id) {
        resetForm();
      }

      setMessage("entry deleted successfully");
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed to delete: ${error.message}`);
      } else {
        setMessage("failed to delete entry");
      }
    }
  }

  const filteredMatches = useMemo(() => {
  const q = search.trim().toLowerCase();

  const list = matches.filter((item) => {
    if (!q) return true;

    return (
      item.event?.toLowerCase().includes(q) ||
      item.team_slug?.toLowerCase().includes(q) ||
      item.game?.toLowerCase().includes(q) ||
      item.opponent?.toLowerCase().includes(q) ||
      item.status?.toLowerCase().includes(q) ||
      item.result?.toLowerCase().includes(q) ||
      item.placement?.toLowerCase().includes(q) ||
      item.match_date?.toLowerCase().includes(q)
    );
  });

  return [...list].sort((a, b) => {
    const aCreated = a.created_at ? new Date(a.created_at).getTime() : 0;
    const bCreated = b.created_at ? new Date(b.created_at).getTime() : 0;
    return bCreated - aCreated;
  });
}, [matches, search]);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-4xl font-black uppercase">admin • matches</h1>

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
            {isEditing ? "edit entry" : "add entry"}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <select
              value={entryType}
              onChange={(e) =>
                setEntryType(e.target.value as "tournament" | "match")
              }
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
            >
              <option value="tournament">tournament entry</option>
              <option value="match">single match</option>
            </select>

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

            <input
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="tournament name"
              required
            />

            <select
              value={game}
              onChange={(e) => setGame(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            >
              <option value="">select game</option>
              {games.map((g) => (
                <option key={g.id} value={g.name}>
                  {g.name}
                </option>
              ))}
            </select>

            <input
              type="date"
              value={matchDate}
              onChange={(e) => setMatchDate(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            >
              <option value="upcoming">upcoming</option>
              <option value="past">past</option>
            </select>

            {entryType === "match" ? (
              <>
                <input
                  value={opponent}
                  onChange={(e) => setOpponent(e.target.value)}
                  className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
                  placeholder="opponent"
                />

                <input
                  value={score}
                  onChange={(e) => setScore(e.target.value)}
                  className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
                  placeholder="score (ex: 2-1)"
                />
              </>
            ) : (
              <div className="md:col-span-2 rounded border border-dashed border-white/10 px-4 py-3 text-sm text-white/40">
                opponent and score are hidden in tournament mode
              </div>
            )}

            {status === "past" ? (
              <>
                {entryType === "match" ? (
                  <input
                    value={result}
                    onChange={(e) => setResult(e.target.value)}
                    className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
                    placeholder="result (ex: win / loss / qualified)"
                  />
                ) : (
                  <div className="rounded border border-dashed border-white/10 px-4 py-3 text-sm text-white/40">
                    tournament mode: only placement is needed
                  </div>
                )}

                <input
                  value={placement}
                  onChange={(e) => setPlacement(e.target.value)}
                  className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
                  placeholder="placement (ex: 1st, top 8)"
                />
              </>
            ) : (
              <div className="md:col-span-2 rounded border border-dashed border-white/10 px-4 py-3 text-sm text-white/40">
                change status to past to add result or placement
              </div>
            )}
          </div>

          {status === "past" && placement ? (
            <label className="mt-4 flex items-center gap-3 text-sm uppercase tracking-[0.15em] text-white/75">
              <input
                type="checkbox"
                checked={addToAchievement}
                onChange={(e) => setAddToAchievement(e.target.checked)}
              />
              also add this result to achievements
            </label>
          ) : null}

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
              ? "update entry"
              : "save entry"}
          </button>
        </form>

        <div className="mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white outline-none placeholder:text-white/35"
            placeholder="search by tournament, team, game, opponent, status..."
          />
        </div>

        <div className="space-y-4">
          {filteredMatches.length ? (
            filteredMatches.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-xl font-black uppercase">{item.event}</h3>
                  <p className="mt-1 text-sm text-white/65">
                    {item.team_slug} • {item.game || "-"} • {item.status} •{" "}
                    {formatDate(item.match_date)}
                    {item.opponent ? ` • vs ${item.opponent}` : ""}
                    {item.score ? ` • ${item.score}` : ""}
                    {item.result ? ` • ${item.result}` : ""}
                    {item.placement ? ` • ${item.placement}` : ""}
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
            ))
          ) : (
            <div className="py-10 text-center text-white/50">
              no entries found
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}