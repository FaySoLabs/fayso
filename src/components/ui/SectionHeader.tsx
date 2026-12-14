import { component$ } from "@qwik.dev/core";

interface SectionHeaderProps {
  readonly kicker: string;
  readonly title: string;
  readonly lead?: string;
}

export const SectionHeader = component$<SectionHeaderProps>(
  ({ kicker, title, lead }) => (
    <div class="fs-section-head">
      <span class="fs-kicker">{kicker}</span>
      <h2 class="fs-h2">{title}</h2>
      {lead && <p class="fs-lead">{lead}</p>}
    </div>
  ),
);
