import {
  $,
  Slot,
  component$,
  useContextProvider,
  useStore,
  useVisibleTask$,
} from "@qwik.dev/core";
import { Footer } from "../components/Footer";
import { Navbar } from "../components/Navbar";
import {
  ThemeActionsContext,
  ThemeContext,
  type ThemeState,
} from "../context/theme.context";
import { getNextThemeMode, type ThemeMode } from "../services/theme.service";

const THEME_STORAGE_KEY = "fayso-theme";

function applyDocumentTheme(mode: ThemeMode) {
  if (mode === "system") {
    delete document.documentElement.dataset["theme"];
  } else {
    document.documentElement.dataset["theme"] = mode;
  }
}

export default component$(() => {
  const theme = useStore<ThemeState>({ mode: "system" });

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY);
      if (saved === "light" || saved === "dark" || saved === "system") {
        theme.mode = saved;
        applyDocumentTheme(saved);
      }
    } catch {
      // Ignore storage access errors in private browsing modes.
    }
  });

  const cycleTheme$ = $(() => {
    const next = getNextThemeMode(theme.mode);
    theme.mode = next;
    applyDocumentTheme(next);
    try {
      if (next === "system") {
        localStorage.removeItem(THEME_STORAGE_KEY);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      }
    } catch {
      // Ignore storage errors.
    }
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
