import { component$, useSignal } from "@qwik.dev/core";
import { ArrowUpRight } from "lucide";
import {
  PRODUCT_FILTERS,
  filterProducts,
  type ProductFilter,
} from "../services/products.service";
import { Icon } from "./ui/Icon";

export const ProductShowcase = component$(() => {
  const activeFilter = useSignal<ProductFilter>("all");
  const visibleProducts = filterProducts(activeFilter.value);

  return (
    <section id="products" class="fs-section">
      <div class="fs-container">
        <div class="fs-showcase-header">
          <div>
            <span class="fs-kicker">Products</span>
            <h2 class="fs-h2">Ten focused products. One unified studio.</h2>
            <p class="fs-lead">
              Every product under FaySo Labs solves a real operational problem
              with clean architecture and dependable performance.
            </p>
          </div>

          <div
            class="fs-segmented-filter"
            role="tablist"
            aria-label="Filter products by category"
          >
            {PRODUCT_FILTERS.map((f) => (
              <button
                key={f.value}
                type="button"
                role="tab"
                aria-selected={activeFilter.value === f.value}
                class={`fs-segmented-btn ${activeFilter.value === f.value ? "is-active" : ""}`}
                onClick$={() => {
                  activeFilter.value = f.value;
                }}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div class="fs-swiss-grid">
          {visibleProducts.map((product) => (
            <a
              key={product.id}
              href={product.url}
              target="_blank"
              rel="noopener noreferrer"
              class="fs-swiss-cell fs-reveal"
            >
              <div class="fs-swiss-cell-top">
                {product.logoMode === "wordmark" ? (
                  <>
                    <img
                      src={product.logoLight}
                      alt={product.name}
                      width={156}
                      height={34}
                      class="fs-product-logo fs-show-light"
                      loading="lazy"
                    />
                    <img
                      src={product.logoDark}
                      alt=""
                      aria-hidden="true"
                      width={156}
                      height={34}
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
                      width={28}
                      height={28}
                      loading="lazy"
                    />
                    <span class="fs-product-name">{product.name}</span>
                  </div>
                )}

                <span class="fs-swiss-suite">{product.suiteLabel}</span>
              </div>

              <p class="fs-swiss-desc">{product.tagline}</p>

              <div class="fs-swiss-cell-foot">
                <span class="fs-swiss-cap">{product.capability}</span>
                <span class="fs-swiss-arrow" aria-hidden="true">
                  <Icon icon={ArrowUpRight} size={16} strokeWidth={2} />
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
});
