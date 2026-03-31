import type { Destination, DiceFace } from "./types";

export const DESTINATIONS: Destination[] = [
  "suborbital",
  "moon",
  "mars",
  "jupiter",
  "saturn",
  "deep-space",
];

export const DESTINATION_POINTS: Record<Destination, number> = {
  suborbital: 1,
  moon: 2,
  mars: 3,
  jupiter: 5,
  saturn: 7,
  "deep-space": 10,
};

export const DICE_FACES: DiceFace[] = [
  "thrust",
  "thrust",
  "hazard",
  "boost",
  "reroll",
  "fail",
];

export const CATS_PER_PLAYER = 3;
export const DEFAULT_TOTAL_ROUNDS = 9;
export const MAX_HAZARDS = 3;
