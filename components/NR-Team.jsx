import { ShieldCheck } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRImage from "./NR-Image";
import { team } from "../data/NR-content";

export default function NRTeam() {
  return (
    <section id="asesores" className="bg-nr-ink py-24 sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={team.eyebrow}
          title={team.title}
          subtitle={team.subtitle}
        />

        <div className="mx-auto mt-16 grid max-w-4xl grid-cols-1 gap-6 sm:grid-cols-2">
          {team.members.map((m, i) => (
            <Reveal
              key={m.name}
              delay={i * 120}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-nr-charcoal transition-all duration-300 hover:border-white/20"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="h-64 w-full flex-shrink-0 overflow-hidden sm:h-auto sm:w-44">
                  <NRImage
                    src={m.imageUrl}
                    alt={m.imageAlt}
                    fallbackLabel={m.name}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-col p-7">
                  <h3 className="text-lg font-bold tracking-tight text-white">
                    {m.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-nr-blue-bright">
                    {m.role}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-white/60">
                    {m.bio}
                  </p>
                  <p className="mt-auto flex items-center gap-2 pt-5 text-xs font-medium uppercase tracking-eyebrow text-white/55">
                    <ShieldCheck className="h-3.5 w-3.5 text-nr-blue-bright" />
                    {m.credential}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
