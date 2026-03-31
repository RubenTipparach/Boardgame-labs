import { gameCatalog } from "@/data/game-catalog";
import { Button } from "@/components/ui/button";
import { notFound } from "next/navigation";

export default async function GameDetailPage({
  params,
}: {
  params: Promise<{ gameType: string }>;
}) {
  const { gameType } = await params;
  const game = gameCatalog.find((g) => g.id === gameType);

  if (!game) {
    notFound();
  }

  return (
    <div className="mx-auto max-w-4xl px-6 py-12">
      {/* Hero */}
      <div className="relative mb-10 overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 p-10">
        <div className="relative z-10">
          <h1 className="text-4xl font-bold text-white">{game.title}</h1>
          <p className="mt-4 max-w-2xl text-lg text-white/80">
            {game.description}
          </p>
          <div className="mt-6 flex gap-4">
            <Button variant="primary">Create Game</Button>
            <Button variant="secondary">Join Game</Button>
          </div>
        </div>
      </div>

      {/* Details */}
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        <InfoCard label="Players" value={`${game.minPlayers}–${game.maxPlayers}`} />
        <InfoCard
          label="Duration"
          value={`${game.estimatedMinutes[0]}–${game.estimatedMinutes[1]} min`}
        />
        <InfoCard label="Complexity" value={game.complexity} />
        <InfoCard label="Tags" value={game.tags.join(", ")} />
      </div>
    </div>
  );
}

function InfoCard({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/5 p-4">
      <div className="text-xs font-medium text-white/40 uppercase">{label}</div>
      <div className="mt-1 text-sm font-semibold text-white capitalize">{value}</div>
    </div>
  );
}
