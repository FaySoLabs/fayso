import { $, component$, useSignal, useStore } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { ArrowRight, ChevronDown, ExternalLink } from "lucide";
import { Icon, SocialIcon } from "../../components/ui/Icon";
import { PageHero } from "../../components/ui/PageHero";
import { COMPANY_CONTACT } from "../../data/company";
import {
  buildInquiryMailto,
  type InquiryPayload,
} from "../../services/contact.service";

export default component$(() => {
  const form = useStore<InquiryPayload>({
    name: "",
    email: "",
    topic: "Product Inquiry",
    message: "",
  });
  const submitted = useSignal(false);

  const handleSubmit$ = $(() => {
    submitted.value = true;
  });

  const mailtoHref = buildInquiryMailto(form);

  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's start a conversation."
        lead="Reach out for product demos, partnerships, enterprise licensing, or custom software inquiries."
      />

      <section class="fs-section fs-band-alt">
        <div class="fs-container">
          <div class="fs-contact-grid">
            <div class="fs-pillar-card">
              <span class="fs-kicker">Send a Message</span>
              <h2 class="fs-contact-heading">Write to our team</h2>

              {submitted.value ? (
                <div class="fs-contact-success">
                  <h3 class="fs-pillar-title">Ready to send</h3>
                  <p class="fs-pillar-desc">
                    Your inquiry is prepared. Open your email client below to
                    deliver it directly to{" "}
                    <strong>{COMPANY_CONTACT.email}</strong>.
                  </p>
                  <div class="fs-contact-success-actions">
                    <a href={mailtoHref} class="fs-btn fs-btn-primary fs-btn-sm">
                      Open Email Client
                      <Icon icon={ArrowRight} size={16} />
                    </a>
                    <button
                      type="button"
                      class="fs-btn fs-btn-secondary fs-btn-sm"
                      onClick$={() => {
                        submitted.value = false;
                      }}
                    >
                      Edit Message
                    </button>
                  </div>
                </div>
              ) : (
                <form
                  class="fs-contact-form"
                  preventdefault:submit
                  onSubmit$={handleSubmit$}
                >
                  <label class="fs-field">
                    <span class="fs-field-label">Full Name</span>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      class="fs-input"
                      value={form.name}
                      onInput$={(_, el) => {
                        form.name = el.value;
                      }}
                    />
                  </label>

                  <label class="fs-field">
                    <span class="fs-field-label">Work Email</span>
                    <input
                      type="email"
                      required
                      placeholder="you@company.com"
                      class="fs-input"
                      value={form.email}
                      onInput$={(_, el) => {
                        form.email = el.value;
                      }}
                    />
                  </label>

                  <label class="fs-field">
                    <span class="fs-field-label">Topic</span>
                    <div class="fs-select-wrap">
                      <select
                        class="fs-input fs-select"
                        value={form.topic}
                        onChange$={(_, el) => {
                          form.topic = el.value;
                        }}
                      >
                        <option value="Product Inquiry">Product Inquiry</option>
                        <option value="Custom Engineering">Custom Engineering</option>
                        <option value="Partnerships">Partnerships</option>
                        <option value="Careers">Careers</option>
                      </select>
                      <span class="fs-select-chevron" aria-hidden="true">
                        <Icon icon={ChevronDown} size={16} />
                      </span>
                    </div>
                  </label>

                  <label class="fs-field">
                    <span class="fs-field-label">Message</span>
                    <textarea
                      rows={4}
                      required
                      placeholder="Tell us about your project or question..."
                      class="fs-input fs-textarea"
                      value={form.message}
                      onInput$={(_, el) => {
                        form.message = el.value;
                      }}
                    />
                  </label>

                  <button type="submit" class="fs-btn fs-btn-primary">
                    Continue
                    <Icon icon={ArrowRight} size={16} />
                  </button>
                </form>
              )}
            </div>

            <div class="fs-contact-aside">
              <div class="fs-pillar-card">
                <span class="fs-kicker">Direct Channels</span>
                <h2 class="fs-contact-heading">FaySo Labs</h2>
                <p class="fs-pillar-desc">
                  General inquiries, partnerships, and support:
                </p>
                <p class="fs-contact-email-wrap">
                  <a
                    href={`mailto:${COMPANY_CONTACT.email}`}
                    class="fs-inline-link"
                  >
                    {COMPANY_CONTACT.email}
                  </a>
                </p>

                <div class="fs-social-list">
                  {COMPANY_CONTACT.socials.map((social) => (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      class="fs-social-row"
                      aria-label={`${social.name}: ${social.handle}`}
                      title={social.name}
                    >
                      <SocialIcon name={social.name} />
                      <span class="fs-social-handle">
                        {social.handle}
                        <Icon icon={ExternalLink} size={12} strokeWidth={2.2} />
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
});

export const head: DocumentHead = {
  title: "Contact — FaySo Labs",
  meta: [
    {
      name: "description",
      content: "Contact FaySo Labs at contact@fayso.org or connect on LinkedIn, X, Instagram, and Facebook.",
    },
  ],
};
