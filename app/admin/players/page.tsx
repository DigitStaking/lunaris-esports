"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import { createBrowserSupabase } from "@/lib/supabase-browser";

type Team = {
  id: number;
  name: string;
  slug: string;
};

type Player = {
  id: number;
  nickname: string;
  country: string | null;
  teamSlug: string;
  image: string | null;
  twitter: string | null;
  instagram: string | null;
  twitch: string | null;
  tiktok: string | null;
  role: string | null;
};

type FormState = {
  nickname: string;
  country: string;
  teamSlug: string;
  twitter: string;
  instagram: string;
  twitch: string;
  tiktok: string;
  role: string;
};

const initialForm: FormState = {
  nickname: "",
  country: "",
  teamSlug: "",
  twitter: "",
  instagram: "",
  twitch: "",
  tiktok: "",
  role: "",
};

export default function AdminPlayersPage() {
  const supabase = useMemo(() => createBrowserSupabase(), []);
  const [players, setPlayers] = useState<Player[]>([]);
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState<number | null>(null);
  const [editingPlayer, setEditingPlayer] = useState<Player | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [form, setForm] = useState<FormState>(initialForm);
  const [error, setError] = useState("");

  useEffect(() => {
    void loadData();
  }, []);

  async function loadData() {
    setLoading(true);
    setError("");

    const [
      { data: playersData, error: playersError },
      { data: teamsData, error: teamsError },
    ] = await Promise.all([
      supabase.from("players").select("*").order("id", { ascending: false }),
      supabase
        .from("teams")
        .select("id,name,slug")
        .order("id", { ascending: true }),
    ]);

    if (playersError) setError(playersError.message);
    if (teamsError) setError(teamsError.message);

    const mappedPlayers: Player[] = (playersData ?? []).map((item: any) => ({
      id: item.id,
      nickname: item.nickname ?? "",
      country: item.country ?? "",
      teamSlug: item.teamSlug ?? item.team_slug ?? "",
      image: item.image ?? null,
      twitter: item.twitter ?? null,
      instagram: item.instagram ?? null,
      twitch: item.twitch ?? null,
      tiktok: item.tiktok ?? null,
      role: item.role ?? "player",
    }));

    const mappedTeams: Team[] = (teamsData ?? []).map((item: any) => ({
      id: item.id,
      name: item.name,
      slug: item.slug,
    }));

    setPlayers(mappedPlayers);
    setTeams(mappedTeams);
    setLoading(false);
  }

  function startEdit(player: Player) {
    setEditingPlayer(player);
    setForm({
      nickname: player.nickname ?? "",
      country: player.country ?? "",
      teamSlug: player.teamSlug ?? "",
      twitter: player.twitter ?? "",
      instagram: player.instagram ?? "",
      twitch: player.twitch ?? "",
      tiktok: player.tiktok ?? "",
      role: player.role ?? "player",
    });
    setImageFile(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startAddNew() {
    setEditingPlayer(null);
    setForm(initialForm);
    setImageFile(null);
    setError("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function cancelEdit() {
    setEditingPlayer(null);
    setForm(initialForm);
    setImageFile(null);
    setError("");
  }

  async function uploadPlayerImage(file: File) {
    const fileExt = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${fileExt}`;
    const filePath = `players/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("player-images")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = supabase.storage
      .from("player-images")
      .getPublicUrl(filePath);

    return data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    setSaving(true);
    setError("");

    try {
      let imageUrl: string | null = editingPlayer?.image ?? null;

      if (imageFile) {
        imageUrl = await uploadPlayerImage(imageFile);
      }

      const payload = {
        nickname: form.nickname,
        country: form.country || null,
        team_slug: form.teamSlug,
        image: imageUrl,
        twitter: form.twitter || null,
        instagram: form.instagram || null,
        twitch: form.twitch || null,
        tiktok: form.tiktok || null,
        role: form.role || null,
      };

      if (editingPlayer) {
        const { error: updateError } = await supabase
          .from("players")
          .update(payload)
          .eq("id", editingPlayer.id);

        if (updateError) throw new Error(updateError.message);
      } else {
        const { error: insertError } = await supabase
          .from("players")
          .insert(payload);

        if (insertError) throw new Error(insertError.message);
      }

      await loadData();
      cancelEdit();
    } catch (err: any) {
      setError(err.message || "Failed to save player.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(player: Player) {
    const confirmed = window.confirm(
      `Delete ${player.nickname}? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(player.id);
    setError("");

    try {
      const { error: deleteError } = await supabase
        .from("players")
        .delete()
        .eq("id", player.id);

      if (deleteError) throw new Error(deleteError.message);

      if (editingPlayer?.id === player.id) {
        cancelEdit();
      }

      await loadData();
    } catch (err: any) {
      setError(err.message || "Failed to delete player.");
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-10 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <h1 className="text-4xl font-black uppercase sm:text-5xl">
            Admin • Players
          </h1>

          <div className="flex gap-3">
            <button
              type="button"
              onClick={startAddNew}
              className="bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:opacity-90"
            >
              Add Player
            </button>

            {editingPlayer ? (
              <button
                type="button"
                onClick={cancelEdit}
                className="border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:border-white/50"
              >
                Cancel Edit
              </button>
            ) : null}
          </div>
        </div>
      </section>

      <section className="px-6 py-8 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 border border-white/10 bg-white/[0.03] p-6 sm:p-8">
            <h2 className="mb-6 text-2xl font-black uppercase">
              {editingPlayer ? "Edit Player" : "Add Player"}
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="nickname"
                  value={form.nickname}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, nickname: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                  required
                />

                <input
                  type="text"
                  placeholder="country"
                  value={form.country}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, country: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-3">
                <select
                  value={form.teamSlug}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, teamSlug: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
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
                  type="text"
                  placeholder="role (player, coach, manager...)"
                  value={form.role}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, role: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                  required
                />

                <input
                  type="file"
                  accept="image/*"
                  onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none file:mr-4 file:border-0 file:bg-[#D5182A] file:px-4 file:py-2 file:text-xs file:font-bold file:uppercase file:tracking-[0.15em] file:text-white"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="twitter link"
                  value={form.twitter}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, twitter: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />

                <input
                  type="text"
                  placeholder="instagram link"
                  value={form.instagram}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, instagram: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />
              </div>

              <div className="grid gap-5 md:grid-cols-2">
                <input
                  type="text"
                  placeholder="twitch link"
                  value={form.twitch}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, twitch: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />

                <input
                  type="text"
                  placeholder="tiktok link"
                  value={form.tiktok}
                  onChange={(e) =>
                    setForm((prev) => ({ ...prev, tiktok: e.target.value }))
                  }
                  className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none"
                />
              </div>

              {editingPlayer?.image ? (
                <div>
                  <p className="mb-4 text-xs uppercase tracking-[0.18em] text-white/55">
                    Current Image
                  </p>
                  <Image
                    src={editingPlayer.image}
                    alt={editingPlayer.nickname}
                    width={100}
                    height={100}
                    className="h-24 w-24 object-cover"
                  />
                </div>
              ) : null}

              <p className="text-sm uppercase tracking-[0.16em] text-[#D5182A]">
                {editingPlayer
                  ? `Editing ${editingPlayer.nickname}`
                  : "Creating new player"}
              </p>

              {error ? <p className="text-sm text-red-500">{error}</p> : null}

              <button
                type="submit"
                disabled={saving}
                className="bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:opacity-90 disabled:opacity-60"
              >
                {saving
                  ? editingPlayer
                    ? "Updating..."
                    : "Creating..."
                  : editingPlayer
                  ? "Update Player"
                  : "Create Player"}
              </button>
            </form>
          </div>

          {loading ? (
            <p className="text-white/60">Loading players...</p>
          ) : (
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {players.map((player) => (
                <div
                  key={player.id}
                  className="border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <Image
                      src={player.image || "/images/logo/lunaris-logo.png"}
                      alt={player.nickname}
                      width={72}
                      height={72}
                      className="h-[72px] w-[72px] object-cover"
                    />

                    <div>
                      <h3 className="text-xl font-black uppercase">
                        {player.nickname}
                      </h3>
                      <p className="text-sm text-white/60">
                        {player.country || "-"}
                      </p>
                      <p className="text-xs uppercase tracking-[0.16em] text-[#D5182A]">
                        {player.teamSlug}
                      </p>
                      <p className="mt-1 text-xs uppercase tracking-[0.16em] text-white/45">
                        {player.role || "player"}
                      </p>
                    </div>
                  </div>

                  <div className="space-y-2 text-sm text-white/70">
                    {player.twitter ? <p>twitter</p> : null}
                    {player.instagram ? <p>instagram</p> : null}
                    {player.twitch ? <p>twitch</p> : null}
                    {player.tiktok ? <p>tiktok</p> : null}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => startEdit(player)}
                      className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] transition hover:border-[#D5182A] hover:text-[#D5182A]"
                    >
                      Edit
                    </button>

                    <Link
                      href={`/teams/${player.teamSlug}`}
                      className="border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-white/70 transition hover:border-white/30 hover:text-white"
                    >
                      View Team
                    </Link>

                    <button
                      type="button"
                      onClick={() => handleDelete(player)}
                      disabled={deletingId === player.id}
                      className="border border-red-500/30 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-red-400 transition hover:bg-red-500/10 disabled:opacity-50"
                    >
                      {deletingId === player.id ? "Deleting..." : "Delete"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}