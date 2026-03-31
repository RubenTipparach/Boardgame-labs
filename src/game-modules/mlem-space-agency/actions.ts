import type { MlemGameState, MlemAction } from "./types";

export function actions(state: MlemGameState, playerId: string): MlemAction[] {
  const player = state.players.find((p) => p.id === playerId);
  if (!player) return [];

  const isActive = state.turnOrder[state.activePlayerIndex] === playerId;
  const result: MlemAction[] = [];

  switch (state.phase) {
    case "boarding": {
      // Players can board their cats onto the rocket
      for (const cat of player.cats) {
        if (!cat.onRocket) {
          result.push({ type: "board-cat", catId: cat.id });
        }
      }
      break;
    }
    case "rolling": {
      // Only active player can roll
      if (isActive) {
        result.push({ type: "roll-dice" });
      }
      break;
    }
    case "deciding": {
      // Players with cats on the rocket can bail out or stay
      for (const cat of player.cats) {
        if (cat.onRocket && state.rocket.passengers.includes(cat.id)) {
          result.push({ type: "bail-out", catId: cat.id });
          result.push({ type: "stay-on", catId: cat.id });
        }
      }
      break;
    }
    default:
      break;
  }

  return result;
}
