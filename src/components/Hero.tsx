import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRight } from "lucide";
import { FaysoOrbitalBackdrop } from "./brand/FaysoOrbitalBackdrop";
import { Icon } from "./ui/Icon";

const STUDIO_METRICS = [
  { value: "10+", label: "Production Products" },
  { value: "7", label: "Framework UI Kits" },
  { value: "Edge", label: "Global Cloud Runtime" },
  { value: "24/7", label: "High-Availability Systems" },
] as const;

export const Hero = component$(() => {
  return (
    <section class="fs-hero fs-hero--cosmic fs-hero--editorial">
      <FaysoOrbitalBackdrop variant="hero" />

      <div class="fs-container fs-hero-editorial-inner">
        <div class="fs-hero-lockup">
          <span class="fs-eyebrow fs-eyebrow--cosmic">FaySo Labs</span>
          <span class="fs-hero-motto">
            A place where ideas become creations.
            <span class="fs-motto-bar" aria-hidden="true" />
          </span>
        </div>

        <h1 class="fs-hero-title fs-hero-title--editorial">
          Software built with{" "}
          <span class="fs-hero-title-accent fs-gradient-animate">
            clarity and conviction.
          </span>
        </h1>

        <p class="fs-hero-subtitle fs-hero-subtitle--editorial">
          We design and engineer focused business platforms, AI-native learning
          tools, and cross-framework developer ecosystems — crafted for speed,
          precision, and enduring trust.
        </p>

        <div class="fs-cta-row">
          <Link href="/#products" class="fs-btn fs-btn-primary fs-btn-glow">
            Explore Products
            <Icon icon={ArrowRight} size={16} />
          </Link>
          <Link href="/#services" class="fs-btn fs-btn-glass">
            Our Capabilities
          </Link>
        </div>
      </div>

      <div class="fs-container">
        <div class="fs-hero-hairline-metrics">
          {STUDIO_METRICS.map((m) => (
            <div key={m.label} class="fs-hairline-metric">
              <span class="fs-hairline-metric-value">{m.value}</span>
              <span class="fs-hairline-metric-label">{m.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
});
