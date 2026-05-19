import { Quote } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import { testimonials } from "../data/NR-content";

export default function NRTestimonials() {
  return (
    <section className="bg-nr-black py-24 sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={testimonials.eyebrow}
          title={testimonials.title}
        />

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.items.map((t, i) => (
            <Reveal
              key={t.author}
              delay={i * 120}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-nr-charcoal p-9 sm:p-11"
            >
              <Quote className="h-9 w-9 text-nr-blue/40" />
              <p className="mt-6 text-xl font-medium leading-[1.45] tracking-tight text-white sm:text-2xl">
                {t.quote}
              </p>
              <div className="mt-8 flex items-center gap-4 border-t border-white/10 pt-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-nr-blue/15 text-sm font-bold text-nr-blue-bright">
                  {t.author.charAt(0)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">
                    {t.author}
                  </div>
                  <div className="mt-0.5 text-xs text-white/50">{t.role}</div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
