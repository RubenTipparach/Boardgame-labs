import Link from "next/link";
import type { GameCatalogEntry } from "@/lib/engine/types";
import { Card } from "@/components/ui/card";

const complexityColors = {
  light: "bg-green-500/20 text-green-300",
  medium: "bg-yellow-500/20 text-yellow-300",
  heavy: "bg-red-500/20 text-red-300",
};

export function GameCard({ game }: { game: GameCatalogEntry }) {
  return (
    <Link href={`/games/${game.id}`}>
      <Card className="overflow-hidden transition-transform hover:scale-[1.02] hover:border-white/20">
        {/* Cover image / gradient placeholder */}
        <div className="relative h-48 bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500">
          <div className="absolute inset-0 flex items-center justify-center text-6xl">
            🚀🐱
          </div>
        </div>

        <div className="p-5">
          {/* Title + complexity badge */}
          <div className="flex items-start justify-between gap-2">
            <h3 className="text-lg font-bold text-white">{game.title}</h3>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-medium ${complexityColors[game.complexity]}`}
            >
              {game.complexity}
            </span>
          </div>

          {/* Description */}
          <p className="mt-2 text-sm text-white/60 line-clamp-3">
            {game.description}
          </p>

          {/* Meta row */}
          <div className="mt-4 flex items-center gap-4 text-xs text-white/50">
            <span>
              {game.minPlayers}–{game.maxPlayers} players
            </span>
            <span>
              {game.estimatedMinutes[0]}–{game.estimatedMinutes[1]} min
            </span>
          </div>

          {/* Tags */}
          <div className="mt-3 flex flex-wrap gap-1.5">
            {game.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/10 px-2.5 py-0.5 text-xs text-white/60"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Card>
    </Link>
  );
}
