import { component$ } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";
import { ArrowRight, ExternalLink } from "lucide";
import { Icon } from "../../components/ui/Icon";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { COMPANY_CONTACT } from "../../data/company";

const VALUES = [
  {
    number: "01",
    title: "Craft Over Noise",
    description:
      "We ship focused software that respects people's time — uncluttered interfaces, fast responses, and dependable defaults.",
  },
  {
    number: "02",
    title: "Ownership & Care",
    description:
      "Every product is maintained with long-term accountability, clear communication, and direct attention to real customer needs.",
  },
  {
    number: "03",
    title: "Built to Endure",
    description:
      "We prioritize reliability, privacy, and clean fundamentals so organizations can depend on FaySo software for years.",
  },
] as const;

export default component$(() => {
  const { founder } = COMPANY_CONTACT;

  return (
    <>
      <PageHero
        eyebrow="Team"
        title="People behind FaySo Labs."
        lead="A product-driven software company dedicated to building calm, high-craft tools for businesses, educators, and modern teams."
      />

      <section class="fs-section fs-band-alt">
        <div class="fs-container">
          <div class="fs-leader-card">
            <div class="fs-leader-avatar" aria-hidden="true">
              FK
            </div>
            <div class="fs-leader-body">
              <span class="fs-kicker">{founder.role}</span>
              <h2 class="fs-leader-name">{founder.name}</h2>
              <p class="fs-pillar-desc">{founder.bio}</p>
              <div class="fs-leader-actions">
                <a href={`mailto:${founder.email}`} class="fs-link-pill">
                  {founder.email}
                </a>
                <a
                  href={founder.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  class="fs-link-pill"
                >
                  LinkedIn
                  <Icon icon={ExternalLink} size={12} strokeWidth={2.2} />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="fs-section">
        <div class="fs-container">
          <SectionHeader kicker="Culture" title="How we work." />
          <div class="fs-pillars-grid">
            {VALUES.map((v) => (
              <article key={v.number} class="fs-pillar-card">
                <span class="fs-pillar-num">{v.number}</span>
                <h3 class="fs-pillar-title">{v.title}</h3>
                <p class="fs-pillar-desc">{v.description}</p>
              </article>
            ))}
          </div>

          <div class="fs-page-cta-inline">
            <Link href="/careers" class="fs-btn fs-btn-primary">
              Join Our Team
              <Icon icon={ArrowRight} size={16} />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "Team — FaySo Labs",
  meta: [
    {
      name: "description",
      content: "Meet the leadership and values behind FaySo Labs.",
    },
  ],
};
