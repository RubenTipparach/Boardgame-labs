import type { GameCatalogEntry } from "@/lib/engine/types";
import { GameCard } from "./game-card";

export function GameGallery({ games }: { games: GameCatalogEntry[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {games.map((game) => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
