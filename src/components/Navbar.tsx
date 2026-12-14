import { component$, useContext } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { Monitor, Moon, Sun } from "lucide";
import { ThemeActionsContext, ThemeContext } from "../context/theme.context";
import { FaysoPrimaryMark } from "./brand/FaysoMarks";
import { Icon } from "./ui/Icon";

export const Navbar = component$(() => {
  const theme = useContext(ThemeContext);
  const { cycleTheme$ } = useContext(ThemeActionsContext);

  const themeIcon =
    theme.mode === "dark" ? Moon : theme.mode === "light" ? Sun : Monitor;

  return (
    <header class="fs-header">
      <div class="fs-container fs-header-inner">
        <Link href="/" aria-label="FaySo Home" class="fs-brand-link">
          <FaysoPrimaryMark class="fs-nav-logo" label="FaySo" />
        </Link>

        <nav class="fs-nav-links" aria-label="Primary">
          <Link href="/#services" class="fs-nav-link">
            Services
          </Link>
          <Link href="/#products" class="fs-nav-link">
            Products
          </Link>
          <Link href="/team" class="fs-nav-link">
            Team
          </Link>
          <Link href="/careers" class="fs-nav-link">
            Careers
          </Link>
          <Link href="/contact" class="fs-nav-link">
            Contact
          </Link>
        </nav>

        <div class="fs-header-actions">
          <button
            type="button"
            class="fs-link-pill fs-theme-btn"
            onClick$={cycleTheme$}
            aria-label={`Theme mode: ${theme.mode}. Click to switch.`}
            title={`Theme: ${theme.mode}`}
          >
            <Icon icon={themeIcon} size={14} />
            <span class="fs-theme-label">{theme.mode}</span>
          </button>

          <Link href="/contact" class="fs-btn fs-btn-primary fs-btn-sm">
            Get in Touch
          </Link>
        </div>
      </div>
    </header>
  );
});
