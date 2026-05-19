"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "@/components/shared/Container";
import NRButton from "./NR-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, nav } from "../data/NR-content";

export default function NRNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? "border-b border-white/10 bg-nr-black/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <Container className="flex h-[72px] items-center justify-between">
        <a href="#inicio" className="flex items-center gap-2.5" aria-label={site.name}>
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-nr-blue text-sm font-bold text-white shadow-nr-blue">
            N
          </span>
          <span className="flex flex-col leading-none">
            <span className="text-[15px] font-bold tracking-tight text-white">
              Nova <span className="text-nr-blue-bright">Real Estate</span>
            </span>
            <span className="mt-1 text-[10px] font-medium uppercase tracking-eyebrow text-white/45">
              Inmobiliaria
            </span>
          </span>
        </a>

        <nav className="hidden items-center gap-8 lg:flex">
          {nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-white/65 transition-colors hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:block">
          <NRButton href={waLink} target="_blank" rel="noopener noreferrer">
            Consultar ahora
          </NRButton>
        </div>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          aria-expanded={open}
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-white lg:hidden"
        >
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </Container>

      <div
        className={`lg:hidden ${
          open ? "pointer-events-auto" : "pointer-events-none"
        }`}
      >
        <div
          className={`absolute inset-x-0 top-[72px] origin-top border-b border-white/10 bg-nr-black/95 backdrop-blur-xl transition-all duration-300 ${
            open ? "scale-y-100 opacity-100" : "scale-y-95 opacity-0"
          }`}
        >
          <Container className="flex flex-col gap-1 py-6">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-xl px-3 py-3 text-base font-medium text-white/85 transition-colors hover:bg-white/5"
              >
                {item.label}
              </a>
            ))}
            <NRButton
              href={waLink}
              target="_blank"
              rel="noopener noreferrer"
              size="lg"
              className="mt-3 w-full"
            >
              Consultar ahora
            </NRButton>
          </Container>
        </div>
      </div>
    </header>
  );
}
