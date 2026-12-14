import { component$ } from "@qwik.dev/core";
import { FAYSO_PRODUCTS } from "../data/products";

export const ProductMarquee = component$(() => {
  const trackItems = [...FAYSO_PRODUCTS, ...FAYSO_PRODUCTS];

  return (
    <section class="fs-marquee-band fs-marquee-band--minimal" aria-label="FaySo product ecosystem">
      <div class="fs-marquee-fade fs-marquee-fade--left" aria-hidden="true" />
      <div class="fs-marquee-fade fs-marquee-fade--right" aria-hidden="true" />
      <div class="fs-marquee-track fs-marquee-track--minimal">
        {trackItems.map((product, index) => (
          <a
            key={`${product.id}-${index}`}
            href={product.url}
            target="_blank"
            rel="noopener noreferrer"
            class="fs-marquee-brand-link"
          >
            {product.logoMode === "wordmark" ? (
              <>
                <img
                  src={product.logoLight}
                  alt={product.name}
                  width={120}
                  height={26}
                  class="fs-marquee-logo fs-show-light"
                  loading="lazy"
                />
                <img
                  src={product.logoDark}
                  alt=""
                  aria-hidden="true"
                  width={120}
                  height={26}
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
                  width={22}
                  height={22}
                  loading="lazy"
                />
                <span>{product.name}</span>
              </span>
            )}
          </a>
        ))}
      </div>
    </section>
  );
});
