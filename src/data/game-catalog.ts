import type { GameCatalogEntry } from "@/lib/engine/types";

export const gameCatalog: GameCatalogEntry[] = [
  {
    id: "mlem-space-agency",
    title: "MLEM: Space Agency",
    description:
      "Launch your cats into space in this push-your-luck dice game! Board your feline astronauts onto rockets, roll dice to reach distant destinations, and decide when to bail out or risk it all for glory. The further you go, the more points you score — but one bad roll and your cats come home empty-pawed.",
    minPlayers: 2,
    maxPlayers: 5,
    estimatedMinutes: [30, 45],
    tags: ["push-your-luck", "dice", "cats", "space"],
    coverImage: "/games/mlem-space-agency/cover.svg",
    complexity: "light",
  },
];
