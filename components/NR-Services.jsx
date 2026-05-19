import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRIcon from "./NR-Icon";
import { services } from "../data/NR-content";

export default function NRServices() {
  return (
    <section
      id="servicios"
      className="relative overflow-hidden bg-nr-ink py-24 sm:py-32"
    >
      <div className="pointer-events-none absolute inset-0 bg-nr-glow" />

      <Container className="relative">
        <NRSectionHeading
          eyebrow={services.eyebrow}
          title={services.title}
          subtitle={services.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-px overflow-hidden rounded-3xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-3">
          {services.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 90}
              className="group relative bg-nr-ink p-8 transition-colors duration-300 hover:bg-nr-charcoal"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/10 bg-white/[0.05] text-nr-blue-bright transition-colors duration-300 group-hover:bg-nr-blue group-hover:text-white">
                <NRIcon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-6 text-lg font-bold tracking-tight text-white">
                {item.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-white/55">
                {item.description}
              </p>
              <span className="absolute inset-x-0 bottom-0 h-0.5 w-0 bg-nr-blue transition-all duration-500 group-hover:w-full" />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
