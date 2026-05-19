"use client";

import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  CheckCircle2,
  Loader2,
} from "lucide-react";
import Container from "@/components/shared/Container";
import Reveal from "@/components/shared/Reveal";
import NRSectionHeading from "./NR-SectionHeading";
import NRButton from "./NR-Button";
import { buildWhatsAppLink } from "@/lib/whatsapp";
import { site, contact } from "../data/NR-content";

const initialForm = { name: "", email: "", phone: "", interest: "", message: "" };

export default function NRContact() {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | sending | success

  const waLink = buildWhatsAppLink(site.whatsapp, site.whatsappMessage);

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = "Ingresá tu nombre.";
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Ingresá un email válido.";
    if (!form.message.trim()) e.message = "Contanos qué estás buscando.";
    return e;
  };

  const handleChange = (ev) => {
    const { name, value } = ev.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (ev) => {
    ev.preventDefault();
    const e = validate();
    setErrors(e);
    if (Object.keys(e).length) return;

    setStatus("sending");
    // --- INTEGRACIÓN BACKEND ---
    // Acá conectarías el envío real (Formspree, EmailJS, API route, etc.).
    // Demo: simulamos el envío exitoso.
    setTimeout(() => {
      setStatus("success");
      setForm(initialForm);
    }, 1100);
  };

  const fieldBase =
    "w-full rounded-xl border bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-white/35 transition-colors focus:outline-none focus:ring-2 focus:ring-nr-blue/40";

  const contactItems = [
    { icon: Phone, label: "Teléfono", value: site.phoneDisplay },
    { icon: Mail, label: "Email", value: site.email },
    { icon: MapPin, label: "Oficina", value: site.address },
    { icon: Clock, label: "Horarios", value: site.hours },
  ];

  return (
    <section id="contacto" className="bg-nr-ink py-24 sm:py-32">
      <Container>
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <NRSectionHeading
              eyebrow={contact.eyebrow}
              title={contact.title}
              subtitle={contact.subtitle}
            />

            <div className="mt-12 space-y-4">
              {contactItems.map((c) => (
                <Reveal
                  key={c.label}
                  className="flex items-start gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5"
                >
                  <div className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-xl bg-nr-blue/15 text-nr-blue-bright">
                    <c.icon className="h-5 w-5" strokeWidth={1.7} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-eyebrow text-white/45">
                      {c.label}
                    </div>
                    <div className="mt-1 text-sm font-medium text-white">
                      {c.value}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={120}>
              <div className="mt-6 flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="text-sm font-semibold text-white">
                    ¿Querés una respuesta inmediata?
                  </p>
                  <p className="mt-0.5 text-sm text-white/55">
                    Escribinos directamente por WhatsApp.
                  </p>
                </div>
                <NRButton
                  href={waLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-shrink-0"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp
                </NRButton>
              </div>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="rounded-3xl border border-white/10 bg-nr-charcoal p-7 sm:p-10">
              {status === "success" ? (
                <div className="flex min-h-[460px] flex-col items-center justify-center text-center">
                  <span className="flex h-16 w-16 items-center justify-center rounded-full bg-nr-blue/15 text-nr-blue-bright">
                    <CheckCircle2 className="h-8 w-8" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold tracking-tight text-white">
                    Consulta enviada
                  </h3>
                  <p className="mt-3 max-w-sm text-sm leading-relaxed text-white/55">
                    Gracias por contactarte con Nova Real Estate. Un asesor te
                    responderá a la brevedad.
                  </p>
                  <button
                    type="button"
                    onClick={() => setStatus("idle")}
                    className="mt-7 text-sm font-semibold text-nr-blue-bright hover:text-white"
                  >
                    Enviar otra consulta
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <label
                      htmlFor="name"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Nombre y apellido
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Tu nombre"
                      className={`${fieldBase} ${
                        errors.name ? "border-red-400/70" : "border-white/12"
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="email"
                        className="mb-2 block text-sm font-semibold text-white"
                      >
                        Email
                      </label>
                      <input
                        id="email"
                        name="email"
                        type="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="tu@email.com"
                        className={`${fieldBase} ${
                          errors.email
                            ? "border-red-400/70"
                            : "border-white/12"
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-red-400">
                          {errors.email}
                        </p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="phone"
                        className="mb-2 block text-sm font-semibold text-white"
                      >
                        Teléfono{" "}
                        <span className="font-normal text-white/45">
                          (opcional)
                        </span>
                      </label>
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="+54 351 ..."
                        className={`${fieldBase} border-white/12`}
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="interest"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      ¿Qué estás buscando?{" "}
                      <span className="font-normal text-white/45">
                        (opcional)
                      </span>
                    </label>
                    <select
                      id="interest"
                      name="interest"
                      value={form.interest}
                      onChange={handleChange}
                      className={`${fieldBase} border-white/12`}
                    >
                      <option className="bg-nr-charcoal" value="">
                        Seleccioná una opción
                      </option>
                      <option className="bg-nr-charcoal">Comprar</option>
                      <option className="bg-nr-charcoal">Vender</option>
                      <option className="bg-nr-charcoal">Alquilar</option>
                      <option className="bg-nr-charcoal">Invertir</option>
                      <option className="bg-nr-charcoal">Tasar una propiedad</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="message"
                      className="mb-2 block text-sm font-semibold text-white"
                    >
                      Contanos qué necesitás
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Describí brevemente tu consulta..."
                      className={`${fieldBase} resize-none ${
                        errors.message
                          ? "border-red-400/70"
                          : "border-white/12"
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-400">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    disabled={status === "sending"}
                    className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-nr-blue px-7 py-4 text-sm font-semibold text-white shadow-nr-blue transition-all duration-300 hover:bg-nr-blue-bright disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {status === "sending" ? (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Enviando...
                      </>
                    ) : (
                      "Consultar ahora"
                    )}
                  </button>

                  <p className="text-center text-xs leading-relaxed text-white/45">
                    {contact.formNote}
                  </p>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
