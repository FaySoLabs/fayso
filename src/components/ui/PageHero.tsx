import { component$ } from "@qwik.dev/core";
import { FaysoOrbitalBackdrop } from "../brand/FaysoOrbitalBackdrop";

interface PageHeroProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
}

export const PageHero = component$<PageHeroProps>(
  ({ eyebrow, title, lead }) => (
    <section class="fs-page-hero fs-page-hero--cosmic">
      <FaysoOrbitalBackdrop variant="section" />
      <div class="fs-container fs-page-hero-inner">
        <span class="fs-eyebrow fs-eyebrow--cosmic">{eyebrow}</span>
        <h1 class="fs-page-title fs-page-title--cosmic">{title}</h1>
        <p class="fs-lead fs-lead--cosmic">{lead}</p>
      </div>
    </section>
  ),
);
