import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lunaris Esports Achievements | Tournament Results",
  description:
    "Explore Lunaris Esports tournament achievements and results across multiple games.",
};
type Team = {
  id: number;
  name: string;
  slug: string;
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

function formatDate(dateString: string | null) {
  if (!dateString) return "-";

  const date = new Date(dateString);
  if (Number.isNaN(date.getTime())) return dateString;

  return date.toLocaleDateString("en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

function getPlacementStyle(placement: string | null) {
  const text = (placement || "").toLowerCase();
  const numberMatch = text.match(/\d+/);
  const placementNumber = numberMatch ? parseInt(numberMatch[0], 10) : null;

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

function repeatedPartners(partners: Partner[], times = 2) {
  return Array.from({ length: times }).flatMap(() => partners);
}

export default async function AchievementsPage() {
  const supabase = await createServerSupabase();

  const { data: achievementsData, error: achievementsError } = await supabase
    .from("achievements")
    .select("*");

  const { data: teamsData, error: teamsError } = await supabase
    .from("teams")
    .select("id, name, slug");

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const achievements = (achievementsData ?? []) as Achievement[];
  const teams = (teamsData ?? []) as Team[];
  const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);

  const sortedAchievements = [...achievements].sort((a, b) => {
    const dateA = a.achievement_date ? new Date(a.achievement_date).getTime() : 0;
    const dateB = b.achievement_date ? new Date(b.achievement_date).getTime() : 0;
    return dateB - dateA;
  });

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
            results
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-6xl">
            all achievements
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-white/65">
            Explore all lunaris esports achievements across every team, sorted
            from newest to oldest.
          </p>

          {achievementsError ? (
            <p className="mt-4 text-red-500">
              achievements error: {achievementsError.message}
            </p>
          ) : null}

          {teamsError ? (
            <p className="mt-2 text-red-500">
              teams error: {teamsError.message}
            </p>
          ) : null}
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-8 flex items-end justify-between">
            <h2 className="text-3xl font-black uppercase">achievement history</h2>
            <p className="text-sm uppercase tracking-[0.2em] text-white/45">
              {sortedAchievements.length} results
            </p>
          </div>

          <div className="space-y-1">
            {sortedAchievements.length ? (
              sortedAchievements.map((item) => {
                const team = teams.find((t) => t.slug === item.team_slug);
                const { icon, color } = getPlacementStyle(item.placement);

                return (
                  <div
                    key={item.id}
                    className="grid items-center border-b border-white/10 py-6 transition duration-300 hover:bg-white/[0.02] md:grid-cols-[160px_140px_180px_180px_1fr]"
                  >
                    <div className="text-sm text-white/50">
                      {formatDate(item.achievement_date)}
                    </div>

                    <div className={`flex items-center gap-3 font-bold uppercase ${color}`}>
                      <span className="text-xl">{icon}</span>
                      <span>{item.placement || "-"}</span>
                    </div>

                    <div className="text-sm font-semibold uppercase text-[#D5182A]">
                      {item.title}
                    </div>

                    <div className="font-bold text-white">
                      {item.event || "-"}
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="py-10 text-center text-white/50">
                no achievements added yet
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