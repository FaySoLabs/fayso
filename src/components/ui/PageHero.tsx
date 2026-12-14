import { component$ } from "@qwik.dev/core";

interface PageHeroProps {
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
}

export const PageHero = component$<PageHeroProps>(
  ({ eyebrow, title, lead }) => (
    <section class="fs-page-hero">
      <div class="fs-container">
        <span class="fs-eyebrow">{eyebrow}</span>
        <h1 class="fs-page-title">{title}</h1>
        <p class="fs-lead">{lead}</p>
      </div>
    </section>
  ),
);
