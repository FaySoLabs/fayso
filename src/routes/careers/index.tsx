import { $, component$, useSignal, useVisibleTask$ } from "@qwik.dev/core";
import { Link, type DocumentHead } from "@qwik.dev/router";
import { ArrowRight, CheckCircle2, Upload, X } from "lucide";
import { Badge } from "../../components/ui/Badge";
import { Icon } from "../../components/ui/Icon";
import { PageHero } from "../../components/ui/PageHero";
import { SectionHeader } from "../../components/ui/SectionHeader";
import { COMPANY_CONTACT } from "../../data/company";
import {
  fetchPublishedJobs,
  getFallbackRoles,
  submitJobApplication,
  type PublicJobRole,
} from "../../services/careers.service";
import { buildRoleApplicationMailto } from "../../services/contact.service";

export default component$(() => {
  const roles = useSignal<PublicJobRole[]>(getFallbackRoles());
  const selectedRole = useSignal<PublicJobRole | null>(null);
  const candidateName = useSignal("");
  const candidateEmail = useSignal("");
  const portfolioUrl = useSignal("");
  const linkedinUrl = useSignal("");
  const coverNote = useSignal("");
  const resumeFile = useSignal<File | null>(null);
  const submitting = useSignal(false);
  const submitError = useSignal<string | null>(null);
  const submittedRole = useSignal<string | null>(null);

  // eslint-disable-next-line qwik/no-use-visible-task
  useVisibleTask$(async () => {
    const res = await fetchPublishedJobs();
    roles.value = res.roles;
  });

  const openModal = $((role: PublicJobRole) => {
    selectedRole.value = role;
    submitError.value = null;
    submittedRole.value = null;
  });

  const closeModal = $(() => {
    selectedRole.value = null;
    submitError.value = null;
  });

  const handleApplySubmit = $(async () => {
    const role = selectedRole.value;
    if (!role || !candidateName.value.trim() || !candidateEmail.value.trim()) return;

    submitting.value = true;
    submitError.value = null;

    const result = await submitJobApplication({
      slug: role.slug,
      candidateName: candidateName.value.trim(),
      candidateEmail: candidateEmail.value.trim(),
      portfolioUrl: portfolioUrl.value,
      linkedinUrl: linkedinUrl.value,
      coverNote: coverNote.value,
      resumeFile: resumeFile.value,
    });

    submitting.value = false;

    if (result.ok) {
      submittedRole.value = role.title;
      candidateName.value = "";
      candidateEmail.value = "";
      portfolioUrl.value = "";
      linkedinUrl.value = "";
      coverNote.value = "";
      resumeFile.value = null;
    } else {
      submitError.value = result.error ?? "Submission failed.";
    }
  });

  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build products people rely on."
        lead="We operate as a remote-first company where engineers and designers in FaySo Labs have high autonomy, direct impact, and room to do their best work."
      />

      <section class="fs-section">
        <div class="fs-container">
          <div class="fs-careers-gallery">
            <figure class="fs-careers-photo-card fs-reveal">
              <img
                src="/images/careers-studio.jpg"
                alt="FaySo Labs engineering workstation and design environment"
                width={1200}
                height={750}
                loading="eager"
                class="fs-careers-photo"
              />
              <figcaption class="fs-careers-caption">
                Craft-focused engineering environments built for deep work.
              </figcaption>
            </figure>
            <figure class="fs-careers-photo-card fs-reveal">
              <img
                src="/images/careers-collab.jpg"
                alt="FaySo product and engineering collaboration session"
                width={1200}
                height={750}
                loading="eager"
                class="fs-careers-photo"
              />
              <figcaption class="fs-careers-caption">
                Small, high-ownership teams shipping from architecture to production.
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section class="fs-section fs-band-alt">
        <div class="fs-container">
          <SectionHeader
            kicker="Open Positions"
            title="Current opportunities."
          />

          <div class="fs-roles-list">
            {roles.value.map((role) => (
              <article key={role.slug} class="fs-role-card">
                <div class="fs-role-main">
                  <div class="fs-role-meta">
                    <Badge label={role.team} />
                    <Badge label={role.location} />
                    <Badge label={role.type} />
                    {role.compensationRange && (
                      <Badge label={role.compensationRange} />
                    )}
                  </div>
                  <h3 class="fs-role-title">{role.title}</h3>
                  <p class="fs-pillar-desc">{role.summary}</p>
                </div>
                <button
                  type="button"
                  onClick$={() => openModal(role)}
                  class="fs-btn fs-btn-secondary fs-btn-sm"
                >
                  Apply
                  <Icon icon={ArrowRight} size={16} />
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {selectedRole.value && (
        <div
          class="fs-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="apply-modal-title"
        >
          <div class="fs-modal-card">
            <div class="fs-modal-head">
              <div>
                <span class="fs-kicker">Apply to FaySo</span>
                <h2 id="apply-modal-title" class="fs-modal-title">
                  {selectedRole.value.title}
                </h2>
              </div>
              <button
                type="button"
                onClick$={closeModal}
                class="fs-modal-close"
                aria-label="Close application dialog"
              >
                <Icon icon={X} size={18} />
              </button>
            </div>

            {submittedRole.value ? (
              <div class="fs-apply-success">
                <Icon icon={CheckCircle2} size={32} />
                <h3>Application received</h3>
                <p>
                  Thank you for applying for <strong>{submittedRole.value}</strong>.
                  Our team will review your profile and reach out via email.
                </p>
                <button
                  type="button"
                  onClick$={closeModal}
                  class="fs-btn fs-btn-primary"
                >
                  Done
                </button>
              </div>
            ) : (
              <form
                preventdefault:submit
                onSubmit$={handleApplySubmit}
                class="fs-apply-form"
              >
                <div class="fs-apply-grid">
                  <label class="fs-field">
                    <span>Full Name *</span>
                    <input
                      type="text"
                      required
                      value={candidateName.value}
                      onInput$={(_, el) => {
                        candidateName.value = el.value;
                      }}
                      placeholder="Aarav Mehta"
                    />
                  </label>
                  <label class="fs-field">
                    <span>Email *</span>
                    <input
                      type="email"
                      required
                      value={candidateEmail.value}
                      onInput$={(_, el) => {
                        candidateEmail.value = el.value;
                      }}
                      placeholder="you@example.com"
                    />
                  </label>
                </div>

                <div class="fs-apply-grid">
                  <label class="fs-field">
                    <span>Portfolio / GitHub</span>
                    <input
                      type="url"
                      value={portfolioUrl.value}
                      onInput$={(_, el) => {
                        portfolioUrl.value = el.value;
                      }}
                      placeholder="https://github.com/..."
                    />
                  </label>
                  <label class="fs-field">
                    <span>LinkedIn</span>
                    <input
                      type="url"
                      value={linkedinUrl.value}
                      onInput$={(_, el) => {
                        linkedinUrl.value = el.value;
                      }}
                      placeholder="https://linkedin.com/in/..."
                    />
                  </label>
                </div>

                <label class="fs-field">
                  <span>Resume (PDF or DOCX, max 10 MB)</span>
                  <div class="fs-file-input-wrap">
                    <Icon icon={Upload} size={16} />
                    <span>
                      {resumeFile.value
                        ? resumeFile.value.name
                        : "Choose resume file..."}
                    </span>
                    <input
                      type="file"
                      accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                      onChange$={(_, el) => {
                        resumeFile.value = el.files?.[0] ?? null;
                      }}
                    />
                  </div>
                </label>

                <label class="fs-field">
                  <span>Why FaySo? (Optional)</span>
                  <textarea
                    rows={3}
                    value={coverNote.value}
                    onInput$={(_, el) => {
                      coverNote.value = el.value;
                    }}
                    placeholder="Share a quick note about projects you are proud of..."
                  />
                </label>

                {submitError.value && (
                  <p class="fs-apply-error">
                    {submitError.value}{" "}
                    <a
                      href={buildRoleApplicationMailto(selectedRole.value.title)}
                      class="fs-inline-link"
                    >
                      Apply via email instead
                    </a>
                    .
                  </p>
                )}

                <div class="fs-apply-actions">
                  <button
                    type="button"
                    onClick$={closeModal}
                    class="fs-btn fs-btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    disabled={submitting.value}
                    class="fs-btn fs-btn-primary"
                  >
                    {submitting.value ? "Submitting..." : "Submit Application"}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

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
  title: "Careers — FaySo",
  meta: [
    {
      name: "description",
      content: "Explore open roles and remote-first culture at FaySo.",
    },
  ],
};
