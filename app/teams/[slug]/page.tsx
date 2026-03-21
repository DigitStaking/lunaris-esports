import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Instagram, Twitter, Twitch } from "lucide-react";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";
import AddToCalendarButton from "@/components/add-to-calendar-button";

type Team = {
  id: number;
  name: string;
  slug: string;
  game: string;
  game_slug: string | null;
  description: string | null;
  image: string | null;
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

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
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

function repeatedPartners(partners: Partner[], times = 2) {
  return Array.from({ length: times }).flatMap(() => partners);
}

export default async function TeamDetailsPage({ params }: Props) {
  const { slug } = await params;
  const supabase = await createServerSupabase();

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

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const team = teamData as Team;
  const players = (playersData ?? []) as Player[];
  const matches = (matchesData ?? []) as Match[];
  const achievements = (achievementsData ?? []) as Achievement[];
  const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);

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

  const hasAchievements = achievements.length > 0;
  const hasUpcomingMatches = upcomingMatches.length > 0;
  const hasPastMatches = pastMatches.length > 0;
  const hasAnyMatches = hasUpcomingMatches || hasPastMatches;

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(213,24,42,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(255,255,255,0.05),transparent_24%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:44px_44px] opacity-10" />

        <div className="relative mx-auto max-w-7xl">
          <div className="max-w-5xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
              {team.name}
            </p>

            <h1 className="text-5xl font-black uppercase leading-[0.92] sm:text-7xl">
              lunaris roster
            </h1>

            <p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
              {team.description || `meet the players of our ${team.name} squad.`}
            </p>

            {hasAchievements ? (
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-white/10 bg-white/[0.03] px-5 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white/80">
                  {achievements.length} achievements
                </span>
              </div>
            ) : null}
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
                (player.nickname.toLowerCase().includes("coach")
                  ? "coach"
                  : "player");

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

      {hasAchievements && (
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
              {achievements.map((item) => {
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
              })}
            </div>
          </div>
        </section>
      )}

      {hasAnyMatches && (
        <section className="px-6 py-16 lg:px-12">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between">
              <h2 className="text-3xl font-black uppercase">matches</h2>
              <p className="text-sm uppercase tracking-[0.2em] text-white/45">
                {matches.length} entries
              </p>
            </div>

            <div className="space-y-10">
              {hasUpcomingMatches && (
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
                    {previewUpcomingMatches.map((match) => {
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

                                    <AddToCalendarButton
                                      title={`${team.name} vs ${match.opponent || "match"}`}
                                      date={match.match_date}
                                      description={`Upcoming match for ${team.name}${match.event ? ` at ${match.event}` : ""}.`}
                                      location={match.event || ""}
                                    />
                                  </div>
                                </>
                              ) : (
                                <>
                                  <p className="mt-2 text-lg font-black uppercase text-white">
                                    {match.event || "-"}
                                  </p>

                                  <div className="mt-3 flex flex-wrap items-center gap-2">
                                    <AddToCalendarButton
                                      title={`${team.name} - ${match.event || "upcoming match"}`}
                                      date={match.match_date}
                                      description={`Upcoming match for ${team.name}.`}
                                      location={match.event || ""}
                                    />
                                  </div>
                                </>
                              )}
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {hasPastMatches && (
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
                    {previewPastMatches.map((match) => {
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
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </section>
      )}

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