import type { MlemGameState, MlemSetupOptions, MlemPlayer, Cat } from "./types";
import { DESTINATIONS, CATS_PER_PLAYER, DEFAULT_TOTAL_ROUNDS } from "./constants";

export function setup(options: MlemSetupOptions): MlemGameState {
  const { playerIds, playerNames, totalRounds } = options;

  if (playerIds.length < 2 || playerIds.length > 5) {
    throw new Error("MLEM requires 2-5 players");
  }

  const players: MlemPlayer[] = playerIds.map((id, i) => {
    const cats: Cat[] = Array.from({ length: CATS_PER_PLAYER }, (_, catIdx) => ({
      id: `${id}-cat-${catIdx}`,
      ownerId: id,
      onRocket: false,
    }));

    return {
      id,
      name: playerNames?.[i] ?? `Player ${i + 1}`,
      cats,
      score: 0,
    };
  });

  return {
    players,
    rocket: {
      passengers: [],
      currentDestinationIndex: 0,
      hazards: 0,
      launched: false,
      exploded: false,
    },
    currentRound: 1,
    totalRounds: totalRounds ?? DEFAULT_TOTAL_ROUNDS,
    activePlayerIndex: 0,
    phase: "boarding",
    lastDiceRoll: null,
    destinations: [...DESTINATIONS],
    turnOrder: [...playerIds],
  };
}
