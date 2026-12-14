import { createContextId, type QRL } from "@qwik.dev/core";
import type { ThemeMode } from "../services/theme.service";

export type { ThemeMode };

export interface ThemeState {
  mode: ThemeMode;
}

export interface ThemeActions {
  cycleTheme$: QRL<() => void>;
}

export const ThemeContext = createContextId<ThemeState>("fayso.theme");
export const ThemeActionsContext = createContextId<ThemeActions>(
  "fayso.theme.actions",
);
