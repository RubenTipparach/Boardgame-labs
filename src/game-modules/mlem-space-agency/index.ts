import type { GameModule } from "@/lib/engine/types";
import type { MlemGameState, MlemAction, MlemSetupOptions, MlemView } from "./types";
import { setup } from "./setup";
import { actions } from "./actions";
import { move } from "./move";
import { view } from "./view";
import { status } from "./status";

export const mlemSpaceAgency: GameModule<
  MlemGameState,
  MlemAction,
  MlemSetupOptions,
  MlemView
> = {
  setup,
  actions,
  move,
  view,
  status,
};

export type { MlemGameState, MlemAction, MlemSetupOptions, MlemView } from "./types";
