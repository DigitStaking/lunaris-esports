"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { createBrowserSupabase } from "@/lib/supabase-browser";

type Partner = {
  id: number;
  name: string | null;
  logo: string | null;
  website: string | null;
  description: string | null;
  order_index: number | null;
};

export default function PartnerForm({ partner }: { partner: Partner }) {
  const router = useRouter();
  const supabase = createBrowserSupabase();

  const [name, setName] = useState(partner?.name || "");
  const [website, setWebsite] = useState(partner?.website || "");
  const [description, setDescription] = useState(partner?.description || "");
  const [orderIndex, setOrderIndex] = useState(String(partner?.order_index ?? 0));
  const [logo, setLogo] = useState(partner?.logo || "");
  const [logoFile, setLogoFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [deleting, setDeleting] = useState(false);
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

  async function handleUpdate(e: React.FormEvent) {
    e.preventDefault();

    if (!partner?.id) {
      setError("Partner id is missing.");
      return;
    }

    setLoading(true);
    setError("");

    try {
      let finalLogo = logo || null;

      if (logoFile) {
        finalLogo = await uploadLogo(logoFile);
      }

      const { error } = await supabase
        .from("partners")
        .update({
          name,
          logo: finalLogo,
          website: website || null,
          description: description || null,
          order_index: Number(orderIndex) || 0,
        })
        .eq("id", partner.id);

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

  async function handleDelete() {
    if (!partner?.id) {
      setError("Partner id is missing.");
      return;
    }

    const confirmed = window.confirm("Delete this partner?");
    if (!confirmed) return;

    setDeleting(true);
    setError("");

    const { error } = await supabase.from("partners").delete().eq("id", partner.id);

    setDeleting(false);

    if (error) {
      setError(error.message);
      return;
    }

    router.push("/admin/partners");
    router.refresh();
  }

  return (
    <>
      <section className="border-b border-white/10 px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-4xl">
          <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
            Admin
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-5xl">
            Edit Partner
          </h1>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-4xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
          <form onSubmit={handleUpdate} className="space-y-5">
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

            {logo ? (
              <div className="border border-white/10 bg-black p-4">
                <p className="mb-3 text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                  Current Logo
                </p>
                <div className="flex h-24 items-center justify-center">
                  <Image
                    src={logo}
                    alt={name || "partner logo"}
                    width={180}
                    height={80}
                    className="max-h-16 w-auto object-contain"
                  />
                </div>
              </div>
            ) : null}

            <div className="border border-white/10 bg-black p-4">
              <label className="mb-3 block text-xs font-bold uppercase tracking-[0.18em] text-white/70">
                Replace Logo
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

            <div className="flex flex-wrap gap-4">
              <button
                type="submit"
                disabled={loading}
                className="border border-[#D5182A] bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A] disabled:opacity-60"
              >
                {loading ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="border border-red-500 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-red-500 transition hover:bg-red-500 hover:text-white disabled:opacity-60"
              >
                {deleting ? "Deleting..." : "Delete Partner"}
              </button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}