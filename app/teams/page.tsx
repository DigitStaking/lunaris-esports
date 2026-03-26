import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lunaris Esports Teams | Valorant, Free Fire, FC26...",
  description:
    "Discover the competitive teams of Lunaris Esports including Valorant, Free Fire, and FC26 players.",
};
type Team = {
  id: number;
  name: string;
  slug: string;
  game: string;
  game_slug: string | null;
  description: string | null;
  image: string | null;
};

type Game = {
  id: number;
  name: string;
  slug: string;
  logo: string | null;
};

type Player = {
  id: number;
  nickname: string;
  country: string | null;
  team_slug: string;
  image: string | null;
  twitter: string | null;
  instagram: string | null;
  twitch: string | null;
  tiktok: string | null;
  role?: string | null;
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

export default async function TeamsPage() {
  const supabase = await createServerSupabase();

  const { data: teamsData } = await supabase
    .from("teams")
    .select("*")
    .order("sort_order", { ascending: true });

  const { data: playersData } = await supabase
    .from("players")
    .select("*")
    .order("id", { ascending: true });

  const { data: gamesData } = await supabase
    .from("games")
    .select("*")
    .order("id", { ascending: true });

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const teams = (teamsData ?? []) as Team[];
  const players = (playersData ?? []) as Player[];
  const games = (gamesData ?? []) as Game[];
  const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
            lunaris squads
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-6xl">
            meet our squads
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-white/65">
            Explore our competitive rosters and discover the players behind
            lunaris esports.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-12">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {teams.map((team) => {
            const teamPlayers = players.filter(
              (player) => player.team_slug === team.slug
            );

            const game = games.find((g) => g.slug === team.game_slug);

            return (
              <Link
                key={team.slug}
                href={`/teams/${team.slug}`}
                className="group block"
              >
                <div className="relative overflow-hidden border border-white/10 bg-black">
                  <div className="relative">
                    <Image
                      src={team.image || "/images/placeholder-team.jpg"}
                      alt={team.name}
                      width={900}
                      height={1200}
                      className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />

                    <div className="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-black/60" />

                    <div className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center">
                      <div className="transition-all duration-300 group-hover:-translate-y-6">
                        <Image
                          src={game?.logo || "/images/logo/lunaris-logo.png"}
                          alt={`${team.name} logo`}
                          width={220}
                          height={80}
                          className="w-[140px] object-contain brightness-0 invert"
                        />
                      </div>

                      <div className="mt-6 translate-y-6 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                        <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-sm font-semibold text-white/90">
                          {teamPlayers.length ? (
                            teamPlayers.map((player) => (
                              <span key={player.id}>{player.nickname}</span>
                            ))
                          ) : (
                            <span>roster coming soon</span>
                          )}
                        </div>
                      </div>
                    </div>

                    <div className="absolute inset-x-0 bottom-0 z-20 h-1 origin-left scale-x-0 bg-[#D5182A] transition duration-300 group-hover:scale-x-100" />
                  </div>
                </div>
              </Link>
            );
          })}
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