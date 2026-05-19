"use client";

import { useEffect, useState } from "react";
import { MapPin, ArrowUpRight, X, MessageCircle } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRImage from "./NR-Image";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, properties } from "../data/NR-content";

export default function NRProperties() {
  const [active, setActive] = useState(null);
  const property = active !== null ? properties.items[active] : null;

  useEffect(() => {
    document.body.style.overflow = property ? "hidden" : "";
    const onKey = (e) => {
      if (e.key === "Escape") setActive(null);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [property]);

  const waLink = property
    ? buildWhatsAppLink(
        site.whatsapp,
        `Hola Nova Real Estate, me interesa la propiedad "${property.name}" (${property.location}, ${property.price}). Quisiera más información.`
      )
    : "#";

  return (
    <section id="propiedades" className="bg-nr-black py-24 sm:py-32">
      <Container>
        <NRSectionHeading
          eyebrow={properties.eyebrow}
          title={properties.title}
          subtitle={properties.subtitle}
        />

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2">
          {properties.items.map((p, i) => (
            <Reveal
              key={p.name}
              delay={(i % 2) * 110}
              className="group overflow-hidden rounded-3xl border border-white/10 bg-nr-charcoal transition-all duration-500 hover:border-white/20"
            >
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-label={`${properties.detailLabel}: ${p.name}`}
                className="block w-full text-left"
              >
                <div className="relative h-64 overflow-hidden sm:h-72">
                  <NRImage
                    src={p.imageUrl}
                    alt={p.name}
                    className="h-full w-full object-cover transition-transform duration-[1100ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-nr-charcoal/90 via-transparent to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-nr-blue px-3 py-1 text-xs font-semibold text-white shadow-nr-blue">
                    {p.status}
                  </span>
                  <span className="absolute bottom-4 right-4 tnum rounded-full bg-white/10 px-3 py-1.5 text-sm font-bold text-white backdrop-blur-md">
                    {p.price}
                  </span>
                </div>

                <div className="p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-xl font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-nr-blue-bright">
                      {p.name}
                    </h3>
                    <ArrowUpRight className="h-5 w-5 flex-shrink-0 text-white/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-white" />
                  </div>

                  <div className="mt-3 flex items-center gap-2 text-sm text-white/55">
                    <MapPin className="h-4 w-4 text-nr-blue-bright" />
                    {p.location}
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {p.specs.map((s) => (
                      <span
                        key={s}
                        className="rounded-lg bg-white/[0.06] px-3 py-1.5 text-xs font-medium text-white/75"
                      >
                        {s}
                      </span>
                    ))}
                  </div>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </Container>

      {/* Lightbox */}
      {property && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={property.name}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 sm:p-6"
        >
          <div
            className="absolute inset-0 bg-nr-black/85 backdrop-blur-sm"
            onClick={() => setActive(null)}
          />

          <div className="relative z-10 grid max-h-[92vh] w-full max-w-5xl grid-cols-1 overflow-hidden rounded-3xl border border-white/10 bg-nr-charcoal shadow-nr-card lg:grid-cols-[1.1fr_1fr]">
            <button
              type="button"
              onClick={() => setActive(null)}
              aria-label="Cerrar"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-md transition-colors hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <div className="relative h-64 bg-nr-charcoal sm:h-80 lg:h-auto">
              <NRImage
                src={property.imageUrl}
                alt={property.name}
                loading="eager"
                className="h-full w-full object-cover"
              />
              <span className="absolute left-4 top-4 rounded-full bg-nr-blue px-3 py-1 text-xs font-semibold text-white shadow-nr-blue">
                {property.status}
              </span>
              <span className="absolute bottom-4 right-4 tnum rounded-full bg-white/15 px-3 py-1.5 text-sm font-bold text-white backdrop-blur-md">
                {property.price}
              </span>
            </div>

            <div className="flex flex-col overflow-y-auto p-8 sm:p-10">
              <h3 className="text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {property.name}
              </h3>

              <div className="mt-3 flex items-center gap-2 text-sm text-white/60">
                <MapPin className="h-4 w-4 text-nr-blue-bright" />
                {property.location}
              </div>

              <p className="mt-5 text-sm leading-relaxed text-white/70 sm:text-base">
                {property.longDescription}
              </p>

              <dl className="mt-7 grid grid-cols-3 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10">
                <div className="bg-nr-charcoal p-4">
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-white/45">
                    Superficie
                  </dt>
                  <dd className="tnum mt-1 text-sm font-semibold text-white">
                    {property.area}
                  </dd>
                </div>
                <div className="bg-nr-charcoal p-4">
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-white/45">
                    Dormitorios
                  </dt>
                  <dd className="tnum mt-1 text-sm font-semibold text-white">
                    {property.bedrooms}
                  </dd>
                </div>
                <div className="bg-nr-charcoal p-4">
                  <dt className="text-[11px] font-medium uppercase tracking-wide text-white/45">
                    Baños
                  </dt>
                  <dd className="tnum mt-1 text-sm font-semibold text-white">
                    {property.bathrooms}
                  </dd>
                </div>
              </dl>

              <ul className="mt-6 space-y-2.5">
                {property.highlights.map((h) => (
                  <li
                    key={h}
                    className="flex items-start gap-2 text-sm text-white/75"
                  >
                    <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-nr-blue-bright" />
                    {h}
                  </li>
                ))}
              </ul>

              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group mt-8 inline-flex items-center justify-center gap-2 rounded-full bg-nr-blue px-7 py-4 text-sm font-semibold text-white shadow-nr-blue transition-all duration-300 hover:bg-nr-blue-bright hover:-translate-y-0.5"
              >
                <MessageCircle className="h-4 w-4" />
                {properties.ctaLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
