import Link from "next/link";

export function Header() {
  return (
    <header className="border-b border-white/10 bg-white/5 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="text-xl font-bold tracking-tight">
          Board Game Labs
        </Link>
        <nav className="flex gap-6 text-sm text-white/70">
          <Link href="/games" className="hover:text-white transition-colors">
            Games
          </Link>
        </nav>
      </div>
    </header>
  );
}
