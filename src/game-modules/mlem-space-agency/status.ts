import type { MlemGameState } from "./types";
import type { GameStatus } from "@/lib/engine/types";

export function status(state: MlemGameState): GameStatus {
  if (state.phase === "ended") {
    const winner = state.players.reduce((best, p) =>
      p.score > best.score ? p : best,
    );
    return {
      phase: "finished",
      activePlayerIds: [],
      winnerId: winner.id,
      result: `${winner.name} wins with ${winner.score} points!`,
    };
  }

  const activePlayerId = state.turnOrder[state.activePlayerIndex];
  return {
    phase: "active",
    activePlayerIds: activePlayerId ? [activePlayerId] : [],
  };
}
