"use client";

import { useState } from "react";

/**
 * Imagen con fallback de marca.
 * Si la imagen no carga, muestra un placeholder oscuro on-brand
 * en vez de un hueco vacío.
 */
export default function NRImage({
  src,
  alt,
  className = "",
  fallbackLabel = "Nova Real Estate",
  loading = "lazy",
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-nr-charcoal ${className}`}
      >
        <div className="flex flex-col items-center gap-2 text-nr-gray">
          <span className="h-px w-8 bg-nr-blue/60" />
          <span className="text-xs font-semibold uppercase tracking-eyebrow">
            {fallbackLabel}
          </span>
        </div>
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={alt}
      loading={loading}
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
