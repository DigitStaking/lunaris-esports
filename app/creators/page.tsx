import Image from "next/image";
import { Facebook, Instagram, Twitch, Youtube } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";

type Creator = {
  id: number;
  slug: string | null;
  name: string;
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
};
type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
};

function repeatedPartners(partners: Partner[], times = 2) {
  return Array.from({ length: times }).flatMap(() => partners);
}
export default async function CreatorsPage() {
  const supabase = await createServerSupabase();;

  const { data } = await supabase
    .from("creators")
    .select("*")
    .order("sort_order", { ascending: true });

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("sort_order", { ascending: true });

  const creators = (data ?? []) as Creator[];
    const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
            media power
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-6xl">
            content creators
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-white/65">
            Discover the creators, streamers and media personalities growing the
            lunaris brand.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {creators.length ? (
              creators.map((creator) => {
                const metaParts = [creator.platform, creator.followers].filter(Boolean);

                return (
                  <div
                    key={creator.id}
                    className="group relative overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:border-[#D5182A]/50 hover:bg-white/[0.05]"
                  >
                    <div className="relative">
                      <Image
                        src={creator.image || "/images/logo/lunaris-logo.png"}
                        alt={creator.name}
                        width={900}
                        height={1200}
                        className="h-[420px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03]"
                      />
                      <div className="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-black/20" />
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-5 pb-5 pt-24">
                      <h3 className="text-2xl font-black uppercase text-white">
                        {creator.name}
                      </h3>

                      <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#D5182A]">
                        {creator.role || "content creator"}
                      </p>

                      {metaParts.length ? (
                        <p className="mt-2 text-sm text-white/75">
                          {metaParts.join(" • ")}
                        </p>
                      ) : null}

                      {creator.bio ? (
                        <p className="mt-3 line-clamp-3 text-sm leading-6 text-white/70">
                          {creator.bio}
                        </p>
                      ) : null}

                      <div className="mt-4 flex flex-wrap items-center gap-4">
                        {creator.instagram ? (
                          <a
                            href={creator.instagram}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="instagram"
                          >
                            <Instagram size={18} />
                          </a>
                        ) : null}

                        {creator.youtube ? (
                          <a
                            href={creator.youtube}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="youtube"
                          >
                            <Youtube size={18} />
                          </a>
                        ) : null}

                        {creator.twitch ? (
                          <a
                            href={creator.twitch}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="twitch"
                          >
                            <Twitch size={18} />
                          </a>
                        ) : null}

                        {creator.facebook ? (
                          <a
                            href={creator.facebook}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="facebook"
                          >
                            <Facebook size={18} />
                          </a>
                        ) : null}

                        {creator.tiktok ? (
                          <a
                            href={creator.tiktok}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="tiktok"
                          >
                            <span className="text-xs font-black uppercase tracking-[0.12em]">
                              tiktok
                            </span>
                          </a>
                        ) : null}

                        {creator.kick ? (
                          <a
                            href={creator.kick}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="kick"
                          >
                            <span className="text-xs font-black uppercase tracking-[0.12em]">
                              kick
                            </span>
                          </a>
                        ) : null}

                        {creator.x ? (
                          <a
                            href={creator.x}
                            target="_blank"
                            rel="noreferrer"
                            className="text-white transition hover:text-[#D5182A]"
                            aria-label="x"
                          >
                            <span className="text-xs font-black uppercase tracking-[0.12em]">
                              x
                            </span>
                          </a>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-white/50">
                no creators yet
              </div>
            )}
          </div>
        </div>
      </section>
            {partners.length > 0 && (
              <section className="border-t border-white/10 py-14">
                <div className="mx-auto max-w-7xl px-6 lg:px-12">
                  <div className="mb-8 text-center">
                    <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
                      trusted by
                    </p>
                    <h2 className="text-3xl font-black uppercase sm:text-4xl">
                      our partners
                    </h2>
                  </div>
            
                  <div className="relative overflow-hidden border border-white/10 bg-white/[0.02] py-6">
                    <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#0A0B0C] to-transparent" />
                    <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#0A0B0C] to-transparent" />
            
                    <div className="flex w-max animate-[partners-marquee_30s_linear_infinite] items-center gap-12 px-6">
                      {marqueePartners.map((partner, index) => (
                        <a
                          key={`${partner.id}-${index}`}
                          href={partner.website || "#"}
                          target={partner.website ? "_blank" : undefined}
                          rel={partner.website ? "noreferrer" : undefined}
                          className="flex h-16 min-w-[140px] items-center justify-center opacity-70 transition duration-300 hover:opacity-100"
                        >
                          <Image
                            src={partner.logo || "/images/logo/lunaris-logo.png"}
                            alt={partner.name}
                            width={180}
                            height={80}
                            className="max-h-14 w-auto object-contain"
                          />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}
      <Footer />
    </main>
  );
}