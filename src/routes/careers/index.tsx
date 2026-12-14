import { component$ } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";
import { ArrowRight } from "lucide";
import { Badge } from "../../components/ui/Badge";
import { Icon } from "../../components/ui/Icon";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { COMPANY_CONTACT, OPEN_ROLES } from "../../data/company";
import { buildRoleApplicationMailto } from "../../services/contact.service";

export default component$(() => {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build products people rely on."
        lead="We operate as a remote-first studio where engineers and designers have high autonomy, direct impact, and room to do their best work."
      />

      <section class="fs-section fs-band-alt">
        <div class="fs-container">
          <SectionHeader
            kicker="Open Positions"
            title="Current opportunities."
          />

          <div class="fs-roles-list">
            {OPEN_ROLES.map((role) => (
              <article key={role.id} class="fs-role-card">
                <div class="fs-role-main">
                  <div class="fs-role-meta">
                    <Badge label={role.team} />
                    <Badge label={role.location} />
                    <Badge label={role.type} />
                  </div>
                  <h3 class="fs-role-title">{role.title}</h3>
                  <p class="fs-pillar-desc">{role.summary}</p>
                </div>
                <a
                  href={buildRoleApplicationMailto(role.title)}
                  class="fs-btn fs-btn-secondary fs-btn-sm"
                >
                  Apply
                  <Icon icon={ArrowRight} size={16} />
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
                <Icon icon={ArrowRight} size={16} />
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
