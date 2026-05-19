# Nova Real Estate — Demo (Prisma Studio)

Landing page **independiente y autocontenida** en **Next.js 14 (App Router) + Tailwind CSS**.

> Demo conceptual ficticia para portfolio. No corresponde a un cliente real.

## Cómo correrlo

```bash
npm install
npm run dev
```

Abrir `http://localhost:3000`.

Build de producción:

```bash
npm run build
npm run start
```

## Estructura

```
NR/
  app/
    layout.jsx      → layout + fuentes + metadata/SEO
    globals.css     → estilos base + animaciones
    page.jsx        → ensambla la landing
  components/
    NR-*.jsx        → componentes de la demo
    shared/         → UI reutilizable (Container, Reveal)
  data/
    NR-content.js   → TODO el copy, propiedades y zonas editables
  lib/
    whatsapp.js     → helper de links de WhatsApp
```

## Personalizar

Todo el contenido editable está en **`data/NR-content.js`**:

- `site` → nombre, **número de WhatsApp**, email, dirección, horarios, redes.
- `properties` → propiedades destacadas (estado, precio, ubicación, specs, imagen).
- `zones` → zonas destacadas (nombre, tag, imagen).
- Resto de claves → textos de cada sección.

> El WhatsApp va en formato internacional, solo dígitos (ej: `5493512345678`).
> Las imágenes son de Unsplash; reemplazá las URLs por fotos reales cuando las tengas.

El formulario de contacto valida del lado del cliente y simula el envío. Para
conectarlo a un backend real, editar el bloque `--- INTEGRACIÓN BACKEND ---`
en `components/NR-Contact.jsx`.

## Stack

Next.js 14 · React 18 · Tailwind CSS 3 · lucide-react · animaciones con
IntersectionObserver nativo · mobile-first · responsive · SEO básico.
