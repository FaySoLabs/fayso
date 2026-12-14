import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { COMPANY_CONTACT } from "../data/company";
import { FaysoLabsMark } from "./brand/FaysoMarks";
import { SocialIcon } from "./icons/Icons";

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
            <ul class="fs-footer-list">
              {COMPANY_CONTACT.socials.map((social) => (
                <li key={social.name}>
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noreferrer"
                    class="fs-nav-link fs-social-inline"
                  >
                    <SocialIcon name={social.name} />
                    <span>{social.name}</span>
                  </a>
                </li>
              ))}
            </ul>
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
