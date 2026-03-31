import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center px-6 py-24 text-center">
      <h1 className="text-5xl font-bold tracking-tight text-white sm:text-6xl">
        Board Game Labs
      </h1>
      <p className="mt-6 max-w-xl text-lg text-white/60">
        An async-first board game platform for playing with friends.
        Take your turn whenever you&apos;re ready — no need to be online at the same time.
      </p>
      <div className="mt-10 flex gap-4">
        <Button href="/games" variant="primary">
          Browse Games
        </Button>
      </div>
    </div>
  );
}
