import type { GameModule } from "./types";

const registry = new Map<string, GameModule>();

export function registerGame(id: string, module: GameModule): void {
  registry.set(id, module);
}

export function getGameModule(id: string): GameModule | undefined {
  return registry.get(id);
}

export function listGameIds(): string[] {
  return Array.from(registry.keys());
}
