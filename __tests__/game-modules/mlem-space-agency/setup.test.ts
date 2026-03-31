import { describe, it, expect } from "vitest";
import { setup } from "@/game-modules/mlem-space-agency/setup";
import { CATS_PER_PLAYER, DESTINATIONS } from "@/game-modules/mlem-space-agency/constants";

describe("MLEM Space Agency - setup()", () => {
  const options = {
    playerIds: ["alice", "bob", "charlie"],
    playerNames: ["Alice", "Bob", "Charlie"],
  };

  it("creates valid initial game state", () => {
    const state = setup(options);
    expect(state).toBeDefined();
    expect(state.phase).toBe("boarding");
    expect(state.currentRound).toBe(1);
  });

  it("creates the correct number of players", () => {
    const state = setup(options);
    expect(state.players).toHaveLength(3);
  });

  it("assigns the correct number of cats per player", () => {
    const state = setup(options);
    for (const player of state.players) {
      expect(player.cats).toHaveLength(CATS_PER_PLAYER);
    }
  });

  it("initializes all scores to 0", () => {
    const state = setup(options);
    for (const player of state.players) {
      expect(player.score).toBe(0);
    }
  });

  it("sets up an empty rocket", () => {
    const state = setup(options);
    expect(state.rocket.passengers).toHaveLength(0);
    expect(state.rocket.currentDestinationIndex).toBe(0);
    expect(state.rocket.hazards).toBe(0);
    expect(state.rocket.launched).toBe(false);
    expect(state.rocket.exploded).toBe(false);
  });

  it("sets up destinations correctly", () => {
    const state = setup(options);
    expect(state.destinations).toEqual(DESTINATIONS);
  });

  it("uses default total rounds when not specified", () => {
    const state = setup(options);
    expect(state.totalRounds).toBe(9);
  });

  it("allows custom total rounds", () => {
    const state = setup({ ...options, totalRounds: 6 });
    expect(state.totalRounds).toBe(6);
  });

  it("sets turn order matching player IDs", () => {
    const state = setup(options);
    expect(state.turnOrder).toEqual(["alice", "bob", "charlie"]);
  });

  it("assigns player names correctly", () => {
    const state = setup(options);
    expect(state.players[0].name).toBe("Alice");
    expect(state.players[1].name).toBe("Bob");
    expect(state.players[2].name).toBe("Charlie");
  });

  it("uses default names when playerNames not provided", () => {
    const state = setup({ playerIds: ["a", "b"] });
    expect(state.players[0].name).toBe("Player 1");
    expect(state.players[1].name).toBe("Player 2");
  });

  it("throws for fewer than 2 players", () => {
    expect(() => setup({ playerIds: ["solo"] })).toThrow("2-5 players");
  });

  it("throws for more than 5 players", () => {
    expect(() =>
      setup({ playerIds: ["a", "b", "c", "d", "e", "f"] }),
    ).toThrow("2-5 players");
  });

  it("each cat has correct owner", () => {
    const state = setup(options);
    for (const player of state.players) {
      for (const cat of player.cats) {
        expect(cat.ownerId).toBe(player.id);
      }
    }
  });

  it("no cats are on the rocket initially", () => {
    const state = setup(options);
    for (const player of state.players) {
      for (const cat of player.cats) {
        expect(cat.onRocket).toBe(false);
      }
    }
  });
});
