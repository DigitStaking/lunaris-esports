import Image from "next/image";
import Navbar from "@/components/navbar";
import Footer from "@/components/footer";
import { createServerSupabase } from "@/lib/supabase-server";

const coreTeam = [
  {
    name: "Marouane Chtioui",
    role: "Founder & CEO",
    image: "/images/about/marouane.png",
    points: [
      "Electromechanical engineer.",
      "2+ years in esports, organizing tournaments and events.",
      "Experience working with international agencies and Paladins DAO.",
      "Leading Lunaris vision, growth, and partnerships.",
    ],
  },
  {
    name: "Oussama Hasnany",
    role: "Co-Founder & COO",
    image: "/images/about/oussamaa.jpg",
    points: [
      "Founder of Ostora Studio.",
      "Organized 10+ esports tournaments and online events.",
      "Built a creator network reaching 10M+ followers.",
      "Supports operations, structure, and execution.",
    ],
  },
  {
    name: "Harit Ahmouch",
    role: "Community Manager",
    image: "/images/about/harittt.jpg",
    points: [
      "Content creator since 2012.",
      "Active in esports and tournament organization since 2018.",
      "Creates gaming news, reviews, and esports coverage.",
      "Recognized figure in the Moroccan gaming scene.",
    ],
  },
  {
    name: "Nizar Bouriri",
    role: "Mobile Manager",
    image: "/images/about/NAZ.jpg",
    points: [
      "4+ years of experience managing multiple esports teams.",
      "2+ years organizing esports tournaments and events.",
      "Experienced in managing competitive players and content creators.",
      "Focused on roster development, performance, and team structure.",
    ],
  },
];

type Partner = {
  id: number;
  name: string;
  logo: string | null;
  website: string | null;
};

function repeatedPartners(partners: Partner[], times = 2) {
  return Array.from({ length: times }).flatMap(() => partners);
}

export default async function AboutPage() {
  const supabase = await createServerSupabase();

  const { data: achievementsData } = await supabase
    .from("achievements")
    .select("id");

  const { data: teamsData } = await supabase.from("teams").select("id");
  const { data: statsData } = await supabase
  .from("site_stats")
  .select("*")
  .limit(1)
  .single();
  const { data: partnersData } = await supabase
    .from("partners")
    .select("*")
    .order("id", { ascending: true });

  const totalAchievements = achievementsData?.length ?? 0;
  const totalTeams = teamsData?.length ?? 0;
  const partners = (partnersData ?? []) as Partner[];
  const marqueePartners = repeatedPartners(partners, 3);
  const totalEventsOrganized = statsData?.total_events_organized ?? 23;
  const totalPlayersAcrossEvents = statsData?.total_players_reached ?? 1514;
  const totalInstagramFollowers = statsData?.total_instagram_followers ?? "32K+";
  const totalDiscordMembers = statsData?.total_discord_members ?? "3.3K+";
  const totalMonthlyViews = statsData?.total_monthly_views ?? "4M+";
  return (
    <main className="min-h-screen bg-[#0A0B0C] text-[#F5F5F5]">
      <Navbar />

      <section className="relative overflow-hidden border-b border-white/10 px-6 py-20 lg:px-12">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(213,24,42,0.22),transparent_38%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:46px_46px] opacity-20" />
        <div className="absolute -left-24 top-16 h-56 w-56 rounded-full bg-[#D5182A]/10 blur-3xl animate-pulse" />
        <div className="absolute -right-24 bottom-10 h-64 w-64 rounded-full bg-white/5 blur-3xl animate-pulse" />

        <div className="relative mx-auto max-w-7xl">
          <p className="mb-4 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
            About Lunaris
          </p>

          <h1 className="max-w-6xl text-5xl font-black uppercase leading-[0.92] sm:text-7xl">
            Building Competitive Esports And Gaming Culture In Morocco
          </h1>

          <p className="mt-6 max-w-3xl text-base leading-8 text-white/72 sm:text-lg">
            Lunaris Esports is a Moroccan esports organization built around
            competition, structure, and long term growth. Backed and operated by
            MetaRealm, Lunaris combines pro teams, community building, and
            strong execution to create one of the most ambitious gaming brands
            in Morocco.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-5">
            <div className="group border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_25px_rgba(213,24,42,0.12)]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D5182A]">
                Teams
              </p>
              <p className="mt-3 text-4xl font-black uppercase">{totalTeams}+</p>
              <p className="mt-2 text-sm text-white/65">
                Active competitive divisions.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_25px_rgba(213,24,42,0.12)]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D5182A]">
                Achievements
              </p>
              <p className="mt-3 text-4xl font-black uppercase">
                {totalAchievements}+
              </p>
              <p className="mt-2 text-sm text-white/65">
                Results added across our teams.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_25px_rgba(213,24,42,0.12)]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D5182A]">
                Events
              </p>
              <p className="mt-3 text-4xl font-black uppercase">
                {totalEventsOrganized}+
              </p>
              <p className="mt-2 text-sm text-white/65">
                Organized events and game nights.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_25px_rgba(213,24,42,0.12)]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D5182A]">
                Players Reached
              </p>
              <p className="mt-3 text-4xl font-black uppercase">
                {totalPlayersAcrossEvents}+
              </p>
              <p className="mt-2 text-sm text-white/65">
                Participants across organized events.
              </p>
            </div>

            <div className="group border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_25px_rgba(213,24,42,0.12)]">
              <p className="text-sm uppercase tracking-[0.2em] text-[#D5182A]">
                Community
              </p>
              <p className="mt-3 text-4xl font-black uppercase">
                {totalDiscordMembers}
              </p>
              <p className="mt-2 text-sm text-white/65">
                Discord members and growing.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[1fr_1fr]">
          <div className="group border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:border-[#D5182A]/40 hover:bg-white/[0.04]">
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-[#D5182A]">
              Who We Are
            </p>
            <h2 className="text-4xl font-black uppercase">A Modern Esports Brand</h2>

            <p className="mt-5 text-base leading-8 text-white/75">
              Lunaris is more than a team. It is a structured gaming brand built
              to connect competitive performance, community energy, and brand
              opportunities under one strong identity.
            </p>

            <p className="mt-4 text-base leading-8 text-white/75">
              With teams across multiple titles and a growing presence in the
              Moroccan gaming scene, Lunaris is positioned as both a
              competitive force and a media-driven esports brand.
            </p>
          </div>

          <div className="group border border-white/10 bg-white/[0.03] p-8 transition duration-300 hover:border-[#D5182A]/40 hover:bg-white/[0.04]">
            <p className="mb-3 text-sm uppercase tracking-[0.28em] text-[#D5182A]">
              Mission & Goals
            </p>
            <h2 className="text-4xl font-black uppercase">Where We Are Going</h2>

            <ul className="mt-5 space-y-4 text-base leading-8 text-white/75">
              <li>• Develop Moroccan esports talent and nurture emerging players.</li>
              <li>• Build stronger competitive rosters across major titles.</li>
              <li>• Grow Lunaris into one of the strongest gaming brands in Morocco.</li>
              <li>• Create long term value for communities, players, and partners.</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-white/[0.02] px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
            Social Proof
          </p>
          <h2 className="text-4xl font-black uppercase sm:text-5xl">
            Presence, Reach, And Performance
          </h2>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="group border border-white/10 bg-[#0A0B0C] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:shadow-[0_0_24px_rgba(213,24,42,0.10)]">
              <p className="text-5xl font-black text-white">
                {totalInstagramFollowers}
              </p>
              <p className="mt-3 text-lg font-bold text-white/85">
                Instagram Followers
              </p>
            </div>

            <div className="group border border-white/10 bg-[#0A0B0C] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:shadow-[0_0_24px_rgba(213,24,42,0.10)]">
              <p className="text-5xl font-black text-white">
                {totalDiscordMembers}
              </p>
              <p className="mt-3 text-lg font-bold text-white/85">
                Discord Members
              </p>
            </div>

            <div className="group border border-white/10 bg-[#0A0B0C] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:shadow-[0_0_24px_rgba(213,24,42,0.10)]">
              <p className="text-5xl font-black text-white">
                {totalMonthlyViews}
              </p>
              <p className="mt-3 text-lg font-bold text-white/85">
                Monthly Views
              </p>
            </div>

            <div className="group border border-white/10 bg-[#0A0B0C] p-6 text-center transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/40 hover:shadow-[0_0_24px_rgba(213,24,42,0.10)]">
              <p className="text-5xl font-black text-white">13-34</p>
              <p className="mt-3 text-lg font-bold text-white/85">
                Core Audience Age
              </p>
            </div>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3 items-stretch">
            <div className="h-full border border-white/10 bg-[#0A0B0C] p-6 transition duration-300 hover:border-[#D5182A]/35">
              <h3 className="text-2xl font-black uppercase">Competitive Side</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
                <li>• Active competitive teams across multiple titles.</li>
                <li>• Lunaris also operates with an academy approach for player development.</li>
                <li>• Our male and female Valorant teams are originally academy teams built to grow step by step.</li>
                <li>• They have their own coach, structured practice sessions, and support in learning the basics of competitive play.</li>
                <li>• The goal is not only to compete, but to teach players how to improve and become professional over time.</li>
              </ul>
            </div>

            <div className="h-full border border-white/10 bg-[#0A0B0C] p-6 transition duration-300 hover:border-[#D5182A]/35">
              <h3 className="text-2xl font-black uppercase">Community Side</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
                <li>• A growing Discord community around gaming and esports.</li>
                <li>• An audience built through content, tournaments, and social media.</li>
                <li>• Strong engagement with Gen Z and young gaming audiences.</li>
                <li>• A brand identity designed to scale in both online and live spaces.</li>
              </ul>
            </div>

            <div className="h-full border border-white/10 bg-[#0A0B0C] p-6 transition duration-300 hover:border-[#D5182A]/35">
              <h3 className="text-2xl font-black uppercase">Brand Value</h3>
              <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
                <li>• Combines esports credibility with strong youth appeal.</li>
                <li>• Built for partnerships, activations, and long term brand growth.</li>
                <li>• Strong fit for gaming, tech, lifestyle, and youth-focused brands.</li>
                <li>• Designed to grow as a modern Moroccan esports organization.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm uppercase tracking-[0.35em] text-[#D5182A]">
            Team & Leadership
          </p>
          <h2 className="text-4xl font-black uppercase">The People Behind Lunaris</h2>

          <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {coreTeam.map((member) => (
              <div
                key={member.name}
                className="group flex h-full flex-col border border-white/10 bg-white/[0.03] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/45 hover:bg-white/[0.05] hover:shadow-[0_0_26px_rgba(213,24,42,0.12)]"
              >
                <div className="relative mb-5 overflow-hidden border border-white/10">
                  <Image
                    src={member.image}
                    alt={member.name}
                    width={700}
                    height={700}
                    className="h-[260px] w-full object-cover object-top transition duration-500 group-hover:scale-[1.04]"
                  />
                </div>

                <h3 className="text-2xl font-black uppercase leading-tight">
                  {member.name}
                </h3>

                <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#D5182A]">
                  {member.role}
                </p>

                <ul className="mt-5 space-y-3 text-sm leading-7 text-white/75">
                  {member.points.map((point) => (
                    <li key={point}>• {point}</li>
                  ))}
                </ul>
              </div>
            ))}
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