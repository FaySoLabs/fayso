import { $, component$, useSignal, useStore } from "@qwik.dev/core";
import type { DocumentHead } from "@qwik.dev/router";
import { ArrowRightIcon, ExternalLinkIcon, SocialIcon } from "../../components/icons/Icons";
import { COMPANY_CONTACT } from "../../data/company";

interface InquiryFormState {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export default component$(() => {
  const form = useStore<InquiryFormState>({
    name: "",
    email: "",
    topic: "Product Inquiry",
    message: "",
  });
  const submitted = useSignal(false);

  const handleSubmit$ = $(() => {
    submitted.value = true;
  });

  const mailtoHref = `mailto:${COMPANY_CONTACT.email}?subject=${encodeURIComponent(
    `[${form.topic}] from ${form.name || "Website Visitor"}`,
  )}&body=${encodeURIComponent(
    `${form.message}\n\nReply to: ${form.email || "N/A"}`,
  )}`;

  return (
    <>
      <section class="fs-page-hero">
        <div class="fs-container">
          <span class="fs-eyebrow">Contact</span>
          <h1 class="fs-page-title">Let&apos;s start a conversation.</h1>
          <p class="fs-lead">
            Reach out for product demos, partnerships, enterprise licensing, or
            custom software inquiries.
          </p>
        </div>
      </section>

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
                      <ArrowRightIcon />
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
                    <select
                      class="fs-input"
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
                    <ArrowRightIcon />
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
                    >
                      <span class="fs-social-inline">
                        <SocialIcon name={social.name} />
                        <span>{social.name}</span>
                      </span>
                      <span class="fs-social-handle">
                        {social.handle}
                        <ExternalLinkIcon />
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
