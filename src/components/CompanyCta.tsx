import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRightIcon } from "./icons/Icons";

export const CompanyCta = component$(() => {
  return (
    <section class="fs-section fs-band-alt">
      <div class="fs-container">
        <div class="fs-cta-card fs-reveal">
          <span class="fs-kicker">Work With Us</span>
          <h2 class="fs-h2">Ready to build something enduring?</h2>
          <p class="fs-lead">
            Whether you want to adopt a FaySo product for your organization or
            partner with our engineering team, we would love to hear from you.
          </p>
          <div class="fs-cta-row">
            <Link href="/contact" class="fs-btn fs-btn-primary">
              Contact Us
              <ArrowRightIcon />
            </Link>
            <Link href="/careers" class="fs-btn fs-btn-secondary">
              Explore Careers
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
});
