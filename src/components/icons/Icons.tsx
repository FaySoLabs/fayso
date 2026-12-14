import { component$ } from "@qwik.dev/core";
import {
  ArrowRight,
  ExternalLink,
  Monitor,
  Moon,
  Sun,
  type IconNode,
} from "lucide";

interface LucideIconProps {
  readonly icon: IconNode;
  readonly size?: number;
  readonly strokeWidth?: number;
}

export const LucideIcon = component$<LucideIconProps>(
  ({ icon, size = 16, strokeWidth = 2 }) => (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width={strokeWidth}
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    >
      {icon.map(([tag, attrs], idx) => {
        if (tag === "path") return <path key={idx} {...attrs} />;
        if (tag === "circle") return <circle key={idx} {...attrs} />;
        if (tag === "rect") return <rect key={idx} {...attrs} />;
        if (tag === "line") return <line key={idx} {...attrs} />;
        if (tag === "polyline") return <polyline key={idx} {...attrs} />;
        if (tag === "polygon") return <polygon key={idx} {...attrs} />;
        if (tag === "ellipse") return <ellipse key={idx} {...attrs} />;
        return null;
      })}
    </svg>
  ),
);

export const ArrowRightIcon = component$(() => (
  <LucideIcon icon={ArrowRight} size={16} />
));

export const ExternalLinkIcon = component$(() => (
  <LucideIcon icon={ExternalLink} size={12} strokeWidth={2.2} />
));

export const SunIcon = component$(() => (
  <LucideIcon icon={Sun} size={14} />
));

export const MoonIcon = component$(() => (
  <LucideIcon icon={Moon} size={14} />
));

export const MonitorIcon = component$(() => (
  <LucideIcon icon={Monitor} size={14} />
));

/* Brand icons were removed in Lucide v1.x, so social marks stay self-contained */
export const SocialIcon = component$<{ readonly name: string }>(({ name }) => {
  if (name === "LinkedIn") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    );
  }
  if (name === "Instagram") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    );
  }
  if (name === "Facebook") {
    return (
      <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    );
  }
  return (
    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <path d="M4 4l11.733 16h4.267l-11.733 -16z" />
      <path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772" />
    </svg>
  );
});
