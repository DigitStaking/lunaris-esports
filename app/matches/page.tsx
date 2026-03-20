import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import MatchesClient from "@/components/matches-client";
import { createServerSupabase } from "@/lib/supabase-server";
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

export default async function MatchesPage() {
  const supabase = await createServerSupabase();

  const { data: matchesData } = await supabase
    .from("matches")
    .select("*")
    .order("match_date", { ascending: false });

  const { data: teamsData } = await supabase
    .from("teams")
    .select("id, name, slug");

  const matches = (matchesData ?? []) as Match[];
  const teams = (teamsData ?? []) as Team[];

  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />
      <MatchesClient matches={matches} teams={teams} />
      <Footer />
    </main>
  );
}