import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import MatchesClient from "@/components/matches-client";
import { createServerSupabase } from "@/lib/supabase-server";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Lunaris Esports Matches | Upcoming and Past Games",
  description:
    "Follow Lunaris Esports matches, tournaments, and competitive results.",
};
type Team = {
  id: number;
  name: string;
  slug: string;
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

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
};

function repeatedPartners(partners: Partner[], times = 2) {
  return Array.from({ length: times }).flatMap(() => partners);
}

export default async function MatchesPage() {
  const supabase = await createServerSupabase();

  const { data: matchesData } = await supabase
    .from("matches")
    .select("*")
    .order("match_date", { ascending: false });

  const { data: teamsData } = await supabase
    .from("teams")
    .select("id, name, slug");

  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const matches = (matchesData ?? []) as Match[];
  const teams = (teamsData ?? []) as Team[];
  const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <MatchesClient matches={matches} teams={teams} />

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