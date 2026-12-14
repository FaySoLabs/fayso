import { component$ } from "@qwik.dev/core";

export const Badge = component$<{ readonly label: string }>(({ label }) => (
  <span class="fs-suite-tag">{label}</span>
));
