import type { MlemGameState, MlemAction } from "./types";

export function move(
  state: MlemGameState,
  playerId: string,
  action: MlemAction,
): MlemGameState {
  // TODO: Implement move validation and state transitions
  // Each action type needs:
  //   board-cat: add cat to rocket passengers
  //   roll-dice: roll dice, apply results (thrust/hazard/boost/reroll/fail)
  //   bail-out: remove cat from rocket, score based on current destination
  //   stay-on: cat remains on rocket for next roll
  //   end-turn: advance to next player or next phase
  void playerId;
  void action;
  throw new Error("move() not yet implemented");
  return state;
}
