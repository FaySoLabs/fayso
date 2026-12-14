import {
  $,
  Slot,
  component$,
  useContextProvider,
  useStore,
} from "@qwik.dev/core";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import {
  ThemeActionsContext,
  ThemeContext,
  type ThemeMode,
  type ThemeState,
} from "../context/theme.context";

const THEME_ORDER: readonly ThemeMode[] = ["system", "light", "dark"];

export default component$(() => {
  const theme = useStore<ThemeState>({ mode: "system" });

  const cycleTheme$ = $(() => {
    const next =
      THEME_ORDER[(THEME_ORDER.indexOf(theme.mode) + 1) % THEME_ORDER.length] ??
      "system";
    theme.mode = next;
  });

  useContextProvider(ThemeContext, theme);
  useContextProvider(ThemeActionsContext, { cycleTheme$ });

  return (
    <div
      class="fs-app-shell"
      data-theme={theme.mode === "system" ? undefined : theme.mode}
    >
      <div class="fs-scroll-progress" aria-hidden="true" />
      <Navbar />
      <main>
        <Slot />
      </main>
      <Footer />
    </div>
  );
});
