import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRight, Layers, ShieldCheck, Sparkles, Zap } from "lucide";
import { FaysoOrbitalBackdrop } from "./brand/FaysoOrbitalBackdrop";
import { FaysoSymbol } from "./brand/FaysoMarks";
import { Icon } from "./ui/Icon";

const ECOSYSTEM_HIGHLIGHTS = [
  {
    name: "Billease",
    role: "Retail & GST POS",
    color: "#3BA0FF",
  },
  {
    name: "AuthForest",
    role: "Zero-Trust OIDC",
    color: "#0FAE8D",
  },
  {
    name: "EdAI",
    role: "Campus AI & RAG",
    color: "#6C3BFF",
  },
  {
    name: "MockEase",
    role: "API Chaos Sandbox",
    color: "#F59E0B",
  },
  {
    name: "NoStyle UIKit",
    role: "7 Frameworks · 33+ Components",
    color: "#3BA0FF",
  },
] as const;

const METRICS = [
  { value: "10+", label: "Production Platforms" },
  { value: "7", label: "Framework UI Kits" },
  { value: "Edge", label: "Global Cloud Architecture" },
  { value: "100%", label: "Open & Modular Engineering" },
] as const;

export const Hero = component$(() => {
  return (
    <section class="fs-hero fs-hero--cosmic">
      <FaysoOrbitalBackdrop variant="hero" />

      <div class="fs-container fs-hero-grid">
        <div class="fs-hero-copy">
          <div class="fs-hero-badge-row">
            <span class="fs-eyebrow fs-eyebrow--cosmic">
              <span class="fs-pulse-dot" aria-hidden="true" />
              FaySo Labs
            </span>
            <span class="fs-hero-motto">
              A place where ideas become creations.
              <span class="fs-motto-bar" aria-hidden="true" />
            </span>
          </div>

          <h1 class="fs-hero-title fs-hero-title--cosmic">
            Software engineered with{" "}
            <span class="fs-hero-title-accent fs-gradient-animate">
              kinetic precision.
            </span>
          </h1>

          <p class="fs-hero-subtitle fs-hero-subtitle--cosmic">
            FaySo builds focused business SaaS platforms, AI-native learning
            systems, and cross-framework developer ecosystems — crafted for
            speed, visual clarity, and enduring reliability.
          </p>

          <div class="fs-cta-row fs-cta-row--left">
            <Link href="/#products" class="fs-btn fs-btn-primary fs-btn-glow">
              Explore Products
              <Icon icon={ArrowRight} size={16} />
            </Link>
            <Link href="/#services" class="fs-btn fs-btn-glass">
              Our Services
            </Link>
          </div>
        </div>

        <div class="fs-hero-stage" aria-hidden="true">
          <div class="fs-stage-card">
            <div class="fs-stage-header">
              <div class="fs-stage-brand">
                <FaysoSymbol class="fs-stage-symbol" label="" />
                <div>
                  <div class="fs-stage-title">FaySo Ecosystem</div>
                  <div class="fs-stage-sub">Unified Cloud &amp; UI Architecture</div>
                </div>
              </div>
              <span class="fs-stage-live">
                <span class="fs-pulse-dot fs-pulse-dot--jade" />
                Live Suite
              </span>
            </div>

            <div class="fs-stage-list">
              {ECOSYSTEM_HIGHLIGHTS.map((item, idx) => (
                <div
                  key={item.name}
                  class="fs-stage-row"
                  style={`--fs-row-delay: ${idx * 120}ms;`}
                >
                  <span
                    class="fs-stage-dot"
                    style={`background: ${item.color}; box-shadow: 0 0 12px ${item.color};`}
                  />
                  <span class="fs-stage-name">{item.name}</span>
                  <span class="fs-stage-role">{item.role}</span>
                </div>
              ))}
            </div>

            <div class="fs-stage-footer">
              <span class="fs-stage-pill">
                <Icon icon={Zap} size={13} />
                Edge Runtime
              </span>
              <span class="fs-stage-pill">
                <Icon icon={ShieldCheck} size={13} />
                Zero-Trust Auth
              </span>
              <span class="fs-stage-pill">
                <Icon icon={Layers} size={13} />
                Multi-Framework
              </span>
              <span class="fs-stage-pill">
                <Icon icon={Sparkles} size={13} />
                AI Ready
              </span>
            </div>
          </div>
        </div>
      </div>

      <div class="fs-container fs-hero-metrics">
        {METRICS.map((m) => (
          <div key={m.label} class="fs-metric-cell">
            <div class="fs-metric-value">{m.value}</div>
            <div class="fs-metric-label">{m.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
});
