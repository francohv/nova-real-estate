import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site } from "../data/NR-content";

/** Botón flotante de WhatsApp, fijo abajo a la derecha. */
export default function NRWhatsAppFloat() {
  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <a
      href={waLink}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar por WhatsApp"
      className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full bg-nr-blue py-3 pl-3 pr-3 text-white shadow-nr-blue transition-all duration-300 hover:bg-nr-blue-bright hover:pr-5 sm:bottom-7 sm:right-7"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/15">
        <MessageCircle className="h-5 w-5" />
      </span>
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-semibold opacity-0 transition-all duration-300 group-hover:max-w-[150px] group-hover:opacity-100 sm:inline">
        Consultá ahora
      </span>
    </a>
  );
}
