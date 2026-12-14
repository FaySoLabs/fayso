export type ThemeMode = "system" | "light" | "dark";

export const THEME_ORDER: readonly ThemeMode[] = ["system", "light", "dark"];

export function getNextThemeMode(current: ThemeMode): ThemeMode {
  const nextIndex = (THEME_ORDER.indexOf(current) + 1) % THEME_ORDER.length;
  return THEME_ORDER[nextIndex] ?? "system";
}
