"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Navbar from "@/components/navbar";
import { createBrowserSupabase } from "@/lib/supabase-browser";

export default function NewPartnerPage() {
  const router = useRouter();
  const supabase = createBrowserSupabase();

  const [name, setName] = useState("");
  const [website, setWebsite] = useState("");
  const [description, setDescription] = useState("");
  const [orderIndex, setOrderIndex] = useState("0");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function uploadLogo(file: File) {
    const fileExt = file.name.split(".").pop();
    const fileName = `${Date.now()}-${Math.random()
      .toString(36)
      .slice(2)}.${fileExt}`;

    const filePath = `partners/${fileName}`;

    const { error: uploadError } = await supabase.storage
      .from("partner-logos")
      .upload(filePath, file, {
        cacheControl: "3600",
        upsert: false,
      });

    if (uploadError) {
      throw new Error(uploadError.message);
    }

    const { data } = supabase.storage.from("partner-logos").getPublicUrl(filePath);

    return data.publicUrl;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let logoUrl: string | null = null;

      if (logoFile) {
        logoUrl = await uploadLogo(logoFile);
      }

      const { error } = await supabase.from("partners").insert({
        name,
        logo: logoUrl,
        website: website || null,
        description: description || null,
        order_index: Number(orderIndex) || 0,
      });

      if (error) {
        throw new Error(error.message);
      }

      router.push("/admin/partners");
      router.refresh();
    } catch (err: any) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <section className="border-b border-white/10 px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
            Admin
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-5xl">
            Add Partner
          </h1>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-4xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid gap-5 md:grid-cols-2">
              <input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Partner name"
                className="border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/35"
                required
              />

              <input
                value={orderIndex}
                onChange={(e) => setOrderIndex(e.target.value)}
                placeholder="Order index"
                className="border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/35"
              />
            </div>

            <input
              value={website}
              onChange={(e) => setWebsite(e.target.value)}
              placeholder="Website URL"
              className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/35"
            />

            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Partner description"
              rows={6}
              className="w-full border border-white/10 bg-black px-4 py-4 text-white outline-none placeholder:text-white/35"
            />

            <div className="border border-white/10 bg-black p-4">
              <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                Partner Logo
              </label>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setLogoFile(e.target.files?.[0] || null)}
                className="block w-full text-sm text-white file:mr-4 file:border-0 file:bg-[#D5182A] file:px-4 file:py-2 file:text-xs file:font-bold file:uppercase file:tracking-[0.15em] file:text-white"
              />
            </div>

            {error ? (
              <p className="text-sm uppercase tracking-[0.12em] text-red-500">
                Failed: {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={loading}
              className="border border-[#D5182A] bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A] disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save Partner"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}