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
  type ThemeState,
} from "../context/theme.context";
import { getNextThemeMode } from "../services/theme.service";

export default component$(() => {
  const theme = useStore<ThemeState>({ mode: "system" });

  const cycleTheme$ = $(() => {
    theme.mode = getNextThemeMode(theme.mode);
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
