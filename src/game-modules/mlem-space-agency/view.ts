import type { MlemGameState, MlemView } from "./types";
import { actions } from "./actions";

export function view(state: MlemGameState, playerId: string): MlemView {
  // MLEM has mostly public information — no hidden state to filter
  return {
    players: state.players,
    rocket: state.rocket,
    currentRound: state.currentRound,
    totalRounds: state.totalRounds,
    phase: state.phase,
    myPlayerId: playerId,
    lastDiceRoll: state.lastDiceRoll,
    availableActions: actions(state, playerId),
  };
}
