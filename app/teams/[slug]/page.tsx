import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Instagram, Twitter, Twitch } from "lucide-react";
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

type Match = {
  id: number;
  team_slug: string;
  opponent: string | null;
  event: string | null;
  game: string | null;
  match_date: string | null;
  status: "upcoming" | "past" | null;
  score: string | null;
  result: string | null;
  placement: string | null;
};

type Achievement = {
  id: number;
  team_slug: string;
  title: string;
  event: string | null;
  placement: string | null;
  achievement_date: string | null;
};

type Props = {
  params: Promise<{ slug: string }>;
};

function formatDate(dateString: string | null) {
  if (!dateString) return "-";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function getResultBadge(result: string | null) {
  const value = (result || "").toLowerCase();

  if (value.includes("win") || value.includes("qualified")) {
    return "border-green-500/30 bg-green-500/10 text-green-300";
  }

  if (value.includes("loss") || value.includes("eliminated")) {
    return "border-red-500/30 bg-red-500/10 text-red-300";
  }

  return "border-white/15 bg-white/[0.04] text-white/70";
}

export default async function TeamDetailsPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createServerSupabase();;

  const { data: teamData } = await supabase
    .from("teams")
    .select("*")
    .eq("slug", slug)
    .single();

  if (!teamData) {
    notFound();
  }

  const { data: playersData } = await supabase
    .from("players")
    .select("*")
    .eq("team_slug", slug)
    .order("id", { ascending: true });

  const { data: matchesData } = await supabase
    .from("matches")
    .select("*")
    .eq("team_slug", slug)
    .order("match_date", { ascending: false });

  const { data: achievementsData } = await supabase
    .from("achievements")
    .select("*")
    .eq("team_slug", slug)
    .order("achievement_date", { ascending: false });

  const { data: gamesData } = await supabase
    .from("games")
    .select("*")
    .order("id", { ascending: true });

  const team = teamData as Team;
  const players = (playersData ?? []) as Player[];
  const matches = (matchesData ?? []) as Match[];
  const achievements = (achievementsData ?? []) as Achievement[];
  const games = (gamesData ?? []) as Game[];

  const game = games.find((g) => g.slug === team.game_slug);

  const upcomingMatches = matches
    .filter((match) => match.status === "upcoming")
    .sort((a, b) => {
      const dateA = a.match_date ? new Date(a.match_date).getTime() : 0;
      const dateB = b.match_date ? new Date(b.match_date).getTime() : 0;
      return dateA - dateB;
    });

  const pastMatches = matches
    .filter((match) => match.status === "past")
    .sort((a, b) => {
      const dateA = a.match_date ? new Date(a.match_date).getTime() : 0;
      const dateB = b.match_date ? new Date(b.match_date).getTime() : 0;
      return dateB - dateA;
    });

  const previewUpcomingMatches = upcomingMatches.slice(0, 2);
  const previewPastMatches = pastMatches.slice(0, 2);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-2">
          <div>
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
              {team.game}
            </p>
            <h1 className="text-4xl font-black uppercase sm:text-6xl">
              {team.name}
            </h1>
            <p className="mt-5 max-w-2xl text-white/65">
              {team.description || "lunaris competitive roster"}
            </p>
          </div>

          <div className="flex items-center justify-center border border-white/10 bg-white/[0.03] p-10">
            <Image
              src={game?.logo || "/images/logo/lunaris-logo.png"}
              alt={team.name}
              width={220}
              height={120}
              className="h-auto max-w-[220px] object-contain brightness-0 invert"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16 lg:px-12">
        <div className="mb-8 flex items-end justify-between">
          <h2 className="text-3xl font-black uppercase">roster</h2>
          <p className="text-sm uppercase tracking-[0.2em] text-white/45">
            {players.length} players
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
  {players.length ? (
    players.map((player) => {
      const roleLabel =
        player.role?.toLowerCase() ||
        (player.nickname.toLowerCase().includes("coach") ? "coach" : "player");

      const hasSocials =
        (player.twitter && player.twitter !== "#") ||
        (player.instagram && player.instagram !== "#") ||
        (player.twitch && player.twitch !== "#") ||
        (player.tiktok && player.tiktok !== "#");

      return (
        <div
          key={player.id}
          className="group relative overflow-hidden border border-white/10 bg-[#111214] transition duration-300 hover:border-[#D5182A]/50 hover:shadow-[0_0_35px_rgba(213,24,42,0.15)]"
        >
          <div className="relative">
            <Image
              src={player.image || "/images/logo/lunaris-logo.png"}
              alt={player.nickname}
              width={900}
              height={1200}
              className="h-[420px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.03] group-hover:brightness-110"
            />

            <div className="absolute inset-0 bg-black/30 transition duration-300 group-hover:bg-black/10" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
            <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(213,24,42,0.18),transparent_65%)]" />

            <div className="absolute inset-x-0 bottom-0 z-20">
              <div className="px-5 pb-5 pt-20 text-center">
                <div className="mx-auto flex min-h-[150px] max-w-full flex-col items-center justify-end">
                  <div className="translate-y-4 transition duration-300 group-hover:-translate-y-1">
                    <span
                      className={`inline-flex rounded-full border px-3 py-1 text-[10px] font-black uppercase tracking-[0.22em] ${
                        roleLabel === "coach"
                          ? "border-[#D5182A]/40 bg-[#D5182A]/12 text-[#ff5a6b]"
                          : "border-white/15 bg-white/[0.05] text-white/70"
                      }`}
                    >
                      {roleLabel}
                    </span>

                    <h3 className="mt-4 line-clamp-2 min-h-[56px] text-2xl font-black uppercase leading-[1.1] text-white">
                      {player.nickname}
                    </h3>

                    <p className="mt-2 text-sm uppercase tracking-[0.2em] text-[#D5182A] transition duration-300 group-hover:text-[#ff3b4f]">
                      {player.country || "country tbd"}
                    </p>
                  </div>

                  <div
                    className={`mt-4 flex min-h-[24px] items-center justify-center gap-4 transition duration-300 ${
                      hasSocials
                        ? "translate-y-3 opacity-0 group-hover:translate-y-0 group-hover:opacity-100"
                        : "opacity-0"
                    }`}
                  >
                    {player.twitter && player.twitter !== "#" ? (
                      <a
                        href={player.twitter}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white transition hover:text-[#D5182A]"
                        aria-label="Twitter"
                      >
                        <Twitter size={18} />
                      </a>
                    ) : null}

                    {player.instagram && player.instagram !== "#" ? (
                      <a
                        href={player.instagram}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white transition hover:text-[#D5182A]"
                        aria-label="Instagram"
                      >
                        <Instagram size={18} />
                      </a>
                    ) : null}

                    {player.twitch && player.twitch !== "#" ? (
                      <a
                        href={player.twitch}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white transition hover:text-[#D5182A]"
                        aria-label="Twitch"
                      >
                        <Twitch size={18} />
                      </a>
                    ) : null}

                    {player.tiktok && player.tiktok !== "#" ? (
                      <a
                        href={player.tiktok}
                        target="_blank"
                        rel="noreferrer"
                        className="text-white transition hover:text-[#D5182A]"
                        aria-label="TikTok"
                      >
                        <span className="text-[11px] font-black uppercase tracking-[0.12em]">
                          TikTok
                        </span>
                      </a>
                    ) : null}
                  </div>
                </div>
              </div>
            </div>

            <div className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#D5182A] transition duration-300 group-hover:scale-x-100" />
          </div>
        </div>
      );
    })
  ) : (
    <p className="text-white/60">no players added yet.</p>
  )}
</div>
      </section>

      <section className="border-y border-white/10 bg-[#0A0B0C] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-6xl">
          <div className="mb-12 text-center">
            <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
              results
            </p>

            <h2 className="text-4xl font-black uppercase sm:text-5xl">
              our achievements - {team.name}
            </h2>
          </div>

          <div className="space-y-1">
            {achievements.length ? (
              achievements.map((item) => {
                const placementText = (item.placement || "").toLowerCase();
                const numberMatch = placementText.match(/\d+/);
                const placementNumber = numberMatch
                  ? parseInt(numberMatch[0], 10)
                  : null;

                let trophy = "⭐";
                let color = "text-white/60";

                if (placementNumber === 1) {
                  trophy = "🏆";
                  color = "text-yellow-400";
                } else if (placementNumber === 2) {
                  trophy = "🥈";
                  color = "text-gray-300";
                } else if (placementNumber === 3) {
                  trophy = "🥉";
                  color = "text-amber-500";
                } else if (
                  placementNumber &&
                  placementNumber >= 4 &&
                  placementNumber <= 15
                ) {
                  trophy = "⭐";
                  color = "text-blue-400";
                } else if (placementNumber && placementNumber >= 16) {
                  trophy = "🏅";
                  color = "text-white/50";
                }

                return (
                  <div
                    key={item.id}
                    className="grid items-center border-b border-white/10 py-6 md:grid-cols-[120px_140px_220px_1fr]"
                  >
                    <div className="text-sm text-white/50">
                      {formatDate(item.achievement_date)}
                    </div>

                    <div
                      className={`flex items-center gap-3 font-bold uppercase ${color}`}
                    >
                      <span className="text-xl">{trophy}</span>
                      <span>{item.placement}</span>
                    </div>

                    <div className="text-sm font-semibold uppercase text-[#D5182A]">
                      {item.title}
                    </div>

                    <div className="font-bold text-white">{item.event}</div>
                  </div>
                );
              })
            ) : (
              <p className="text-center text-white/50">
                no achievements added yet
              </p>
            )}
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl font-black uppercase">matches</h2>
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">
              {matches.length} entries
            </p>
          </div>

          {matches.length ? (
            <div className="space-y-10">
              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-black uppercase text-[#D5182A]">
                    upcoming
                  </h3>

                  {upcomingMatches.length > 2 ? (
                    <Link
                      href="/matches"
                      className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 transition hover:text-[#D5182A]"
                    >
                      see more
                    </Link>
                  ) : null}
                </div>

                <div className="space-y-4">
                  {previewUpcomingMatches.length ? (
                    previewUpcomingMatches.map((match) => {
                      const isSingleMatch = Boolean(match.opponent);

                      return (
                        <div
                          key={match.id}
                          className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:border-[#D5182A]/40 hover:bg-white/[0.04]"
                        >
                          <div className="grid gap-5 lg:grid-cols-[180px_1fr] lg:items-center">
                            <div>
                              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                                date
                              </p>
                              <p className="mt-2 text-sm font-medium text-white/80">
                                {formatDate(match.match_date)}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                                tournament
                              </p>

                              {isSingleMatch ? (
                                <>
                                  <p className="mt-2 text-lg font-black uppercase text-white">
                                    vs {match.opponent}
                                  </p>

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    {match.event ? (
                                      <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#ff5a6b]">
                                        {match.event}
                                      </span>
                                    ) : null}
                                  </div>
                                </>
                              ) : (
                                <p className="mt-2 text-lg font-black uppercase text-white">
                                  {match.event || "-"}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-white/50">no upcoming matches yet.</p>
                  )}
                </div>
              </div>

              <div>
                <div className="mb-4 flex items-center justify-between gap-4">
                  <h3 className="text-xl font-black uppercase text-[#D5182A]">
                    past results
                  </h3>

                  {pastMatches.length > 2 ? (
                    <Link
                      href="/matches"
                      className="text-xs font-bold uppercase tracking-[0.2em] text-white/60 transition hover:text-[#D5182A]"
                    >
                      see more
                    </Link>
                  ) : null}
                </div>

                <div className="space-y-4">
                  {previewPastMatches.length ? (
                    previewPastMatches.map((match) => {
                      const isSingleMatch = Boolean(match.opponent);

                      return (
                        <div
                          key={match.id}
                          className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:border-[#D5182A]/40 hover:bg-white/[0.04]"
                        >
                          <div className="grid gap-5 lg:grid-cols-[180px_1fr] lg:items-center">
                            <div>
                              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                                date
                              </p>
                              <p className="mt-2 text-sm font-medium text-white/80">
                                {formatDate(match.match_date)}
                              </p>
                            </div>

                            <div>
                              <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                                tournament
                              </p>

                              {isSingleMatch ? (
                                <>
                                  <p className="mt-2 text-lg font-black uppercase text-white">
                                    vs {match.opponent}
                                  </p>

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    {match.event ? (
                                      <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#ff5a6b]">
                                        {match.event}
                                      </span>
                                    ) : null}

                                    {match.score ? (
                                      <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                                        {match.score}
                                      </span>
                                    ) : null}

                                    {match.result ? (
                                      <span
                                        className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${getResultBadge(
                                          match.result
                                        )}`}
                                      >
                                        {match.result}
                                      </span>
                                    ) : null}

                                    {match.placement ? (
                                      <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5a6b]">
                                        {match.placement}
                                      </span>
                                    ) : null}
                                  </div>
                                </>
                              ) : (
                                <>
                                  <p className="mt-2 text-lg font-black uppercase text-white">
                                    {match.event || "-"}
                                  </p>

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    {match.result ? (
                                      <span
                                        className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${getResultBadge(
                                          match.result
                                        )}`}
                                      >
                                        {match.result}
                                      </span>
                                    ) : null}

                                    {match.placement ? (
                                      <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5a6b]">
                                        {match.placement}
                                      </span>
                                    ) : null}
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-white/50">no past results yet.</p>
                  )}
                </div>
              </div>
            </div>
          ) : (
            <p className="text-white/60">no matches added yet.</p>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-12 lg:px-12">
        <Link
          href="/teams"
          className="inline-flex border border-[#D5182A] px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-[#D5182A] transition hover:bg-[#D5182A] hover:text-white"
        >
          back to teams
        </Link>
      </section>

      <Footer />
    </main>
  );
}