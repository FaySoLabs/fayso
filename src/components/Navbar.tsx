import { component$, useContext, useSignal } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { Menu, Monitor, Moon, Sun, X } from "lucide";
import { ThemeActionsContext, ThemeContext } from "../context/theme.context";
import { FaysoPrimaryMark } from "./brand/FaysoMarks";
import { Icon } from "./ui/Icon";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#products", label: "Products" },
  { href: "/team", label: "Team" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact" },
] as const;

export const Navbar = component$(() => {
  const theme = useContext(ThemeContext);
  const { cycleTheme$ } = useContext(ThemeActionsContext);
  const mobileOpen = useSignal(false);

  const themeIcon =
    theme.mode === "dark" ? Moon : theme.mode === "light" ? Sun : Monitor;

  return (
    <header class="fs-header">
      <div class="fs-container fs-header-inner">
        <Link
          href="/"
          aria-label="FaySo Home"
          class="fs-brand-link"
          onClick$={() => {
            mobileOpen.value = false;
          }}
        >
          <FaysoPrimaryMark class="fs-nav-logo" label="FaySo" />
        </Link>

        <nav class="fs-nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} class="fs-nav-link">
              {item.label}
            </Link>
          ))}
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

          <Link href="/contact" class="fs-btn fs-btn-primary fs-btn-sm fs-header-cta">
            Get in Touch
          </Link>

          <button
            type="button"
            class="fs-mobile-toggle"
            aria-label={mobileOpen.value ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen.value}
            onClick$={() => {
              mobileOpen.value = !mobileOpen.value;
            }}
          >
            <Icon icon={mobileOpen.value ? X : Menu} size={18} />
          </button>
        </div>
      </div>

      {mobileOpen.value && (
        <nav class="fs-mobile-drawer" aria-label="Mobile Navigation">
          <div class="fs-container fs-mobile-drawer-inner">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                class="fs-mobile-link"
                onClick$={() => {
                  mobileOpen.value = false;
                }}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/contact"
              class="fs-btn fs-btn-primary fs-mobile-cta"
              onClick$={() => {
                mobileOpen.value = false;
              }}
            >
              Get in Touch
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
});
