import { component$ } from "@qwik.dev/core";
import { COMPANY_SERVICES } from "../data/company";

export const Services = component$(() => {
  return (
    <section id="services" class="fs-section fs-band-alt">
      <div class="fs-container">
        <div class="fs-section-head">
          <span class="fs-kicker">Services</span>
          <h2 class="fs-h2">Capabilities built for lasting value.</h2>
          <p class="fs-lead">
            Alongside our product suite, FaySo Labs partners with ambitious
            teams to design, engineer, and scale mission-critical software.
          </p>
        </div>

        <div class="fs-services-grid">
          {COMPANY_SERVICES.map((service) => (
            <article key={service.id} class="fs-pillar-card fs-reveal">
              <span class="fs-pillar-num">{service.number}</span>
              <h3 class="fs-pillar-title">{service.title}</h3>
              <p class="fs-pillar-desc">{service.description}</p>
              <div class="fs-deliverables">
                {service.deliverables.map((item) => (
                  <span key={item} class="fs-suite-tag">
                    {item}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
