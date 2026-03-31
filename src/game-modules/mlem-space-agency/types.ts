/** Destinations the rocket can reach, ordered by distance. */
export type Destination =
  | "suborbital"
  | "moon"
  | "mars"
  | "jupiter"
  | "saturn"
  | "deep-space";

/** Possible dice face outcomes when rolling. */
export type DiceFace =
  | "thrust"
  | "hazard"
  | "boost"
  | "reroll"
  | "fail";

/** A cat (mlem) belonging to a player. */
export interface Cat {
  id: string;
  ownerId: string;
  onRocket: boolean;
}

/** A player in the game. */
export interface MlemPlayer {
  id: string;
  name: string;
  cats: Cat[];
  score: number;
}

/** The rocket state for the current round. */
export interface Rocket {
  passengers: string[]; // cat IDs currently on board
  currentDestinationIndex: number; // index into DESTINATIONS
  hazards: number; // accumulated hazards this flight
  launched: boolean;
  exploded: boolean;
}

/** Full game state. */
export interface MlemGameState {
  players: MlemPlayer[];
  rocket: Rocket;
  currentRound: number;
  totalRounds: number;
  activePlayerIndex: number;
  phase: "boarding" | "rolling" | "deciding" | "scoring" | "ended";
  lastDiceRoll: DiceFace[] | null;
  destinations: Destination[];
  turnOrder: string[]; // player IDs
}

/** Actions a player can take. */
export type MlemAction =
  | { type: "board-cat"; catId: string }
  | { type: "roll-dice" }
  | { type: "bail-out"; catId: string }
  | { type: "stay-on"; catId: string }
  | { type: "end-turn" };

/** What a player sees (MLEM has mostly public info). */
export interface MlemView {
  players: MlemPlayer[];
  rocket: Rocket;
  currentRound: number;
  totalRounds: number;
  phase: MlemGameState["phase"];
  myPlayerId: string;
  lastDiceRoll: DiceFace[] | null;
  availableActions: MlemAction[];
}

/** Options for creating a new MLEM game. */
export interface MlemSetupOptions {
  playerIds: string[];
  playerNames?: string[];
  totalRounds?: number;
}
