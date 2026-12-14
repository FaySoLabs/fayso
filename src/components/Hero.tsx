import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRight } from "lucide";
import { FaysoSymbol } from "./brand/FaysoMarks";
import { Icon } from "./ui/Icon";

export const Hero = component$(() => {
  return (
    <section class="fs-hero">
      <div class="fs-hero-glow" aria-hidden="true" />
      <div class="fs-container fs-hero-inner">
        <FaysoSymbol class="fs-hero-mark" label="FaySo symbol" />
        <span class="fs-eyebrow">FaySo Labs</span>
        <h1 class="fs-hero-title">
          Software crafted with{" "}
          <span class="fs-hero-title-accent">quiet precision.</span>
        </h1>
        <p class="fs-hero-subtitle">
          A software company building focused business platforms, intelligent
          learning tools, and reliable cloud services — designed for clarity,
          speed, and everyday trust.
        </p>
        <div class="fs-cta-row">
          <Link href="/#products" class="fs-btn fs-btn-primary">
            Explore Products
            <Icon icon={ArrowRight} size={16} />
          </Link>
          <Link href="/#services" class="fs-btn fs-btn-secondary">
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
});
