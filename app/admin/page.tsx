import Link from "next/link";
import Navbar from "@/components/navbar";

const adminSections = [
  {
    title: "Games",
    href: "/admin/games",
    description: "Manage game names and logos",
  },
  {
    title: "Teams",
    href: "/admin/teams",
    description: "Add and edit teams",
  },
  {
    title: "Players",
    href: "/admin/players",
    description: "Manage player roster data",
  },
  {
    title: "Creators",
    href: "/admin/creators",
    description: "Manage creators and social links",
  },
  {
    title: "Matches",
    href: "/admin/matches",
    description: "Upcoming and past results",
  },
  {
    title: "Achievements",
    href: "/admin/achievements",
    description: "Trophies and placements",
  },
  {
    title: "Partners",
    href: "/admin/partners",
    description: "Manage partners and brand logos",
  },
  {
  title: "Stats",
  href: "/admin/stats",
  description: "Manage website numbers and counters",
},
];

export default function AdminDashboardPage() {
  return (
    <main className="min-h-screen bg-[#070809] text-white">
      <Navbar />

      <section className="border-b border-white/10 px-4 py-14 sm:px-6 lg:px-12 lg:py-20">
        <div className="mx-auto max-w-7xl">
          <p className="mb-4 text-xs uppercase tracking-[0.3em] text-[#D5182A] sm:text-sm">
            Control Center
          </p>

          <h1 className="text-4xl font-black uppercase leading-[0.95] sm:text-6xl">
            Admin Dashboard
          </h1>
        </div>
      </section>

      <section className="px-4 py-10 sm:px-6 lg:px-12 lg:py-14">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {adminSections.map((section) => (
              <Link
                key={section.title}
                href={section.href}
                className="group border border-white/10 bg-white/[0.03] p-6 transition duration-300 hover:-translate-y-1 hover:border-[#D5182A]/50 hover:bg-white/[0.05] hover:shadow-[0_0_30px_rgba(213,24,42,0.12)]"
              >
                <h2 className="text-2xl font-black uppercase text-white">
                  {section.title}
                </h2>

                <p className="mt-3 text-sm leading-7 text-white/65">
                  {section.description}
                </p>

                <div className="mt-5 h-[2px] w-0 bg-[#D5182A] transition-all duration-300 group-hover:w-16" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}