import { component$ } from "@qwik.dev/core";
import { Link } from "@qwik.dev/router";
import { ArrowRight } from "lucide";
import { COMPANY_SERVICES } from "../data/company";
import { Icon } from "./ui/Icon";

export const Services = component$(() => {
  return (
    <section id="services" class="fs-section fs-band-alt">
      <div class="fs-container fs-editorial-split">
        <div class="fs-editorial-aside">
          <span class="fs-kicker">Capabilities</span>
          <h2 class="fs-h2">Engineering built for lasting value.</h2>
          <p class="fs-lead">
            Alongside our product suite, FaySo Labs — our engineering and R&amp;D
            team — partners with ambitious organizations to architect, design,
            and scale mission-critical software.
          </p>
          <Link href="/contact" class="fs-editorial-link">
            Start a conversation
            <Icon icon={ArrowRight} size={15} />
          </Link>
        </div>

        <div class="fs-editorial-list">
          {COMPANY_SERVICES.map((service) => (
            <article key={service.id} class="fs-editorial-row fs-reveal">
              <div class="fs-editorial-row-num">{service.number}</div>
              <div class="fs-editorial-row-body">
                <h3 class="fs-editorial-row-title">{service.title}</h3>
                <p class="fs-editorial-row-desc">{service.description}</p>
                <div class="fs-editorial-deliverables">
                  {service.deliverables.map((item) => (
                    <span key={item} class="fs-editorial-tag">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
