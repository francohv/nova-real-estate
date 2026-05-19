import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRIcon from "./NR-Icon";
import { whyUs } from "../data/NR-content";

export default function NRWhyUs() {
  return (
    <section id="por-que" className="bg-nr-mist py-24 text-nr-ink sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={whyUs.eyebrow}
          title={whyUs.title}
          subtitle={whyUs.subtitle}
          dark
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyUs.items.map((item, i) => (
            <Reveal
              key={item.title}
              delay={(i % 3) * 80}
              className="group rounded-2xl border border-black/[0.06] bg-white p-7 shadow-nr-soft transition-all duration-300 hover:-translate-y-1"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-nr-blue-soft text-nr-blue transition-colors duration-300 group-hover:bg-nr-blue group-hover:text-white">
                <NRIcon name={item.icon} className="h-5 w-5" />
              </div>
              <h3 className="mt-5 text-base font-bold tracking-tight text-nr-ink">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-nr-gray">
                {item.description}
              </p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
