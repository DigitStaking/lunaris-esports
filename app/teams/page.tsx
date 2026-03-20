import Image from "next/image";
import Link from "next/link";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";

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

export default async function TeamsPage() {
  const supabase = await createServerSupabase();;

  const { data: teamsData } = await supabase
    .from("teams")
    .select("*")
    .order("id", { ascending: true });

  const { data: playersData } = await supabase
    .from("players")
    .select("*")
    .order("id", { ascending: true });

  const { data: gamesData } = await supabase
    .from("games")
    .select("*")
    .order("id", { ascending: true });

  const teams = (teamsData ?? []) as Team[];
  const players = (playersData ?? []) as Player[];
  const games = (gamesData ?? []) as Game[];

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
            explore our competitive rosters and discover the players behind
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
                      src={team.image || "/images/logo/lunaris-logo.png"}
                      alt={team.name}
                      width={900}
                      height={1200}
                      className="h-auto w-full object-contain transition duration-500 group-hover:scale-[1.02]"
                    />

                    <div className="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-black/60" />

                    <div className="absolute left-1/2 top-6 z-20 -translate-x-1/2 transition-all duration-300 group-hover:top-3">
                      <Image
                        src="/images/logo/lunaris-logo.png"
                        alt="Lunaris logo"
                        width={64}
                        height={64}
                        className="object-contain opacity-95"
                      />
                    </div>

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

      <Footer />
    </main>
  );
}