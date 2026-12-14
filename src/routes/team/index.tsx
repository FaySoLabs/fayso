import { $, component$, useSignal } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";
import { ArrowRight, Mail } from "lucide";
import { Icon, SocialIcon } from "../../components/ui/Icon";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { COMPANY_CONTACT } from "../../data/company";
import {
  getInitials,
  resolveTeamAvatarCandidates,
  type TeamMember,
} from "../../services/team.service";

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

const TEAM_MEMBERS: readonly TeamMember[] = [COMPANY_CONTACT.founder];

const TeamMemberCard = component$<{ member: TeamMember }>(({ member }) => {
  const candidates = resolveTeamAvatarCandidates(member);
  const candidateIdx = useSignal(0);
  const currentSrc = candidates[candidateIdx.value];

  const handleImgError = $(() => {
    candidateIdx.value = candidateIdx.value + 1;
  });

  return (
    <div class="fs-leader-card">
      <div class="fs-leader-avatar">
        {currentSrc ? (
          <img
            src={currentSrc}
            alt={member.name}
            width={112}
            height={112}
            class="fs-leader-avatar-img"
            loading="eager"
            onError$={handleImgError}
          />
        ) : (
          <span aria-hidden="true">{getInitials(member.name)}</span>
        )}
      </div>

      <div class="fs-leader-body">
        <span class="fs-kicker">{member.role}</span>
        <h2 class="fs-leader-name">{member.name}</h2>
        <p class="fs-pillar-desc">{member.bio}</p>

        <div class="fs-leader-social-icons">
          <a
            href={`mailto:${member.email}`}
            class="fs-team-icon-link"
            aria-label={`Email ${member.name}`}
            title={member.email}
          >
            <Icon icon={Mail} size={18} />
          </a>

          {member.linkedinHandle && (
            <a
              href={`https://www.linkedin.com/in/${member.linkedinHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              class="fs-team-icon-link"
              aria-label={`${member.name} on LinkedIn`}
              title="LinkedIn"
            >
              <SocialIcon name="LinkedIn" />
            </a>
          )}

          {member.xHandle && (
            <a
              href={`https://x.com/${member.xHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              class="fs-team-icon-link"
              aria-label={`${member.name} on X`}
              title={`@${member.xHandle} on X`}
            >
              <SocialIcon name="X" />
            </a>
          )}

          {member.githubHandle && (
            <a
              href={`https://github.com/${member.githubHandle}`}
              target="_blank"
              rel="noopener noreferrer"
              class="fs-team-icon-link"
              aria-label={`${member.name} on GitHub`}
              title={`GitHub @${member.githubHandle}`}
            >
              <SocialIcon name="GitHub" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
});

export default component$(() => {
  return (
    <>
      <PageHero
        eyebrow="Team"
        title="People behind FaySo."
        lead="A product-driven software company dedicated to building calm, high-craft tools for businesses, educators, and modern teams."
      />

      <section class="fs-section fs-band-alt">
        <div class="fs-container fs-team-stack">
          {TEAM_MEMBERS.map((member) => (
            <TeamMemberCard key={member.id} member={member} />
          ))}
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
  title: "Team — FaySo",
  meta: [
    {
      name: "description",
      content: "Meet the leadership and engineering minds at FaySo Labs.",
    },
  ],
};
