import { ArrowUpRight } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRImage from "./NR-Image";
import { zones } from "../data/NR-content";

export default function NRZones() {
  return (
    <section id="zonas" className="bg-nr-ink py-24 sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={zones.eyebrow}
          title={zones.title}
          subtitle={zones.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {zones.items.map((z, i) => (
            <Reveal
              key={z.name}
              delay={(i % 3) * 90}
              className="group relative h-72 overflow-hidden rounded-2xl"
            >
              <a href="#contacto" className="block h-full">
                <NRImage
                  src={z.imageUrl}
                  alt={z.name}
                  fallbackLabel={z.name}
                  className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-nr-black via-nr-black/30 to-transparent transition-opacity duration-300 group-hover:from-nr-black/95" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between p-6">
                  <div>
                    <span className="text-xs font-medium uppercase tracking-eyebrow text-nr-blue-bright">
                      {z.tag}
                    </span>
                    <h3 className="mt-1.5 text-xl font-bold tracking-tight text-white">
                      {z.name}
                    </h3>
                  </div>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white backdrop-blur-md transition-all duration-300 group-hover:bg-nr-blue group-hover:border-nr-blue">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
