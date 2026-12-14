import { component$ } from "@qwik.dev/core";
import { COMPANY_SERVICES } from "../data/company";
import { Badge } from "./ui/Badge";
import { SectionHeader } from "./ui/SectionHeader";

export const Services = component$(() => {
  return (
    <section id="services" class="fs-section fs-band-alt">
      <div class="fs-container">
        <SectionHeader
          kicker="Services"
          title="Capabilities built for lasting value."
          lead="Alongside our product suite, FaySo Labs partners with ambitious teams to design, engineer, and scale mission-critical software."
        />

        <div class="fs-services-grid">
          {COMPANY_SERVICES.map((service) => (
            <article key={service.id} class="fs-pillar-card fs-reveal">
              <span class="fs-pillar-num">{service.number}</span>
              <h3 class="fs-pillar-title">{service.title}</h3>
              <p class="fs-pillar-desc">{service.description}</p>
              <div class="fs-deliverables">
                {service.deliverables.map((item) => (
                  <Badge key={item} label={item} />
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
});
