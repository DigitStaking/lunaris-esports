"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createBrowserSupabase } from "@/lib/supabase-browser";import { uploadImageToBucket } from "@/lib/upload-image";

type Game = {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
};

export default function AdminGamesPage() {
  const [games, setGames] = useState<Game[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
const supabase = useMemo(() => createBrowserSupabase(), []);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [existingLogo, setExistingLogo] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [logoFile, setLogoFile] = useState<File | null>(null);

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  async function loadData() {
    const { data } = await supabase
      .from("games")
      .select("*")
      .order("id", { ascending: true });

    setGames(data ?? []);
  }

  useEffect(() => {
    loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setExistingLogo(null);
    setName("");
    setSlug("");
    setLogoFile(null);
    setMessage("");
  }

  function startEdit(game: Game) {
    setEditingId(game.id);
    setExistingLogo(game.logo);
    setName(game.name);
    setSlug(game.slug);
    setLogoFile(null);
    setMessage(`editing ${game.name}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      let logoUrl: string | null = existingLogo ?? null;

      if (logoFile) {
        logoUrl = await uploadImageToBucket(
          "game-logos",
          logoFile,
          slug || "general"
        );
      }

      if (isEditing && editingId !== null) {
        const { error } = await supabase
          .from("games")
          .update({
            name,
            slug,
            logo: logoUrl,
          })
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        setMessage("game updated successfully");
      } else {
        const { error } = await supabase.from("games").insert({
          name,
          slug,
          logo: logoUrl,
        });

        if (error) throw new Error(error.message);

        setMessage("game added successfully");
      }

      resetForm();
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed: ${error.message}`);
      } else {
        setMessage("failed to save game");
      }
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(game: Game) {
    const confirmed = window.confirm(`delete ${game.name}?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase.from("games").delete().eq("id", game.id);
      if (error) throw new Error(error.message);

      if (editingId === game.id) {
        resetForm();
      }

      setMessage("game deleted successfully");
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      if (error instanceof Error) {
        setMessage(`failed to delete: ${error.message}`);
      } else {
        setMessage("failed to delete game");
      }
    }
  }

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-4xl font-black uppercase">admin • games</h1>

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
            {isEditing ? "edit game" : "add game"}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="game name"
              required
            />

            <input
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="slug"
              required
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setLogoFile(e.target.files?.[0] ?? null)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
            />
          </div>

          {existingLogo && !logoFile ? (
            <div className="mt-4">
              <p className="mb-2 text-xs uppercase tracking-[0.2em] text-white/50">
                current logo
              </p>
              <img
                src={existingLogo}
                alt="game logo"
                className="h-24 w-24 border border-white/10 object-contain bg-black"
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
              ? "update game"
              : "save game"}
          </button>
        </form>

        <div className="space-y-4">
          {games.map((game) => (
            <div
              key={game.id}
              className="flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
            >
              <div className="flex items-center gap-4">
                <img
                  src={game.logo || "/images/logo/lunaris-logo.png"}
                  alt={game.name}
                  className="h-20 w-20 border border-white/10 object-contain bg-black"
                />

                <div>
                  <h3 className="text-xl font-black uppercase">{game.name}</h3>
                  <p className="mt-1 text-sm text-white/65">{game.slug}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  type="button"
                  onClick={() => startEdit(game)}
                  className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50"
                >
                  edit
                </button>

                <button
                  type="button"
                  onClick={() => handleDelete(game)}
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