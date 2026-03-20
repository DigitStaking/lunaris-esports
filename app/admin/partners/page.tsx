import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/navbar";
import { createServerSupabase } from "@/lib/supabase-server";

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
  description: string | null;
  order_index: number | null;
};

export default async function AdminPartnersPage() {
  const supabase = await createServerSupabase();

  const { data } = await supabase
    .from("partners")
    .select("*")
    .order("order_index", { ascending: true })
    .order("id", { ascending: false });

  const partners = (data ?? []) as Partner[];

  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <section className="border-b border-white/10 px-4 py-12 sm:px-6 lg:px-12">
        <div className="mx-auto flex max-w-7xl items-end justify-between gap-4">
          <div>
            <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
              Admin
            </p>
            <h1 className="text-4xl font-black uppercase sm:text-5xl">
              Partners
            </h1>
          </div>

          <Link
            href="/admin/partners/new"
            className="inline-flex items-center border border-[#D5182A] bg-[#D5182A] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition hover:bg-transparent hover:text-[#D5182A]"
          >
            Add Partner
          </Link>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          {partners.length ? (
            <div className="grid gap-6 md:grid-cols-2">
              {partners.map((partner) => (
                <Link
                  key={partner.id}
                  href={`/admin/partners/${partner.id}`}
                  className="group overflow-hidden border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.05]"
                >
                  <div className="grid gap-5 sm:grid-cols-[180px_1fr] sm:items-center">
                    <div className="flex min-h-[120px] items-center justify-center border border-white/10 bg-black/30 p-4">
                      {partner.logo ? (
                        <Image
                          src={partner.logo}
                          alt={partner.name}
                          width={160}
                          height={80}
                          className="max-h-16 w-auto object-contain"
                        />
                      ) : (
                        <span className="text-center text-lg font-black uppercase text-white/80">
                          {partner.name}
                        </span>
                      )}
                    </div>

                    <div>
                      <h2 className="text-2xl font-black uppercase">
                        {partner.name}
                      </h2>

                      {partner.website ? (
                        <p className="mt-2 line-clamp-1 text-sm text-white/55">
                          {partner.website}
                        </p>
                      ) : null}

                      <p className="mt-3 line-clamp-3 text-sm leading-7 text-white/70">
                        {partner.description?.trim()
                          ? partner.description
                          : "Partner profile and brand information."}
                      </p>

                      <div className="mt-4 h-[2px] w-0 bg-[#D5182A] transition-all duration-300 group-hover:w-16" />
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="border border-white/10 bg-white/[0.03] p-8 text-white/55">
              No partners yet.
            </div>
          )}
        </div>
      </section>
    </main>
  );
}