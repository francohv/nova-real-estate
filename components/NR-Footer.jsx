import { Instagram, Linkedin, Facebook, Phone, Mail, MapPin } from "lucide-react";
import Container from "@/components/shared/Container";
import { site, nav } from "../data/NR-content";

export default function NRFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-nr-black text-white">
      <Container className="py-16">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nr-blue text-sm font-bold text-white">
                N
              </span>
              <span className="text-base font-bold tracking-tight">
                Nova <span className="text-nr-blue-bright">Real Estate</span>
              </span>
            </div>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-white/55">
              Inmobiliaria & desarrolladora. Conectamos personas, inversores y
              empresas con oportunidades inmobiliarias pensadas para cada etapa.
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.social.instagram}
                aria-label="Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/60 transition-colors hover:border-nr-blue-bright hover:text-white"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href={site.social.linkedin}
                aria-label="LinkedIn"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/60 transition-colors hover:border-nr-blue-bright hover:text-white"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={site.social.facebook}
                aria-label="Facebook"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/12 text-white/60 transition-colors hover:border-nr-blue-bright hover:text-white"
              >
                <Facebook className="h-4 w-4" />
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-white/45">
              Secciones
            </h4>
            <ul className="mt-5 space-y-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-white/60 transition-colors hover:text-white"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-semibold uppercase tracking-eyebrow text-white/45">
              Contacto
            </h4>
            <ul className="mt-5 space-y-4 text-sm text-white/60">
              <li className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.phoneDisplay}
              </li>
              <li className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.email}
              </li>
              <li className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0" />
                {site.address}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-white/10 pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-white/45">
            © {year} {site.name}. Todos los derechos reservados.
          </p>
          <p className="text-xs text-white/45">
            Demo conceptual ficticia · Diseño y desarrollo por{" "}
            <span className="font-semibold text-white/70">Prisma Studio</span>
          </p>
        </div>
      </Container>
    </footer>
  );
}
