"use client";

import { useMemo, useState } from "react";
import AddToCalendarButton from "@/components/add-to-calendar-button";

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

export default function MatchesClient({
  matches,
  teams,
}: {
  matches: Match[];
  teams: Team[];
}) {
  const [tab, setTab] = useState<"upcoming" | "past">("upcoming");

  const upcomingMatches = useMemo(
    () =>
      matches
        .filter((item) => item.status === "upcoming")
        .sort((a, b) => {
          const dateA = a.match_date ? new Date(a.match_date).getTime() : 0;
          const dateB = b.match_date ? new Date(b.match_date).getTime() : 0;
          return dateA - dateB;
        }),
    [matches]
  );

  const pastMatches = useMemo(
    () =>
      matches
        .filter((item) => item.status === "past")
        .sort((a, b) => {
          const dateA = a.match_date ? new Date(a.match_date).getTime() : 0;
          const dateB = b.match_date ? new Date(b.match_date).getTime() : 0;
          return dateB - dateA;
        }),
    [matches]
  );

  const visibleMatches = tab === "upcoming" ? upcomingMatches : pastMatches;

  return (
    <>
      <section className="border-b border-white/10 px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl text-center">
          <p className="mb-3 text-sm uppercase tracking-[0.3em] text-[#D5182A]">
            schedule
          </p>
          <h1 className="text-4xl font-black uppercase sm:text-6xl">
            watch our matches
          </h1>
          <p className="mx-auto mt-5 max-w-3xl text-white/65">
            Follow lunaris through upcoming tournaments, scheduled matches, and
            past results.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-10 grid grid-cols-2 border-b border-white/10">
            <button
              onClick={() => setTab("upcoming")}
              className={`relative pb-4 text-center text-2xl font-black uppercase transition ${
                tab === "upcoming"
                  ? "text-[#D5182A]"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              upcoming
              {tab === "upcoming" ? (
                <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#D5182A]" />
              ) : null}
            </button>

            <button
              onClick={() => setTab("past")}
              className={`relative pb-4 text-center text-2xl font-black uppercase transition ${
                tab === "past"
                  ? "text-[#D5182A]"
                  : "text-white/40 hover:text-white/70"
              }`}
            >
              past results
              {tab === "past" ? (
                <span className="absolute inset-x-0 bottom-[-1px] h-[2px] bg-[#D5182A]" />
              ) : null}
            </button>
          </div>

          <div className="space-y-4">
            {visibleMatches.length ? (
              visibleMatches.map((item) => {
                const team = teams.find((t) => t.slug === item.team_slug);
                const teamName = team?.name || item.team_slug || "Lunaris";
                const isSingleMatch = Boolean(item.opponent);

                return (
                  <div
                    key={item.id}
                    className="rounded-xl border border-white/10 bg-white/[0.02] p-5 transition duration-300 hover:border-[#D5182A]/40 hover:bg-white/[0.04]"
                  >
                    <div className="grid gap-5 lg:grid-cols-[180px_200px_1fr] lg:items-center">
                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                          date
                        </p>
                        <p className="mt-2 text-sm font-medium text-white/80">
                          {formatDate(item.match_date)}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                          team
                        </p>
                        <p className="mt-2 text-sm font-black uppercase text-[#D5182A]">
                          {teamName}
                        </p>
                      </div>

                      <div>
                        <p className="text-xs uppercase tracking-[0.2em] text-white/35">
                          tournament
                        </p>

                        {isSingleMatch ? (
                          <>
                            <p className="mt-2 text-lg font-black uppercase text-white">
                              vs {item.opponent}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {item.event ? (
                                <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.15em] text-[#ff5a6b]">
                                  {item.event}
                                </span>
                              ) : null}

                              {tab === "upcoming" ? (
                                <AddToCalendarButton
                                  title={`${teamName} vs ${item.opponent || "match"}`}
                                  date={item.match_date}
                                  description={`Upcoming match for ${teamName}${item.event ? ` at ${item.event}` : ""}.`}
                                  location={item.event || ""}
                                />
                              ) : null}

                              {tab === "past" && item.score ? (
                                <span className="rounded-full border border-white/15 bg-white/[0.04] px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-white">
                                  {item.score}
                                </span>
                              ) : null}

                              {tab === "past" && item.result ? (
                                <span
                                  className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${getResultBadge(
                                    item.result
                                  )}`}
                                >
                                  {item.result}
                                </span>
                              ) : null}

                              {tab === "past" && item.placement ? (
                                <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5a6b]">
                                  {item.placement}
                                </span>
                              ) : null}
                            </div>
                          </>
                        ) : (
                          <>
                            <p className="mt-2 text-lg font-black uppercase text-white">
                              {item.event || "-"}
                            </p>

                            <div className="mt-3 flex flex-wrap items-center gap-2">
                              {tab === "upcoming" ? (
                                <AddToCalendarButton
                                  title={`${teamName} - ${item.event || "upcoming match"}`}
                                  date={item.match_date}
                                  description={`Upcoming match for ${teamName}.`}
                                  location={item.event || ""}
                                />
                              ) : null}

                              {tab === "past" && item.result ? (
                                <span
                                  className={`rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] ${getResultBadge(
                                    item.result
                                  )}`}
                                >
                                  {item.result}
                                </span>
                              ) : null}

                              {tab === "past" && item.placement ? (
                                <span className="rounded-full border border-[#D5182A]/30 bg-[#D5182A]/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.12em] text-[#ff5a6b]">
                                  {item.placement}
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
              <div className="py-12 text-center text-white/50">
                no {tab === "upcoming" ? "upcoming matches" : "past results"} yet
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}