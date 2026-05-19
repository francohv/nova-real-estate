import "./globals.css";

export const metadata = {
  title: "Nova Real Estate — Inmobiliaria & Desarrolladora",
  description:
    "Propiedades seleccionadas para invertir, vivir y proyectar tu futuro. Compra, venta, alquileres, tasaciones e inversiones inmobiliarias.",
  openGraph: {
    title: "Nova Real Estate — Inmobiliaria & Desarrolladora",
    description:
      "Conectamos personas, inversores y empresas con oportunidades inmobiliarias pensadas para cada etapa.",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="es">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-nr-black font-sans text-white antialiased">
        {children}
      </body>
    </html>
  );
}
