import { MessageCircle } from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRButton from "./NR-Button";
import NRImage from "./NR-Image";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, finalCta } from "../data/NR-content";

export default function NRFinalCta() {
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <section className="bg-nr-black py-20 sm:py-28">
      <Container>
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10">
            <NRImage
              src={finalCta.imageUrl}
              alt={finalCta.imageAlt}
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-nr-black/75" />
            <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full bg-nr-blue/30 blur-[120px]" />

            <div className="relative px-7 py-16 text-center sm:px-16 sm:py-24">
              <div className="mx-auto max-w-2xl">
                <span className="text-xs font-semibold uppercase tracking-eyebrow text-nr-blue-bright">
                  {finalCta.eyebrow}
                </span>
                <h2 className="mt-5 text-3xl font-bold leading-tight tracking-tight text-white sm:text-[2.7rem]">
                  {finalCta.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-white/70 sm:text-lg">
                  {finalCta.text}
                </p>
                <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <NRButton
                    href={waLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    {finalCta.button}
                  </NRButton>
                  <NRButton
                    href="#contacto"
                    variant="outline"
                    size="lg"
                    className="w-full sm:w-auto"
                  >
                    Completar formulario
                  </NRButton>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
