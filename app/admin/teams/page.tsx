"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createBrowserSupabase } from "@/lib/supabase-browser";
import { uploadImageToBucket } from "@/lib/upload-image";

type Team = {
  id: number;
  name: string;
  slug: string;
  game: string;
  game_slug: string | null;
  description: string | null;
  image: string | null;
  sort_order: number | null;
};

type Game = {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
};

export default function AdminTeamsPage() {
  const [teams, setTeams] = useState<Team[]>([]);
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [movingId, setMovingId] = useState<number | null>(null);
  const [message, setMessage] = useState("");
  const supabase = useMemo(() => createBrowserSupabase(), []);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [existingImage, setExistingImage] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [gameSlug, setGameSlug] = useState("");
  const [description, setDescription] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  async function loadData() {
    const { data: teamsData } = await supabase
      .from("teams")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true });

    const { data: gamesData } = await supabase
      .from("games")
      .select("*")
      .order("id", { ascending: true });

    setTeams((teamsData ?? []) as Team[]);
    setGames((gamesData ?? []) as Game[]);
  }

  useEffect(() => {
    void loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setExistingImage(null);
    setName("");
    setSlug("");
    setGameSlug("");
    setDescription("");
    setImageFile(null);
    setMessage("");
  }

  function startEdit(team: Team) {
    setEditingId(team.id);
    setExistingImage(team.image);
    setName(team.name);
    setSlug(team.slug);
    setGameSlug(team.game_slug ?? "");
    setDescription(team.description ?? "");
    setImageFile(null);
    setMessage(`editing ${team.name}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      let imageUrl: string | null = existingImage ?? null;

      if (imageFile) {
        imageUrl = await uploadImageToBucket(
          "team-images",
          imageFile,
          slug || "general"
        );
      }

      const selectedGame = games.find((game) => game.slug === gameSlug);

      if (isEditing && editingId !== null) {
        const { error } = await supabase
          .from("teams")
          .update({
            name,
            slug,
            game_slug: gameSlug,
            game: selectedGame?.name ?? gameSlug,
            description,
            image: imageUrl,
          })
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        setMessage("team updated successfully");
      } else {
        const nextSortOrder =
          teams.length > 0
            ? Math.max(...teams.map((team) => team.sort_order ?? 0)) + 1
            : 1;

        const { error } = await supabase.from("teams").insert({
          name,
          slug,
          game_slug: gameSlug,
          game: selectedGame?.name ?? gameSlug,
          description,
          image: imageUrl,
          sort_order: nextSortOrder,
        });

        if (error) throw new Error(error.message);

        setMessage("team added successfully");
      }

      resetForm();
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed: ${error.message}`);
      } else {
        setMessage("failed to save team");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(team: Team) {
    const confirmed = window.confirm(`delete ${team.name}?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase.from("teams").delete().eq("id", team.id);
      if (error) throw new Error(error.message);

      if (editingId === team.id) {
        resetForm();
      }

      setMessage("team deleted successfully");
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed to delete: ${error.message}`);
      } else {
        setMessage("failed to delete team");
      }
    }
  }

  async function moveTeam(id: number, direction: "up" | "down") {
    setMovingId(id);
    setMessage("");

    try {
      const ordered = [...teams].sort(
        (a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0)
      );

      const currentIndex = ordered.findIndex((item) => item.id === id);
      if (currentIndex === -1) return;

      const swapIndex = direction === "up" ? currentIndex - 1 : currentIndex + 1;
      if (swapIndex < 0 || swapIndex >= ordered.length) return;

      const currentItem = ordered[currentIndex];
      const swapItem = ordered[swapIndex];

      const currentSort = currentItem.sort_order ?? currentItem.id;
      const swapSort = swapItem.sort_order ?? swapItem.id;

      const { error: firstError } = await supabase
        .from("teams")
        .update({ sort_order: swapSort })
        .eq("id", currentItem.id);

      if (firstError) throw new Error(firstError.message);

      const { error: secondError } = await supabase
        .from("teams")
        .update({ sort_order: currentSort })
        .eq("id", swapItem.id);

      if (secondError) throw new Error(secondError.message);

      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed to move: ${error.message}`);
      } else {
        setMessage("failed to move team");
      }
    } finally {
      setMovingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-4xl font-black uppercase">admin • teams</h1>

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
            {isEditing ? "edit team" : "add team"}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="team name"
              required
            />

            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="slug"
              required
            />

            <select
              value={gameSlug}
              onChange={(e) => setGameSlug(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              required
            >
              <option value="">select game</option>
              {games.map((game) => (
                <option key={game.id} value={game.slug}>
                  {game.name}
                </option>
              ))}
            </select>

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="min-h-28 border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
              placeholder="description"
            />
          </div>

          {existingImage && !imageFile ? (
            <div className="mt-4">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/50">
                current team image
              </p>
              <img
                src={existingImage}
                alt="team"
                className="h-24 w-24 border border-white/10 object-cover"
              />
            </div>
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
              ? "update team"
              : "save team"}
          </button>
        </form>

        <div className="space-y-4">
          {teams.map((team, index) => (
            <div
              key={team.id}
              className="flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={team.image || "/images/logo/lunaris-logo.png"}
                  alt={team.name}
                  className="h-20 w-20 border border-white/10 object-cover"
                />

                <div>
                  <h3 className="text-xl font-black uppercase">{team.name}</h3>
                  <p className="mt-1 text-sm text-white/65">
                    {team.game} • {team.slug}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
                    position: {index + 1}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => moveTeam(team.id, "up")}
                  disabled={movingId === team.id || index === 0}
                  className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50 disabled:opacity-30"
                >
                  up
                </button>

                <button
                  type="button"
                  onClick={() => moveTeam(team.id, "down")}
                  disabled={movingId === team.id || index === teams.length - 1}
                  className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50 disabled:opacity-30"
                >
                  down
                </button>

                <button
                  type="button"
                  onClick={() => startEdit(team)}
                  className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50"
                >
                  edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(team)}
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