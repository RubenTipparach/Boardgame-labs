import { onCall, HttpsError } from "firebase-functions/v2/https";
import { initializeApp } from "firebase-admin/app";
import { getFirestore } from "firebase-admin/firestore";

initializeApp();
const db = getFirestore();

/** Create a new game instance. */
export const createGame = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Must be signed in");
  }

  const { gameType, options } = request.data as {
    gameType: string;
    options?: Record<string, unknown>;
  };

  // TODO: Load game module, call setup(), write to Firestore
  const gameRef = db.collection("games").doc();
  await gameRef.set({
    gameType,
    status: "waiting",
    players: [request.auth.uid],
    activePlayerId: null,
    winnerId: null,
    moveCount: 0,
    state: options ?? {},
    createdAt: new Date(),
    updatedAt: new Date(),
  });

  return { gameId: gameRef.id };
});

/** Join an existing game. */
export const joinGame = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Must be signed in");
  }

  const { gameId } = request.data as { gameId: string };

  // TODO: Add player, start game if seats filled
  const gameRef = db.collection("games").doc(gameId);
  const gameDoc = await gameRef.get();

  if (!gameDoc.exists) {
    throw new HttpsError("not-found", "Game not found");
  }

  return { success: true };
});

/** Submit a move in a game. */
export const submitMove = onCall(async (request) => {
  if (!request.auth) {
    throw new HttpsError("unauthenticated", "Must be signed in");
  }

  const { gameId, action } = request.data as {
    gameId: string;
    action: Record<string, unknown>;
  };

  // TODO: Load game state, validate move, apply, write back
  const gameRef = db.collection("games").doc(gameId);
  const gameDoc = await gameRef.get();

  if (!gameDoc.exists) {
    throw new HttpsError("not-found", "Game not found");
  }

  void action;
  return { success: true };
});
