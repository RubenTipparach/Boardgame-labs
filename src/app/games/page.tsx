import { gameCatalog } from "@/data/game-catalog";
import { GameGallery } from "@/components/games/game-gallery";

export default function GamesPage() {
  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <div className="mb-10">
        <h1 className="text-4xl font-bold tracking-tight text-white">
          Game Gallery
        </h1>
        <p className="mt-3 text-lg text-white/60">
          Browse available games and start playing with friends.
        </p>
      </div>
      <GameGallery games={gameCatalog} />
    </div>
  );
}
