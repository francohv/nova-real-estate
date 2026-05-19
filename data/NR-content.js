/**
 * CONTENIDO EDITABLE — Nova Real Estate (demo conceptual ficticia)
 * --------------------------------------------------------------------
 * Todo el texto, datos de contacto, propiedades y zonas viven acá,
 * separados del diseño. Para personalizar la demo, editá solo este archivo.
 */

export const site = {
  name: "Nova Real Estate",
  tagline: "Inmobiliaria & Desarrolladora",
  // Datos de contacto FICTICIOS — reemplazables.
  whatsapp: "5493512345678", // solo dígitos, formato internacional
  phoneDisplay: "+54 351 234-5678",
  email: "info@novarealestate.com.ar",
  address: "Av. Rafael Núñez 4200, Cerro de las Rosas — Córdoba, Argentina",
  hours: "Lun a Vie 9:00–19:00 · Sáb 9:00–13:00",
  social: {
    instagram: "#",
    linkedin: "#",
    facebook: "#",
  },
  whatsappMessage:
    "Hola Nova Real Estate, quisiera hacer una consulta sobre propiedades.",
};

export const nav = [
  { label: "Propiedades", href: "#propiedades" },
  { label: "Servicios", href: "#servicios" },
  { label: "Asesores", href: "#asesores" },
  { label: "Proceso", href: "#proceso" },
  { label: "Zonas", href: "#zonas" },
  { label: "Contacto", href: "#contacto" },
];

export const hero = {
  eyebrow: "Inmobiliaria & Desarrolladora",
  title:
    "Propiedades seleccionadas para invertir, vivir y proyectar tu futuro.",
  subtitle:
    "En Nova Real Estate conectamos personas, inversores y empresas con oportunidades inmobiliarias pensadas para cada etapa.",
  primaryCta: "Ver propiedades",
  secondaryCta: "Consultar ahora",
  imageUrl:
    "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1900&q=80",
  imageAlt: "Residencia moderna premium iluminada al atardecer",
  stats: [
    { value: "+250", label: "operaciones cerradas" },
    { value: "15", label: "años en el mercado" },
    { value: "6", label: "zonas premium" },
  ],
};

export const properties = {
  eyebrow: "Propiedades destacadas",
  title: "Oportunidades seleccionadas",
  subtitle:
    "Una selección curada de propiedades con potencial para vivir o invertir.",
  // Microcopy del lightbox
  detailLabel: "Ver propiedad",
  ctaLabel: "Consultar por esta propiedad",
  items: [
    {
      name: "Departamento premium en zona norte",
      status: "En venta",
      price: "USD 185.000",
      location: "Zona Norte, Córdoba",
      specs: ["2 ambientes", "68 m²", "Balcón aterrazado"],
      area: "68 m²",
      bedrooms: "1 dormitorio",
      bathrooms: "1 baño",
      longDescription:
        "Departamento en torre premium con balcón aterrazado y vistas abiertas. Cocina integrada, amenities completos (pileta, SUM, parrillas) y excelente conectividad con avenidas principales.",
      highlights: [
        "Torre con amenities",
        "Cochera cubierta incluida",
        "Apto crédito hipotecario",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Casa familiar con jardín",
      status: "En venta",
      price: "USD 320.000",
      location: "Villa Belgrano, Córdoba",
      specs: ["4 ambientes", "240 m²", "Jardín y pileta"],
      area: "240 m² cubiertos",
      bedrooms: "3 dormitorios",
      bathrooms: "2 baños",
      longDescription:
        "Casa de tres dormitorios sobre lote propio con jardín y pileta. Living-comedor integrado, cocina amplia con isla y quincho con parrilla. Excelente ubicación a metros de colegios y comercios.",
      highlights: [
        "Jardín con pileta",
        "Quincho con parrilla",
        "Lote propio · escritura inmediata",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Local comercial céntrico",
      status: "En alquiler",
      price: "USD 1.800 / mes",
      location: "Centro, Córdoba",
      specs: ["90 m²", "Vidriera a la calle", "Alta circulación"],
      area: "90 m²",
      bedrooms: "—",
      bathrooms: "1 baño",
      longDescription:
        "Local a la calle con amplia vidriera, sobre arteria de alta circulación peatonal. Salón principal, depósito y baño. Habilitación comercial vigente, listo para mudarse.",
      highlights: [
        "Vidriera a la calle",
        "Habilitación vigente",
        "Alta circulación peatonal",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1600&q=80",
    },
    {
      name: "Lote para desarrollo",
      status: "Oportunidad",
      price: "USD 450.000",
      location: "Manantiales, Córdoba",
      specs: ["1.200 m²", "Apto edificio", "Zona en crecimiento"],
      area: "1.200 m²",
      bedrooms: "—",
      bathrooms: "—",
      longDescription:
        "Terreno apto para desarrollo en zona de fuerte expansión, con normativa para edificio en altura. Excelente acceso, servicios cercanos y proyección de revalorización.",
      highlights: [
        "Apto edificio en altura",
        "Servicios disponibles",
        "Zona en expansión",
      ],
      imageUrl:
        "https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1600&q=80",
    },
  ],
};

export const services = {
  eyebrow: "Servicios inmobiliarios",
  title: "Todo lo que necesitás, en un solo lugar",
  subtitle:
    "Acompañamos cada tipo de operación con criterio profesional y foco en resultados.",
  items: [
    {
      icon: "Home",
      title: "Compra y venta de propiedades",
      description:
        "Gestión integral de la operación, desde la búsqueda hasta la firma.",
    },
    {
      icon: "KeyRound",
      title: "Alquileres",
      description:
        "Propiedades en alquiler y administración con respaldo y claridad.",
    },
    {
      icon: "Calculator",
      title: "Tasaciones",
      description:
        "Valuación profesional basada en datos reales del mercado local.",
    },
    {
      icon: "TrendingUp",
      title: "Inversiones inmobiliarias",
      description:
        "Detectamos oportunidades con potencial de renta y revalorización.",
    },
    {
      icon: "Building2",
      title: "Desarrollos",
      description:
        "Proyectos y emprendimientos con acompañamiento de principio a fin.",
    },
    {
      icon: "Handshake",
      title: "Asesoramiento personalizado",
      description:
        "Una estrategia adaptada a tus objetivos, tu tiempo y tu presupuesto.",
    },
  ],
};

export const whyUs = {
  eyebrow: "Por qué Nova",
  title: "Una inmobiliaria que trabaja distinto",
  subtitle:
    "Menos promesas genéricas y más compromisos concretos. Esto es lo que podés esperar de nosotros.",
  items: [
    {
      icon: "BadgeCheck",
      title: "Propiedades verificadas",
      description:
        "Documentación e impuestos revisados antes de publicar cada propiedad.",
    },
    {
      icon: "UserRound",
      title: "Un asesor a cargo",
      description:
        "Te atiende y sigue tu operación siempre el mismo asesor, no un call center.",
    },
    {
      icon: "LineChart",
      title: "Números reales del mercado",
      description:
        "Te mostramos comparables y proyección, no estimaciones vagas.",
    },
    {
      icon: "Route",
      title: "De punta a punta",
      description:
        "Desde la búsqueda hasta la escritura: coordinamos visitas, papeles y cierre.",
    },
    {
      icon: "MapPin",
      title: "Mercado local conocido",
      description:
        "Operamos en las zonas de mayor demanda y proyección de Córdoba.",
    },
    {
      icon: "ShieldCheck",
      title: "Transparencia total",
      description:
        "Comisiones, plazos y condiciones por escrito antes de firmar.",
    },
  ],
};

export const process = {
  eyebrow: "Proceso de consulta",
  title: "Cómo trabajamos con vos",
  subtitle:
    "Un recorrido simple y ordenado para llegar a la propiedad correcta.",
  steps: [
    {
      title: "Escuchamos qué estás buscando",
      description: "Entendemos tu objetivo, presupuesto y prioridades.",
    },
    {
      title: "Seleccionamos oportunidades",
      description: "Filtramos opciones alineadas a lo que necesitás.",
    },
    {
      title: "Coordinamos visitas",
      description: "Organizamos recorridos sin que pierdas tiempo.",
    },
    {
      title: "Te asesoramos en la decisión",
      description: "Analizamos pros, contras y números con vos.",
    },
    {
      title: "Acompañamos la operación",
      description: "Gestionamos el cierre con respaldo profesional.",
    },
  ],
};

export const zones = {
  eyebrow: "Zonas destacadas",
  title: "Dónde operamos",
  subtitle:
    "Conocemos en profundidad las zonas con mayor demanda y proyección.",
  items: [
    {
      name: "Nueva Córdoba",
      tag: "Urbano · Renta",
      imageUrl:
        "https://images.unsplash.com/photo-1486325212027-8081e485255e?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Zona Norte",
      tag: "Residencial",
      imageUrl:
        "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Cerro de las Rosas",
      tag: "Premium",
      imageUrl:
        "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Centro",
      tag: "Comercial",
      imageUrl:
        "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Villa Belgrano",
      tag: "Familiar",
      imageUrl:
        "https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?auto=format&fit=crop&w=900&q=80",
    },
    {
      name: "Manantiales",
      tag: "Desarrollo",
      imageUrl:
        "https://images.unsplash.com/photo-1480074568708-e7b720bb3f09?auto=format&fit=crop&w=900&q=80",
    },
  ],
};

export const team = {
  eyebrow: "Nuestros asesores",
  title: "Quiénes te van a acompañar",
  subtitle:
    "Trabajás directo con tu asesor. Sin call centers ni respuestas impersonales.",
  members: [
    {
      name: "Camila Ríos",
      role: "Broker · Zona Norte y Cerro",
      bio: "Especializada en residencial premium e inversiones de renta en Córdoba capital.",
      credential: "Matrícula CCI 1842 · 8 años en el mercado",
      imageUrl:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato de Camila Ríos, broker de Nova Real Estate",
    },
    {
      name: "Diego Salinas",
      role: "Asesor · Comercial y desarrollos",
      bio: "Foco en locales, oficinas y lotes para desarrollo. Más de 10 años acompañando inversores.",
      credential: "Matrícula CCI 2117 · 10 años en el mercado",
      imageUrl:
        "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=900&q=80",
      imageAlt: "Retrato de Diego Salinas, asesor de Nova Real Estate",
    },
  ],
};

export const testimonials = {
  eyebrow: "Testimonios",
  title: "Lo que dicen quienes confiaron en Nova",
  items: [
    {
      quote:
        "Vendimos la casa en 6 semanas y al precio que nos habían proyectado. Acompañamiento real en cada visita.",
      author: "Familia Suárez",
      role: "Venta · Villa Belgrano",
    },
    {
      quote:
        "Encontraron una unidad que se ajustaba a nuestro presupuesto y nos mostraron números reales de renta. Cerramos en menos de un mes.",
      author: "L. Moreno",
      role: "Inversión · Nueva Córdoba",
    },
  ],
};

export const finalCta = {
  eyebrow: "Demos el próximo paso",
  title: "Encontrá la propiedad adecuada para tu próximo paso.",
  text: "Contanos qué estás buscando y te ayudamos a encontrar una opción alineada a tus objetivos.",
  button: "Hablar con un asesor",
  imageUrl:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1800&q=80",
  imageAlt: "Propiedad residencial premium al atardecer",
};

export const contact = {
  eyebrow: "Contacto",
  title: "Consultá ahora",
  subtitle:
    "Completá el formulario o escribinos por WhatsApp. Te respondemos para coordinar una consulta.",
  formNote:
    "Al enviar este formulario aceptás ser contactado por Nova Real Estate. Tus datos se tratan de forma confidencial.",
};
