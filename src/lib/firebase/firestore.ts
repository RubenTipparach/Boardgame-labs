import {
  doc,
  getDoc,
  onSnapshot,
  collection,
  query,
  orderBy,
  type DocumentData,
} from "firebase/firestore";
import { db } from "./config";
import type { GameDocument, MoveDocument } from "@/lib/engine/types";

/** Fetch a game document by ID. */
export async function getGameDoc(
  gameId: string,
): Promise<GameDocument | null> {
  const snap = await getDoc(doc(db, "games", gameId));
  return snap.exists() ? (snap.data() as GameDocument) : null;
}

/** Subscribe to real-time game state updates. */
export function subscribeToGame(
  gameId: string,
  callback: (game: GameDocument) => void,
): () => void {
  return onSnapshot(doc(db, "games", gameId), (snap) => {
    if (snap.exists()) {
      callback(snap.data() as GameDocument);
    }
  });
}

/** Subscribe to move history for a game. */
export function subscribeToMoves(
  gameId: string,
  callback: (moves: MoveDocument[]) => void,
): () => void {
  const q = query(
    collection(db, "games", gameId, "moves"),
    orderBy("createdAt", "asc"),
  );
  return onSnapshot(q, (snap) => {
    const moves = snap.docs.map((d: DocumentData) => d.data() as MoveDocument);
    callback(moves);
  });
}
