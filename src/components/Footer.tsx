import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { COMPANY_CONTACT } from "../data/company";
import { FaysoLabsMark } from "./brand/FaysoMarks";
import { SocialIcon } from "./ui/Icon";

export const Footer = component$(() => {
  return (
    <footer class="fs-footer">
      <div class="fs-container">
        <div class="fs-footer-grid">
          <div class="fs-footer-brand-col">
            <Link href="/" aria-label="FaySo Labs Home" class="fs-brand-link">
              <FaysoLabsMark class="fs-footer-logo" label="FaySo Labs" />
            </Link>
            <p class="fs-footer-tagline">
              Independent software company crafting focused business, AI, and
              platform products.
            </p>
            <a
              href={`mailto:${COMPANY_CONTACT.email}`}
              class="fs-nav-link fs-footer-email"
            >
              {COMPANY_CONTACT.email}
            </a>
          </div>

          <div class="fs-footer-col">
            <h3 class="fs-footer-heading">Company</h3>
            <ul class="fs-footer-list">
              <li><Link href="/#services" class="fs-nav-link">Services</Link></li>
              <li><Link href="/#products" class="fs-nav-link">Products</Link></li>
              <li><Link href="/team" class="fs-nav-link">Team</Link></li>
              <li><Link href="/careers" class="fs-nav-link">Careers</Link></li>
              <li><Link href="/contact" class="fs-nav-link">Contact</Link></li>
            </ul>
          </div>

          <div class="fs-footer-col">
            <h3 class="fs-footer-heading">Featured Products</h3>
            <ul class="fs-footer-list">
              <li><a href="https://billease.byfaraaz.com" target="_blank" rel="noreferrer" class="fs-nav-link">Billease</a></li>
              <li><a href="https://pay.byfaraaz.com" target="_blank" rel="noreferrer" class="fs-nav-link">FaySo Pay</a></li>
              <li><a href="https://edai.byfaraaz.com" target="_blank" rel="noreferrer" class="fs-nav-link">EdAI</a></li>
              <li><a href="https://authforest.byfaraaz.com" target="_blank" rel="noreferrer" class="fs-nav-link">AuthForest</a></li>
              <li><a href="https://managease.byfaraaz.com" target="_blank" rel="noreferrer" class="fs-nav-link">Managease</a></li>
            </ul>
          </div>

          <div class="fs-footer-col">
            <h3 class="fs-footer-heading">Connect</h3>
            <div class="fs-social-icons">
              {COMPANY_CONTACT.socials.map((social) => (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noreferrer"
                  class="fs-social-icon-btn"
                  aria-label={social.name}
                  title={social.name}
                  data-tooltip={social.name}
                >
                  <SocialIcon name={social.name} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div class="fs-footer-bottom">
          <div class="fs-footer-copy">
            © {new Date().getFullYear()} FaySo Labs. All rights reserved.
          </div>
          <div class="fs-footer-copy">
            {COMPANY_CONTACT.email}
          </div>
        </div>
      </div>
    </footer>
  );
});
