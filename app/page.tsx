import Image from "next/image";
import Link from "next/link";
import AddToCalendarButton from "@/components/add-to-calendar-button";
import {
  Facebook,
  Instagram,
  Twitch,
  Youtube,
  ArrowRight,
  Trophy,
  CalendarDays,
  Users,
  Shield,
  MessageCircle,
} from "lucide-react";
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

type Match = {
  id: number;
  team_slug: string;
  opponent: string | null;
  event: string | null;
  game: string | null;
  match_date: string | null;
  status: string | null;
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

type Creator = {
  id: number;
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

function getPlacementBadge(placement: string | null) {
  const text = (placement || "").toLowerCase();
  const match = text.match(/\d+/);
  const placementNumber = match ? parseInt(match[0], 10) : null;

  let icon = "⭐";
  let color = "text-white/60";

  if (placementNumber === 1) {
    icon = "🏆";
    color = "text-yellow-400";
  } else if (placementNumber === 2) {
    icon = "🥈";
    color = "text-gray-300";
  } else if (placementNumber === 3) {
    icon = "🥉";
    color = "text-amber-500";
  } else if (placementNumber && placementNumber >= 4 && placementNumber <= 15) {
    icon = "⭐";
    color = "text-blue-400";
  } else if (placementNumber && placementNumber >= 16) {
    icon = "🏅";
    color = "text-white/50";
  }

  return { icon, color };
}

export default async function HomePage() {
  const supabase = await createServerSupabase();

  const { data: teamsData } = await supabase
    .from("teams")
    .select("*")
    .order("sort_order", { ascending: true });

  const { data: gamesData } = await supabase
    .from("games")
    .select("*")
    .order("id", { ascending: true });

  const { data: matchesData } = await supabase
    .from("matches")
    .select("*")
    .order("match_date", { ascending: true });

  const { data: achievementsData } = await supabase
    .from("achievements")
    .select("*")
    .order("achievement_date", { ascending: false });

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const { data: creatorsData } = await supabase
    .from("creators")
  .select("*")
  .order("sort_order", { ascending: true });
  const { data: statsData } = await supabase
  .from("site_stats")
  .select("*")
  .limit(1)
  .single();
  const totalEventsOrganized = statsData?.total_events_organized ?? 23;
  const totalInstagramFollowers = statsData?.total_instagram_followers ?? "32K+";
  const totalDiscordMembers = statsData?.total_discord_members ?? "3.3K+";
  const teams = (teamsData ?? []) as Team[];
  const games = (gamesData ?? []) as Game[];
  const matches = (matchesData ?? []) as Match[];
  const achievements = (achievementsData ?? []) as Achievement[];
  const partners = (partnersData ?? []) as Partner[];
  const creators = (creatorsData ?? []) as Creator[];

  const featuredTeams = teams.slice(0, 4);

  const upcomingMatches = matches
    .filter((item) => item.status === "upcoming")
    .sort((a, b) => {
      const dateA = a.match_date ? new Date(a.match_date).getTime() : 0;
      const dateB = b.match_date ? new Date(b.match_date).getTime() : 0;
      return dateA - dateB;
    })
    .slice(0, 3);

  const latestAchievements = achievements.slice(0, 4);
  const totalAchievements = achievements.length;

  return (
    <main className="min-h-screen bg-[#070809] text-[#F5F5F5]">
      <Navbar />
      <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "SportsTeam",
          name: "Lunaris Esports",
          url: "https://lunarisesports.com",
          logo: "https://lunarisesports.com/icon.png",
          description:
            "Lunaris Esports is a Moroccan competitive gaming organization with teams, creators, tournaments, and esports community growth.",
          sameAs: [
            "https://www.instagram.com/lunaris.esports",
            "https://x.com/Lunaris_Esports",
            "https://www.youtube.com/@LUNARIS.Esport",
            "https://discord.com/invite/lunaris-esports"
          ],
          sport: "Esports",
          location: {
            "@type": "Place",
            name: "Morocco"
          }
        }),
      }}
    />
      <section className="relative min-h-[90vh] overflow-hidden border-b border-white/10">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="absolute left-1/2 top-1/2 min-h-full min-w-full -translate-x-1/2 -translate-y-1/2 object-cover"
        >
          <source src="/videos/lunaris-hero.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_left,rgba(213,24,42,0.25),transparent_45%)]" />

        <div className="relative mx-auto flex min-h-[90vh] max-w-7xl items-center px-6 lg:px-12">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
              Lunaris Esports
            </p>

            <h1 className="text-5xl font-black uppercase leading-[0.92] sm:text-7xl">
              Lunaris Competes On Stage
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-white/75 sm:text-lg">
              Real Tournaments. Real Players. Real Competitive Presence. Discover the
              teams, results and community behind Lunaris Esports.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href="/teams"
                className="inline-flex items-center gap-2 border border-[#D5182A] bg-[#D5182A] px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:-translate-y-0.5 hover:bg-transparent hover:text-[#D5182A]"
              >
                Explore Teams
                <ArrowRight size={16} />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center gap-2 border border-white/20 px-6 py-3 text-xs font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:-translate-y-0.5 hover:border-white/50"
              >
                About Lunaris
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-white/10 bg-white/[0.02] px-4 py-10 sm:px-6 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-center text-xs uppercase tracking-[0.28em] text-[#D5182A] sm:text-sm sm:tracking-[0.32em]">
            Lunaris In Numbers
          </p>

          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="group border border-white/10 bg-[#070809] p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(213,24,42,0.10)] sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 text-[#D5182A]">
                <Trophy size={20} />
              </div>
              <p className="mt-4 text-3xl font-black text-white sm:text-4xl">
                {totalAchievements}+
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs sm:tracking-[0.18em]">
                Achievements
              </p>
            </div>

            <div className="group border border-white/10 bg-[#070809] p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(213,24,42,0.10)] sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 text-[#D5182A]">
                <CalendarDays size={20} />
              </div>
              <p className="mt-4 text-3xl font-black text-white sm:text-4xl">
                {totalEventsOrganized}+
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs sm:tracking-[0.18em]">
                Events Organized
              </p>
            </div>

            <div className="group border border-white/10 bg-[#070809] p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(213,24,42,0.10)] sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 text-[#D5182A]">
                <Users size={20} />
              </div>
              <p className="mt-4 text-3xl font-black text-white sm:text-4xl">
                {totalInstagramFollowers}
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs sm:tracking-[0.18em]">
                Instagram Followers
              </p>
            </div>

            <div className="group border border-white/10 bg-[#070809] p-5 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.04] hover:shadow-[0_0_25px_rgba(213,24,42,0.10)] sm:p-6">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 text-[#D5182A]">
                <Shield size={20} />
              </div>
              <p className="mt-4 text-3xl font-black text-white sm:text-4xl">
                {totalDiscordMembers}
              </p>
              <p className="mt-3 text-[11px] font-bold uppercase tracking-[0.16em] text-white/65 sm:text-xs sm:tracking-[0.18em]">
                Discord Members
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 py-16 sm:px-6 lg:px-12 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.26em] text-[#D5182A] sm:text-sm sm:tracking-[0.3em]">
                Esports
              </p>
              <h2 className="text-2xl font-black uppercase sm:text-3xl lg:text-4xl">
                Featured Teams
              </h2>
            </div>

            <Link
              href="/teams"
              className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 transition hover:text-[#D5182A] sm:text-xs sm:tracking-[0.2em]"
            >
              See All
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {featuredTeams.map((team) => {
              const game = games.find((g) => g.slug === team.game_slug);

              return (
                <Link
                  key={team.id}
                  href={`/teams/${team.slug}`}
                  className="group relative overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(213,24,42,0.12)]"
                >
                  <div className="relative">
                    <Image
                      src={team.image || "/images/logo/lunaris-logo.png"}
                      alt={team.name}
                      width={900}
                      height={1200}
                      className="h-[320px] w-full object-cover object-top transition duration-700 group-hover:scale-[1.08] sm:h-[340px]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/35 to-transparent" />
                    <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(213,24,42,0.16),transparent_58%)]" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 p-5">
                    

                    <h3 className="text-2xl font-black uppercase text-white">
                      {team.name}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-sm text-white/70">
                      {team.description || "Competitive roster under Lunaris Esports."}
                    </p>

                    <div className="mt-4 h-[2px] w-0 bg-[#D5182A] transition-all duration-300 group-hover:w-16" />
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-4 py-16 sm:px-6 lg:px-12 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.26em] text-[#D5182A] sm:text-sm sm:tracking-[0.3em]">
                Media Power
              </p>
              <h2 className="text-2xl font-black uppercase sm:text-3xl lg:text-4xl">
                Content Creators
              </h2>
            </div>

            <Link
              href="/creators"
              className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 transition hover:text-[#D5182A] sm:text-xs sm:tracking-[0.2em]"
            >
              See All
            </Link>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
            {creators.length ? (
              creators.slice(0, 4).map((creator) => (
                <div
                  key={creator.id}
                  className="group relative overflow-hidden border border-white/10 bg-white/[0.03] transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(213,24,42,0.15)]"
                >
                  <div className="relative">
                    <Image
                      src={creator.image || "/images/logo/lunaris-logo.png"}
                      alt={creator.name}
                      width={900}
                      height={1200}
                      className="h-[420px] w-full object-cover object-top transition duration-700 group-hover:scale-[1.08] sm:h-[430px]"
                    />
                    <div className="absolute inset-0 bg-black/35 transition duration-300 group-hover:bg-black/20" />
                    <div className="absolute inset-0 opacity-0 transition duration-300 group-hover:opacity-100 bg-[radial-gradient(circle_at_center,rgba(213,24,42,0.18),transparent_60%)]" />
                  </div>

                  <div className="absolute inset-x-0 bottom-0 z-20 bg-gradient-to-t from-black/95 via-black/75 to-transparent px-5 pb-5 pt-24">
                    <h3 className="text-2xl font-black uppercase text-white">
                      {creator.name}
                    </h3>

                    <p className="mt-2 text-xs uppercase tracking-[0.2em] text-[#D5182A]">
                      {creator.role || "Content Creator"}
                    </p>

                    {[creator.platform, creator.followers].filter(Boolean).length ? (
                      <p className="mt-2 text-sm text-white/75">
                        {[creator.platform, creator.followers]
                          .filter(Boolean)
                          .join(" • ")}
                      </p>
                    ) : null}

                    {creator.bio ? (
                      <p className="mt-2 line-clamp-2 text-sm text-white/65">
                        {creator.bio}
                      </p>
                    ) : null}

                    <div className="mt-4 flex flex-wrap items-center gap-4">
                      {creator.instagram ? (
                        <a
                          href={creator.instagram}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="Instagram"
                        >
                          <Instagram size={18} />
                        </a>
                      ) : null}

                      {creator.youtube ? (
                        <a
                          href={creator.youtube}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="YouTube"
                        >
                          <Youtube size={18} />
                        </a>
                      ) : null}

                      {creator.twitch ? (
                        <a
                          href={creator.twitch}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="Twitch"
                        >
                          <Twitch size={18} />
                        </a>
                      ) : null}

                      {creator.facebook ? (
                        <a
                          href={creator.facebook}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="Facebook"
                        >
                          <Facebook size={18} />
                        </a>
                      ) : null}

                      {creator.tiktok ? (
                        <a
                          href={creator.tiktok}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="TikTok"
                        >
                          <span className="text-[11px] font-black uppercase tracking-[0.12em]">
                            TikTok
                          </span>
                        </a>
                      ) : null}

                      {creator.kick ? (
                        <a
                          href={creator.kick}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="Kick"
                        >
                          <span className="text-[11px] font-black uppercase tracking-[0.12em]">
                            Kick
                          </span>
                        </a>
                      ) : null}

                      {creator.x ? (
                        <a
                          href={creator.x}
                          target="_blank"
                          rel="noreferrer"
                          className="text-white transition hover:scale-110 hover:text-[#D5182A]"
                          aria-label="X"
                        >
                          <span className="text-[11px] font-black uppercase tracking-[0.12em]">
                            X
                          </span>
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-white/50">
                No creators yet.
              </div>
            )}
          </div>
        </div>
      </section>

      {upcomingMatches.length ? (
        <section className="px-4 py-16 sm:px-6 lg:px-12 lg:py-18">
          <div className="mx-auto max-w-7xl">
            <div className="mb-8 flex items-end justify-between gap-4">
              <div>
                <p className="mb-2 text-xs uppercase tracking-[0.26em] text-[#D5182A] sm:text-sm sm:tracking-[0.3em]">
                  Schedule
                </p>
                <h2 className="text-2xl font-black uppercase sm:text-3xl lg:text-4xl">
                  Upcoming Matches
                </h2>
              </div>

              <Link
                href="/matches"
                className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 transition hover:text-[#D5182A] sm:text-xs sm:tracking-[0.2em]"
              >
                See All
              </Link>
            </div>

            <div className="space-y-4">
              {upcomingMatches.map((match) => {
  const team = teams.find((t) => t.slug === match.team_slug);
  const teamName = team?.name || match.team_slug || "Lunaris";
  const isSingleMatch = Boolean(match.opponent);

  return (
    <div
      key={match.id}
      className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:bg-white/[0.05] hover:shadow-[0_0_28px_rgba(213,24,42,0.10)] sm:p-6"
    >
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-[180px_180px_1fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/35">
            Date
          </p>
          <p className="mt-2 text-sm font-medium text-white/80">
            {formatDate(match.match_date)}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/35">
            Team
          </p>
          <p className="mt-2 text-sm font-black uppercase text-[#D5182A]">
            {teamName}
          </p>
        </div>

        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-white/35">
            Tournament
          </p>

          {isSingleMatch ? (
            <>
              <p className="mt-2 text-lg font-black uppercase text-white transition duration-300 group-hover:translate-x-1">
                Vs {match.opponent}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {match.event ? (
                  <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#ff6675]">
                    {match.event}
                  </span>
                ) : null}

                <AddToCalendarButton
                  title={`${teamName} vs ${match.opponent || "match"}`}
                  date={match.match_date}
                  description={`Upcoming match for ${teamName}${match.event ? ` at ${match.event}` : ""}.`}
                  location={match.event || ""}
                />
              </div>
            </>
          ) : (
            <>
              <p className="mt-2 text-lg font-black uppercase text-white transition duration-300 group-hover:translate-x-1">
                {match.event || "-"}
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                <AddToCalendarButton
                  title={`${teamName} - ${match.event || "upcoming match"}`}
                  date={match.match_date}
                  description={`Upcoming match for ${teamName}.`}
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
        </section>
      ) : null}

      <section className="border-y border-white/10 bg-white/[0.02] px-4 py-16 sm:px-6 lg:px-12 lg:py-18">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-xs uppercase tracking-[0.26em] text-[#D5182A] sm:text-sm sm:tracking-[0.3em]">
                Results
              </p>
              <h2 className="text-2xl font-black uppercase sm:text-3xl lg:text-4xl">
                Latest Achievements
              </h2>
            </div>

            <Link
              href="/achievements"
              className="shrink-0 text-[11px] font-bold uppercase tracking-[0.18em] text-white/60 transition hover:text-[#D5182A] sm:text-xs sm:tracking-[0.2em]"
            >
              See All
            </Link>
          </div>

          <div className="space-y-2">
            {latestAchievements.length ? (
              latestAchievements.map((item) => {
                const team = teams.find((t) => t.slug === item.team_slug);
                const { icon, color } = getPlacementBadge(item.placement);

                return (
                  <div
                    key={item.id}
                    className="group grid gap-3 border-b border-white/10 py-5 transition duration-300 hover:bg-white/[0.02] md:grid-cols-[130px_130px_160px_160px_1fr] md:items-center lg:grid-cols-[140px_140px_180px_180px_1fr]"
                  >
                    <div className="text-sm text-white/50">
                      {formatDate(item.achievement_date)}
                    </div>

                    <div className={`flex items-center gap-3 font-bold uppercase ${color}`}>
                      <span className="text-xl transition duration-300 group-hover:scale-110">
                        {icon}
                      </span>
                      <span>{item.placement || "-"}</span>
                    </div>

                    <div className="text-sm font-semibold uppercase text-[#D5182A]">
                      {team?.name || item.team_slug}
                    </div>

                    <div className="text-sm font-semibold uppercase text-white/80">
                      {item.title}
                    </div>

                    <div className="font-bold text-white">
                      {item.event || "-"}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-xl border border-white/10 bg-white/[0.02] p-6 text-white/50">
                No achievements yet.
              </div>
            )}
          </div>
        </div>
      </section>

            <section className="border-t border-white/10 bg-[radial-gradient(circle_at_top,rgba(213,24,42,0.08),transparent_38%),linear-gradient(90deg,#0b0c0d_0%,#121316_50%,#17181b_100%)] px-4 py-14 sm:px-6 lg:px-12 lg:py-18">
        <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <div className="relative overflow-hidden border border-white/10 bg-white/[0.02] px-6 py-10 sm:px-10 sm:py-14">
            <h2 className="pointer-events-none absolute left-6 top-1/2 -translate-y-1/2 text-[54px] font-black uppercase leading-none text-transparent opacity-20 [-webkit-text-stroke:1px_rgba(255,255,255,0.12)] sm:left-10 sm:text-[110px] lg:text-[130px]">
              Follow
            </h2>

            <div className="relative z-10">
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
                Stay Connected
              </p>

              <p className="max-w-xl text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
                Follow Lunaris Across Our Main Platforms To Track Team Results,
                Creator Content, Community Updates, And Upcoming Activations.
              </p>
            </div>
          </div>

          <div>
            <p className="mb-5 text-xs font-bold uppercase tracking-[0.18em] text-white/55">
              @Lunaris Esports
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="https://x.com/Lunaris_Esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="x"
              >
                <span className="text-sm font-black">X</span>
              </a>

              <a
                href="https://www.instagram.com/lunaris.esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="instagram"
              >
                <Instagram size={20} />
              </a>

              <a
                href="https://www.youtube.com/@LUNARIS.Esport"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="youtube"
              >
                <Youtube size={20} />
              </a>

              <a
                href="https://discord.com/invite/lunaris-esports"
                target="_blank"
                rel="noreferrer"
                className="flex h-14 w-14 items-center justify-center border border-white/10 bg-white/[0.03] text-white transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:text-[#D5182A]"
                aria-label="discord"
              >
                <MessageCircle size={20} />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[radial-gradient(circle_at_top,rgba(213,24,42,0.07),transparent_30%),#070809] px-4 py-16 sm:px-6 lg:px-12 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-start">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#D5182A]">
              Trusted By
            </p>

            <h2 className="mt-3 text-4xl font-black uppercase leading-none sm:text-6xl">
              Our <span className="text-[#D5182A]">Partners</span>
            </h2>

            <p className="mt-5 max-w-md text-sm leading-7 text-white/72 sm:text-base sm:leading-8">
              Meet the brands that support Lunaris through Esports,
              Community Growth, Creator Activations, And Gaming Culture.
            </p>

            <div className="mt-8 max-w-md border border-white/10 bg-[linear-gradient(135deg,rgba(255,255,255,0.03)_0%,rgba(255,255,255,0.015)_100%)] p-8 sm:p-10">
              <h3 className="text-3xl font-black uppercase leading-tight text-white">
                Become A Partner Of Lunaris Esports
              </h3>

              <a
                href="/contact"
                className="mt-8 inline-flex items-center gap-2 border border-[#D5182A] bg-[#D5182A] px-6 py-4 text-xs font-bold uppercase tracking-[0.2em] text-white transition duration-300 hover:bg-transparent hover:text-[#D5182A]"
              >
                Get In Touch
                <ArrowRight size={16} />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-x-8 gap-y-10 sm:grid-cols-3">
            {partners.length ? (
              partners.slice(0, 9).map((partner) => (
                <a
                  key={partner.id}
                  href={partner.website || "#"}
                  target="_blank"
                  rel="noreferrer"
                  className="flex min-h-[90px] items-center justify-center border border-white/5 bg-white/[0.02] px-4 py-6 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/25 hover:bg-white/[0.04]"
                >
                  {partner.logo ? (
                    <Image
                      src={partner.logo}
                      alt={partner.name}
                      width={190}
                      height={90}
                      className="max-h-16 w-auto object-contain transition duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <span className="text-center text-lg font-black uppercase text-white/80">
                      {partner.name}
                    </span>
                  )}
                </a>
              ))
            ) : (
              <div className="col-span-full text-white/55">No partners yet.</div>
            )}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}