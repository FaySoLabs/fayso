import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRight } from "lucide";
import { FaysoOrbitalBackdrop } from "./brand/FaysoOrbitalBackdrop";
import { Icon } from "./ui/Icon";

export const CompanyCta = component$(() => {
  return (
    <section class="fs-section fs-band-alt">
      <div class="fs-container">
        <div class="fs-cta-card fs-cta-card--cosmic fs-reveal">
          <FaysoOrbitalBackdrop variant="banner" />
          <div class="fs-cta-card-content">
            <span class="fs-kicker fs-kicker--cosmic">Work With Us</span>
            <h2 class="fs-h2 fs-h2--cosmic">
              Ready to turn bold ideas into creations?
            </h2>
            <p class="fs-lead fs-lead--cosmic">
              Whether you want to adopt a FaySo product for your organization or
              partner with our engineering team, we would love to build together.
            </p>
            <div class="fs-cta-row">
              <Link href="/contact" class="fs-btn fs-btn-primary fs-btn-glow">
                Contact Us
                <Icon icon={ArrowRight} size={16} />
              </Link>
              <Link href="/careers" class="fs-btn fs-btn-glass">
                Explore Careers
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
});
