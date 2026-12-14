import { component$, useSignal } from "@qwik.dev/core";
import { ExternalLink } from "lucide";
import {
  PRODUCT_FILTERS,
  filterProducts,
  type ProductFilter,
} from "../services/products.service";
import { Badge } from "./ui/Badge";
import { Icon } from "./ui/Icon";
import { SectionHeader } from "./ui/SectionHeader";

export const ProductShowcase = component$(() => {
  const activeFilter = useSignal<ProductFilter>("all");
  const visibleProducts = filterProducts(activeFilter.value);

  return (
    <section id="products" class="fs-section">
      <div class="fs-container">
        <SectionHeader
          kicker="Products"
          title="Ten focused products. One unified company."
          lead="Every product under FaySo Labs is built to solve a real operational problem with clean design and dependable performance."
        />

        <div class="fs-filter-bar" role="tablist" aria-label="Filter products by category">
          {PRODUCT_FILTERS.map((f) => (
            <button
              key={f.value}
              type="button"
              role="tab"
              aria-selected={activeFilter.value === f.value}
              class={`fs-filter-pill ${activeFilter.value === f.value ? "is-active" : ""}`}
              onClick$={() => {
                activeFilter.value = f.value;
              }}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div class="fs-products-grid">
          {visibleProducts.map((product) => (
            <article key={product.id} class="fs-product-card fs-reveal">
              <div class="fs-product-top">
                <div class="fs-product-head">
                  {product.logoMode === "wordmark" ? (
                    <>
                      <img
                        src={product.logoLight}
                        alt={product.name}
                        width={168}
                        height={38}
                        class="fs-product-logo fs-show-light"
                        loading="lazy"
                      />
                      <img
                        src={product.logoDark}
                        alt=""
                        aria-hidden="true"
                        width={168}
                        height={38}
                        class="fs-product-logo fs-show-dark"
                        loading="lazy"
                      />
                    </>
                  ) : (
                    <div class="fs-product-logo--icon">
                      <img
                        src={product.logoLight}
                        alt=""
                        aria-hidden="true"
                        width={32}
                        height={32}
                        loading="lazy"
                      />
                      <span class="fs-product-name">{product.name}</span>
                    </div>
                  )}
                  <Badge label={product.suiteLabel} />
                </div>

                <p class="fs-product-desc">{product.tagline}</p>
              </div>

              <div class="fs-product-foot">
                <span class="fs-product-stack">{product.capability}</span>
                <div class="fs-product-actions">
                  <a
                    href={product.url}
                    target="_blank"
                    rel="noreferrer"
                    class="fs-link-pill"
                    aria-label={`Visit ${product.name}`}
                  >
                    Visit
                    <Icon icon={ExternalLink} size={12} strokeWidth={2.2} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
