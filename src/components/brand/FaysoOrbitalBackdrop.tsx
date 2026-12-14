import { component$, useId } from "@qwik.dev/core";

const WATERMARK_PATH =
  "M 389,225 L 340,225 L 333,230 L 219,410 L 196,434 L 171,448 L 156,452 L 50,452 L 48,449 L 48,426 L 53,407 L 68,384 L 86,369 L 75,363 L 56,343 L 50,345 L 40,352 L 23,369 L 12,385 L 4,405 L 1,421 L 1,495 L 167,495 L 197,487 L 225,471 L 245,453 L 257,437 Z M 20,195 L 12,209 L 4,238 L 4,262 L 8,279 L 16,297 L 27,313 L 57,339 L 84,350 L 110,355 L 241,355 L 244,353 L 260,323 L 268,315 L 263,313 L 117,313 L 105,311 L 85,303 L 71,293 L 59,278 L 53,265 L 51,246 L 54,233 L 65,214 L 81,199 L 97,191 L 116,186 L 180,184 L 185,181 L 197,162 L 213,144 L 213,141 L 114,141 L 93,145 L 70,153 L 47,166 Z M 525,1 L 375,0 L 339,8 L 309,24 L 289,41 L 269,68 L 219,152 L 188,198 L 144,273 L 193,273 L 213,245 L 246,190 L 252,184 L 417,185 L 428,187 L 447,195 L 457,202 L 472,219 L 479,234 L 480,255 L 475,273 L 465,287 L 454,297 L 436,307 L 412,313 L 356,314 L 317,357 L 417,357 L 450,350 L 482,333 L 505,312 L 513,300 L 522,280 L 526,260 L 525,228 L 521,215 L 509,192 L 492,173 L 460,153 L 439,145 L 423,142 L 297,141 L 281,143 L 279,138 L 316,80 L 335,62 L 354,51 L 369,46 L 396,44 L 477,45 L 480,49 L 480,73 L 475,92 L 460,116 L 447,129 L 439,134 L 459,139 L 483,151 L 493,142 L 509,122 L 521,97 L 525,81 Z";

interface BackdropProps {
  variant?: "hero" | "banner" | "section";
}

export const FaysoOrbitalBackdrop = component$<BackdropProps>(
  ({ variant = "hero" }) => {
    const uid = useId();
    const arcGrad1 = `${uid}-arc1`;
    const arcGrad2 = `${uid}-arc2`;
    const markGrad = `${uid}-mark`;

    return (
      <div
        class={`fs-orbital-backdrop fs-orbital-backdrop--${variant}`}
        aria-hidden="true"
      >
        <div class="fs-orbital-grid" />
        <div class="fs-orbital-orb fs-orbital-orb--purple" />
        <div class="fs-orbital-orb fs-orbital-orb--blue" />

        <svg
          class="fs-orbital-svg"
          viewBox="0 0 1440 720"
          preserveAspectRatio="xMidYMid slice"
          fill="none"
        >
          <defs>
            <linearGradient id={arcGrad1} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#6C3BFF" stop-opacity="0.55" />
              <stop offset="50%" stop-color="#3BA0FF" stop-opacity="0.35" />
              <stop offset="100%" stop-color="#6C3BFF" stop-opacity="0" />
            </linearGradient>
            <linearGradient id={arcGrad2} x1="1" y1="0" x2="0" y2="1">
              <stop offset="0%" stop-color="#3BA0FF" stop-opacity="0.45" />
              <stop offset="65%" stop-color="#6C3BFF" stop-opacity="0.2" />
              <stop offset="100%" stop-color="#3BA0FF" stop-opacity="0" />
            </linearGradient>
            <linearGradient id={markGrad} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stop-color="#8B5CF6" stop-opacity="0.16" />
              <stop offset="100%" stop-color="#3BA0FF" stop-opacity="0.06" />
            </linearGradient>
          </defs>

          {/* Sweeping orbital arcs echoing the official FaySo banner */}
          <circle
            cx="1180"
            cy="520"
            r="460"
            stroke={`url(#${arcGrad1})`}
            stroke-width="2.5"
            stroke-dasharray="420 180"
            class="fs-orbital-arc fs-orbital-arc--1"
          />
          <circle
            cx="1210"
            cy="550"
            r="355"
            stroke={`url(#${arcGrad2})`}
            stroke-width="1.75"
            stroke-dasharray="320 220"
            class="fs-orbital-arc fs-orbital-arc--2"
          />
          <circle
            cx="1240"
            cy="575"
            r="250"
            stroke={`url(#${arcGrad1})`}
            stroke-width="1.25"
            stroke-dasharray="200 140"
            class="fs-orbital-arc fs-orbital-arc--3"
          />

          {/* Secondary subtle left ambient arc */}
          <circle
            cx="120"
            cy="140"
            r="320"
            stroke={`url(#${arcGrad2})`}
            stroke-width="1.25"
            stroke-dasharray="280 260"
            opacity="0.45"
            class="fs-orbital-arc fs-orbital-arc--2"
          />

          {/* Signature oversized FaySo watermark symbol */}
          <g
            transform="translate(990 155) scale(1.02)"
            class="fs-orbital-watermark"
          >
            <path
              d={WATERMARK_PATH}
              fill={`url(#${markGrad})`}
              fill-rule="evenodd"
            />
          </g>
        </svg>
      </div>
    );
  },
);
