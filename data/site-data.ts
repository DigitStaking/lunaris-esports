export type Team = {
  id: number;
  name: string;
  slug: string;
  game: string;
  description: string;
  image: string;
  gameLogo: string;
};

export type Player = {
  id: number;
  nickname: string;
  country: string;
  teamSlug: string;
  image: string;
  twitter?: string;
  instagram?: string;
  twitch?: string;
};

export type Match = {
  id: number;
  teamSlug: string;
  opponent: string;
  event: string;
  game: string;
  date: string;
  status: "upcoming" | "past";
  score?: string;
  result?: "win" | "loss";
};

export type Achievement = {
  id: number;
  teamSlug: string;
  title: string;
  event: string;
  placement: string;
  date: string;
};

export type Partner = {
  id: number;
  name: string;
  website: string;
};

export const teams: Team[] = [
  {
    id: 1,
    name: "valorant",
    slug: "valorant",
    game: "valorant",
    description: "our main competitive squad built for high-level play.",
    image: "/images/teams/valorant.jpeg",
    gameLogo: "/images/games/valorant-logo.png",
  },
  {
    id: 2,
    name: "valorant gc",
    slug: "valorant-gc",
    game: "valorant",
    description: "our game changers roster pushing women’s esports forward.",
    image: "/images/teams/valorant-gc.jpg",
    gameLogo: "/images/games/valorant-logo.png",
  },
  {
    id: 3,
    name: "free fire",
    slug: "free-fire",
    game: "free fire",
    description: "fast decisions, smart rotations, and aggressive execution.",
    image: "/images/teams/free-fire.jpeg",
    gameLogo: "/images/games/free-fire-logo.png",
  },
  {
    id: 4,
    name: "efootball",
    slug: "efootball",
    game: "efootball",
    description: "precision, consistency, and strong tournament discipline.",
    image: "/images/teams/efootball.jpeg",
    gameLogo: "/images/games/efootball-logo.png",
  },
  {
    id: 5,
    name: "fc26",
    slug: "fc26",
    game: "fc26",
    description: "next generation football competition under lunaris.",
    image: "/images/teams/fc26.jpeg",
    gameLogo: "/images/games/fc26-logo.png",
  },
];

export const players: Player[] = [
  {
    id: 1,
    nickname: "nelly",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "https://www.twitch.tv/iitsnelly",
  },
  {
    id: 2,
    nickname: "nova",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 3,
    nickname: "sky",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/sky.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 4,
    nickname: "zatrox",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/zatrox.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 5,
    nickname: "arise",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 6,
    nickname: "eagleez",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 7,
    nickname: "airfryer",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/airfryer.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 8,
    nickname: "Aavatunchi",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 9,
    nickname: "Lina",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 10,
    nickname: "Flora",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 11,
    nickname: "Soul",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 12,
    nickname: "Teddy",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 13,
    nickname: "Dido",
    country: "morocco",
    teamSlug: "valorant-gc",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 14,
    nickname: "3mi",
    country: "morocco",
    teamSlug: "valorant",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 15,
    nickname: "FARES",
    country: "morocco",
    teamSlug: "fc26",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 16,
    nickname: "Nadir",
    country: "morocco",
    teamSlug: "fc26",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 17,
    nickname: "Yettaqui",
    country: "morocco",
    teamSlug: "fc26",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 18,
    nickname: "Red37",
    country: "morocco",
    teamSlug: "efootball",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 19,
    nickname: "Walter White",
    country: "morocco",
    teamSlug: "efootball",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 20,
    nickname: "andy_wa7ch",
    country: "morocco",
    teamSlug: "free-fire",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 21,
    nickname: "RYNXX",
    country: "morocco",
    teamSlug: "free-fire",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 22,
    nickname: "Joenadir",
    country: "morocco",
    teamSlug: "free-fire",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
  {
    id: 23,
    nickname: "Yuseef",
    country: "morocco",
    teamSlug: "free-fire",
    image: "/images/players/nelly.jpeg",
    twitter: "#",
    instagram: "#",
    twitch: "#",
  },
];

export const matches: Match[] = [
  {
    id: 1,
    teamSlug: "valorant",
    opponent: "team atlas",
    event: "morocco qualifier",
    game: "valorant",
    date: "april 18, 2026",
    status: "upcoming",
  },
  {
    id: 2,
    teamSlug: "free-fire",
    opponent: "nova squad",
    event: "regional cup",
    game: "free fire",
    date: "april 22, 2026",
    status: "upcoming",
  },
  {
    id: 3,
    teamSlug: "valorant",
    opponent: "red vipers",
    event: "lunaris invitational",
    game: "valorant",
    date: "march 30, 2026",
    status: "past",
    score: "2-1",
    result: "win",
  },
  {
    id: 4,
    teamSlug: "fc26",
    opponent: "elite eleven",
    event: "weekly finals",
    game: "fc26",
    date: "march 25, 2026",
    status: "past",
    score: "1-3",
    result: "loss",
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    teamSlug: "valorant",
    title: "1st place",
    event: "lunaris qualifier finals",
    placement: "1st",
    date: "march 2026",
  },
  {
    id: 2,
    teamSlug: "valorant-gc",
    title: "top 4",
    event: "regional gc cup",
    placement: "top 4",
    date: "february 2026",
  },
  {
    id: 3,
    teamSlug: "free-fire",
    title: "top 8",
    event: "national esports cup",
    placement: "top 8",
    date: "january 2026",
  },
];

export const partners: Partner[] = [
  { id: 1, name: "brand one", website: "#" },
  { id: 2, name: "brand two", website: "#" },
  { id: 3, name: "brand three", website: "#" },
];