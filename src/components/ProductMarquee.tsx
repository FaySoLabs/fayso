import { component$ } from "@qwik.dev/core";
import { FAYSO_PRODUCTS } from "../data/products";

export const ProductMarquee = component$(() => {
  const trackItems = [...FAYSO_PRODUCTS, ...FAYSO_PRODUCTS];

  return (
    <section class="fs-marquee-band" aria-label="FaySo product ecosystem">
      <div class="fs-marquee-fade fs-marquee-fade--left" aria-hidden="true" />
      <div class="fs-marquee-fade fs-marquee-fade--right" aria-hidden="true" />
      <div class="fs-marquee-track">
        {trackItems.map((product, index) => (
          <a
            key={`${product.id}-${index}`}
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            class="fs-marquee-item"
          >
            {product.logoMode === "wordmark" ? (
              <>
                <img
                  src={product.logoLight}
                  alt={product.name}
                  width={120}
                  height={28}
                  class="fs-marquee-logo fs-show-light"
                  loading="lazy"
                />
                <img
                  src={product.logoDark}
                  alt=""
                  aria-hidden="true"
                  width={120}
                  height={28}
                  class="fs-marquee-logo fs-show-dark"
                  loading="lazy"
                />
              </>
            ) : (
              <span class="fs-marquee-icon-brand">
                <img
                  src={product.logoLight}
                  alt=""
                  aria-hidden="true"
                  width={24}
                  height={24}
                  loading="lazy"
                />
                <span>{product.name}</span>
              </span>
            )}
            <span class="fs-marquee-pill">{product.suiteLabel}</span>
          </a>
        ))}
      </div>
    </section>
  );
});
