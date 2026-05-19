import Container from "@/components/shared/Container";
import NRButton from "./NR-Button";
import NRImage from "./NR-Image";
import { hero } from "../data/NR-content";

export default function NRHero() {
  return (
    <section
      id="inicio"
      className="relative flex min-h-[100svh] items-center overflow-hidden bg-nr-black"
    >
      {/* Imagen de fondo cinematográfica */}
      <div className="absolute inset-0">
        <NRImage
          src={hero.imageUrl}
          alt={hero.imageAlt}
          loading="eager"
          className="h-full w-full origin-center object-cover sm:animate-pan-slow"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-nr-black via-nr-black/55 to-nr-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-nr-black/80 via-nr-black/30 to-transparent" />
      </div>

      <Container className="relative pt-28 pb-24">
        <div
          className="inline-flex animate-fade-in items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 backdrop-blur-sm"
          style={{ animationDelay: "0ms" }}
        >
          <span className="h-1.5 w-1.5 rounded-full bg-nr-blue-bright" />
          <span className="text-xs font-medium uppercase tracking-eyebrow text-white/75">
            {hero.eyebrow}
          </span>
        </div>

        <h1
          className="mt-7 max-w-3xl animate-fade-up text-balance text-4xl font-bold leading-[1.07] tracking-tight text-white sm:text-5xl lg:text-[3.8rem]"
          style={{ animationDelay: "80ms" }}
        >
          {hero.title}
        </h1>

        <p
          className="mt-7 max-w-xl animate-fade-up text-lg leading-relaxed text-white/70"
          style={{ animationDelay: "200ms" }}
        >
          {hero.subtitle}
        </p>

        <div
          className="mt-10 flex animate-fade-up flex-col gap-3 sm:flex-row sm:items-center"
          style={{ animationDelay: "320ms" }}
        >
          <NRButton href="#propiedades" size="lg" withArrow>
            {hero.primaryCta}
          </NRButton>
          <NRButton href="#contacto" variant="outline" size="lg">
            {hero.secondaryCta}
          </NRButton>
        </div>

        <div
          className="mt-16 grid max-w-2xl animate-fade-up grid-cols-3 gap-6 border-t border-white/12 pt-8 sm:gap-10"
          style={{ animationDelay: "440ms" }}
        >
          {hero.stats.map((s) => (
            <div key={s.label}>
              <div className="tnum text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {s.value}
              </div>
              <div className="mt-1 text-xs leading-snug text-white/55 sm:text-sm">
                {s.label}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
