import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import { process } from "../data/NR-content";

export default function NRProcess() {
  return (
    <section id="proceso" className="bg-nr-black py-24 sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={process.eyebrow}
          title={process.title}
          subtitle={process.subtitle}
          align="center"
        />

        <div className="relative mt-20">
          <div className="absolute left-0 right-0 top-7 hidden h-px bg-white/10 lg:block" />
          <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-5 lg:gap-6">
            {process.steps.map((step, i) => (
              <Reveal key={step.title} delay={i * 110} className="relative">
                <div className="relative z-10 flex h-14 w-14 items-center justify-center rounded-full border border-white/15 bg-nr-charcoal text-lg font-bold text-nr-blue-bright">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <h3 className="mt-6 text-base font-bold tracking-tight text-white">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/55">
                  {step.description}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}
