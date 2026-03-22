"use client";

import { FormEvent, useEffect, useMemo, useState } from "react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createBrowserSupabase } from "@/lib/supabase-browser";

type Creator = {
  id: number;
  name: string;
  slug: string | null;
  image: string | null;
  role: string | null;
  platform: string | null;
  followers: string | null;
  bio: string | null;
  instagram: string | null;
  tiktok: string | null;
  youtube: string | null;
  twitch: string | null;
  kick: string | null;
  facebook: string | null;
  x: string | null;
  created_at: string | null;
  sort_order: number | null;
};

function makeSlug(value: string) {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export default function AdminCreatorsPage() {
  const [creators, setCreators] = useState<Creator[]>([]);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [movingId, setMovingId] = useState<number | null>(null);
  const supabase = useMemo(() => createBrowserSupabase(), []);

  const [name, setName] = useState("");
  const [role, setRole] = useState("");
  const [platform, setPlatform] = useState("");
  const [followers, setFollowers] = useState("");
  const [bio, setBio] = useState("");
  const [instagram, setInstagram] = useState("");
  const [tiktok, setTiktok] = useState("");
  const [youtube, setYoutube] = useState("");
  const [twitch, setTwitch] = useState("");
  const [kick, setKick] = useState("");
  const [facebook, setFacebook] = useState("");
  const [x, setX] = useState("");
  const [imageFile, setImageFile] = useState<File | null>(null);

  const isEditing = useMemo(() => editingId !== null, [editingId]);

  async function loadData() {
    const { data } = await supabase
      .from("creators")
      .select("*")
      .order("sort_order", { ascending: true })
      .order("id", { ascending: true });

    setCreators(data ?? []);
  }

  useEffect(() => {
    void loadData();
  }, []);

  function resetForm() {
    setEditingId(null);
    setName("");
    setRole("");
    setPlatform("");
    setFollowers("");
    setBio("");
    setInstagram("");
    setTiktok("");
    setYoutube("");
    setTwitch("");
    setKick("");
    setFacebook("");
    setX("");
    setImageFile(null);
    setMessage("");
  }

  function startEdit(item: Creator) {
    setEditingId(item.id);
    setName(item.name ?? "");
    setRole(item.role ?? "");
    setPlatform(item.platform ?? "");
    setFollowers(item.followers ?? "");
    setBio(item.bio ?? "");
    setInstagram(item.instagram ?? "");
    setTiktok(item.tiktok ?? "");
    setYoutube(item.youtube ?? "");
    setTwitch(item.twitch ?? "");
    setKick(item.kick ?? "");
    setFacebook(item.facebook ?? "");
    setX(item.x ?? "");
    setImageFile(null);
    setMessage(`editing ${item.name}`);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function uploadImage(file: File) {
    const ext = file.name.split(".").pop() || "jpg";
    const fileName = `${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

    const { error } = await supabase.storage
      .from("creator-images")
      .upload(fileName, file, { upsert: false });

    if (error) throw new Error(error.message);

    const { data } = supabase.storage.from("creator-images").getPublicUrl(fileName);
    return data.publicUrl;
  }

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      let imageUrl: string | null = null;

      if (imageFile) {
        imageUrl = await uploadImage(imageFile);
      }

      const slug = makeSlug(name);

      if (isEditing && editingId !== null) {
        const current = creators.find((c) => c.id === editingId);

        const { error } = await supabase
          .from("creators")
          .update({
            name,
            slug,
            image: imageUrl || current?.image || null,
            role: role || null,
            platform: platform || null,
            followers: followers || null,
            bio: bio || null,
            instagram: instagram || null,
            tiktok: tiktok || null,
            youtube: youtube || null,
            twitch: twitch || null,
            kick: kick || null,
            facebook: facebook || null,
            x: x || null,
          })
          .eq("id", editingId);

        if (error) throw new Error(error.message);

        setMessage("creator updated successfully");
      } else {
        const nextSortOrder =
          creators.length > 0
            ? Math.max(...creators.map((c) => c.sort_order ?? 0)) + 1
            : 1;

        const { error } = await supabase.from("creators").insert({
          name,
          slug,
          image: imageUrl,
          role: role || null,
          platform: platform || null,
          followers: followers || null,
          bio: bio || null,
          instagram: instagram || null,
          tiktok: tiktok || null,
          youtube: youtube || null,
          twitch: twitch || null,
          kick: kick || null,
          facebook: facebook || null,
          x: x || null,
          sort_order: nextSortOrder,
        });

        if (error) throw new Error(error.message);

        setMessage("creator added successfully");
      }

      resetForm();
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      setMessage(error instanceof Error ? `failed: ${error.message}` : "failed to save creator");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(item: Creator) {
    const confirmed = window.confirm(`delete ${item.name}?`);
    if (!confirmed) return;

    try {
      const { error } = await supabase.from("creators").delete().eq("id", item.id);
      if (error) throw new Error(error.message);

      if (editingId === item.id) resetForm();

      setMessage("creator deleted successfully");
      await loadData();
    } catch (error: unknown) {
      console.error(error);
      setMessage(error instanceof Error ? `failed: ${error.message}` : "failed to delete creator");
    }
  }

  async function moveCreator(id: number, direction: "up" | "down") {
    setMovingId(id);
    setMessage("");

    try {
      const ordered = [...creators].sort(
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
        .from("creators")
        .update({ sort_order: swapSort })
        .eq("id", currentItem.id);

      if (firstError) throw new Error(firstError.message);

      const { error: secondError } = await supabase
        .from("creators")
        .update({ sort_order: currentSort })
        .eq("id", swapItem.id);

      if (secondError) throw new Error(secondError.message);

      await loadData();
    } catch (error: unknown) {
      console.error(error);
      setMessage(error instanceof Error ? `failed: ${error.message}` : "failed to move creator");
    } finally {
      setMovingId(null);
    }
  }

  const filteredCreators = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return creators;

    return creators.filter((item) =>
      [
        item.name,
        item.role,
        item.platform,
        item.followers,
        item.bio,
        item.instagram,
        item.tiktok,
        item.youtube,
        item.twitch,
        item.kick,
        item.facebook,
        item.x,
      ]
        .filter(Boolean)
        .some((v) => String(v).toLowerCase().includes(q))
    );
  }, [creators, search]);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <h1 className="text-4xl font-black uppercase">admin • creators</h1>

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
            {isEditing ? "edit creator" : "add creator"}
          </h2>

          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <input
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="creator name"
              required
            />

            <input
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="role (ex: streamer, content creator)"
            />

            <input
              value={platform}
              onChange={(e) => setPlatform(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="main platform"
            />

            <input
              value={followers}
              onChange={(e) => setFollowers(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="followers (ex: 700k+)"
            />

            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
            />

            <textarea
              value={bio}
              onChange={(e) => setBio(e.target.value)}
              className="min-h-[120px] border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
              placeholder="bio"
            />

            <input
              value={instagram}
              onChange={(e) => setInstagram(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="instagram link"
            />

            <input
              value={tiktok}
              onChange={(e) => setTiktok(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="tiktok link"
            />

            <input
              value={youtube}
              onChange={(e) => setYoutube(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="youtube link"
            />

            <input
              value={twitch}
              onChange={(e) => setTwitch(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="twitch link"
            />

            <input
              value={kick}
              onChange={(e) => setKick(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="kick link"
            />

            <input
              value={facebook}
              onChange={(e) => setFacebook(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none"
              placeholder="facebook link"
            />

            <input
              value={x}
              onChange={(e) => setX(e.target.value)}
              className="border border-white/10 bg-black px-4 py-3 text-white outline-none md:col-span-2"
              placeholder="x / twitter link"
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
              ? "update creator"
              : "save creator"}
          </button>
        </form>

        <div className="mb-6">
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border border-white/10 bg-black px-4 py-3 text-white outline-none placeholder:text-white/35"
            placeholder="search creator..."
          />
        </div>

        <div className="space-y-4">
          {filteredCreators.length ? (
            filteredCreators.map((item, index) => (
              <div
                key={item.id}
                className="flex flex-col gap-4 border border-white/10 bg-white/[0.03] p-5 md:flex-row md:items-center md:justify-between"
              >
                <div>
                  <h3 className="text-xl font-black uppercase">{item.name}</h3>
                  <p className="mt-1 text-sm text-white/65">
                    {item.role || "creator"} • {item.platform || "-"} • {item.followers || "-"}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.18em] text-white/35">
                    position: {index + 1}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => moveCreator(item.id, "up")}
                    disabled={movingId === item.id || index === 0}
                    className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50 disabled:opacity-30"
                  >
                    up
                  </button>

                  <button
                    type="button"
                    onClick={() => moveCreator(item.id, "down")}
                    disabled={movingId === item.id || index === filteredCreators.length - 1}
                    className="border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white/80 transition hover:border-white/50 disabled:opacity-30"
                  >
                    down
                  </button>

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
            <div className="py-10 text-center text-white/50">no creators found</div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}