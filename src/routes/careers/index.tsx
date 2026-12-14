import { component$ } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";
import { ArrowRightIcon } from "../../components/icons/Icons";
import { COMPANY_CONTACT, OPEN_ROLES } from "../../data/company";

export default component$(() => {
  return (
    <>
      <section class="fs-page-hero">
        <div class="fs-container">
          <span class="fs-eyebrow">Careers</span>
          <h1 class="fs-page-title">Build products people rely on.</h1>
          <p class="fs-lead">
            We operate as a remote-first studio where engineers and designers
            have high autonomy, direct impact, and room to do their best work.
          </p>
        </div>
      </section>

      <section class="fs-section fs-band-alt">
        <div class="fs-container">
          <div class="fs-section-head">
            <span class="fs-kicker">Open Positions</span>
            <h2 class="fs-h2">Current opportunities.</h2>
          </div>

          <div class="fs-roles-list">
            {OPEN_ROLES.map((role) => (
              <article key={role.id} class="fs-role-card">
                <div class="fs-role-main">
                  <div class="fs-role-meta">
                    <span class="fs-suite-tag">{role.team}</span>
                    <span class="fs-suite-tag">{role.location}</span>
                    <span class="fs-suite-tag">{role.type}</span>
                  </div>
                  <h3 class="fs-role-title">{role.title}</h3>
                  <p class="fs-pillar-desc">{role.summary}</p>
                </div>
                <a
                  href={`mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(`Application: ${role.title}`)}`}
                  class="fs-btn fs-btn-secondary fs-btn-sm"
                >
                  Apply
                  <ArrowRightIcon />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section class="fs-section">
        <div class="fs-container">
          <div class="fs-cta-card">
            <span class="fs-kicker">General Applications</span>
            <h2 class="fs-h2">Don&apos;t see your exact role?</h2>
            <p class="fs-lead">
              We are always glad to meet thoughtful builders. Send a note about
              what you love working on to{" "}
              <a href={`mailto:${COMPANY_CONTACT.email}`} class="fs-inline-link">
                {COMPANY_CONTACT.email}
              </a>
              .
            </p>
            <div class="fs-cta-row">
              <Link href="/contact" class="fs-btn fs-btn-primary">
                Get in Touch
                <ArrowRightIcon />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "Careers — FaySo Labs",
  meta: [
    {
      name: "description",
      content: "Explore open roles and remote-first culture at FaySo Labs.",
    },
  ],
};
