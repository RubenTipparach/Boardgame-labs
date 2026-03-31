/**
 * Core game engine types.
 * Every game module must conform to the GameModule interface.
 * All functions are pure and stateless — they run in both
 * the browser (for optimistic UI) and Cloud Functions (for authoritative validation).
 */

export interface GameModule<
  TState = unknown,
  TAction = unknown,
  TOptions = unknown,
  TView = unknown,
> {
  /** Create the initial game state from setup options. */
  setup: (options: TOptions) => TState;

  /** Return the list of legal actions for a given player. */
  actions: (state: TState, playerId: string) => TAction[];

  /** Validate and apply a move, returning the new state. Throws on invalid move. */
  move: (state: TState, playerId: string, action: TAction) => TState;

  /** Filter the game state for what a specific player is allowed to see. */
  view: (state: TState, playerId: string) => TView;

  /** Return the current game status: phase, active players, winner. */
  status: (state: TState) => GameStatus;
}

export interface GameStatus {
  phase: "waiting" | "active" | "finished";
  activePlayerIds: string[];
  winnerId?: string | null;
  result?: string;
}

/** Metadata for the game gallery catalog. */
export interface GameCatalogEntry {
  id: string;
  title: string;
  description: string;
  minPlayers: number;
  maxPlayers: number;
  estimatedMinutes: [number, number];
  tags: string[];
  coverImage: string;
  complexity: "light" | "medium" | "heavy";
}

/** Shape of a game document in Firestore. */
export interface GameDocument {
  gameType: string;
  status: "waiting" | "active" | "finished" | "abandoned";
  players: string[];
  activePlayerId: string | null;
  winnerId: string | null;
  moveCount: number;
  state: unknown;
  createdAt: unknown;
  updatedAt: unknown;
}

/** Shape of a move document in Firestore. */
export interface MoveDocument {
  playerId: string;
  action: unknown;
  stateSnapshot?: unknown;
  createdAt: unknown;
}
