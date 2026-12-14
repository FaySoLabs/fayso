import { component$, useSignal } from "@qwik.dev/core";
import { FAYSO_PRODUCTS, type ProductSuite } from "../data/products";
import { ExternalLinkIcon } from "./icons/Icons";

type FilterValue = "all" | ProductSuite;

const FILTERS: readonly { value: FilterValue; label: string }[] = [
  { value: "all", label: `All (${FAYSO_PRODUCTS.length})` },
  { value: "business", label: "Business & Commerce" },
  { value: "ai", label: "AI & Productivity" },
  { value: "developer", label: "Platform & Security" },
];

export const ProductShowcase = component$(() => {
  const activeFilter = useSignal<FilterValue>("all");

  const visibleProducts =
    activeFilter.value === "all"
      ? FAYSO_PRODUCTS
      : FAYSO_PRODUCTS.filter((p) => p.suite === activeFilter.value);

  return (
    <section id="products" class="fs-section">
      <div class="fs-container">
        <div class="fs-section-head">
          <span class="fs-kicker">Products</span>
          <h2 class="fs-h2">Ten focused products. One unified company.</h2>
          <p class="fs-lead">
            Every product under FaySo Labs is built to solve a real operational
            problem with clean design and dependable performance.
          </p>
        </div>

        <div class="fs-filter-bar" role="tablist" aria-label="Filter products by category">
          {FILTERS.map((f) => (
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
                  <span class="fs-suite-tag">{product.suiteLabel}</span>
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
                    <ExternalLinkIcon />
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
