import Reveal from "@/components/shared/Reveal";

/**
 * Encabezado de sección de Nova Real Estate.
 * Eyebrow con punto luminoso + título grande + subtítulo.
 */
export default function NRSectionHeading({
  eyebrow,
  title,
  subtitle,
  align = "left",
  dark = false,
  className = "",
}) {
  const isCenter = align === "center";
  const titleColor = dark ? "text-nr-ink" : "text-white";
  const subColor = dark ? "text-nr-gray" : "text-white/60";

  return (
    <div
      className={`${isCenter ? "mx-auto text-center" : ""} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <div
            className={`flex items-center gap-3 ${
              isCenter ? "justify-center" : ""
            }`}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-nr-blue opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-nr-blue" />
            </span>
            <span
              className={`text-xs font-semibold uppercase tracking-eyebrow ${
                dark ? "text-nr-blue" : "text-nr-blue-bright"
              }`}
            >
              {eyebrow}
            </span>
          </div>
        </Reveal>
      )}

      <Reveal delay={80}>
        <h2
          className={`mt-5 text-3xl font-bold leading-[1.13] tracking-tight sm:text-4xl lg:text-[2.8rem] ${titleColor}`}
        >
          {title}
        </h2>
      </Reveal>

      {subtitle && (
        <Reveal delay={150}>
          <p
            className={`mt-4 text-base leading-relaxed sm:text-lg ${
              isCenter ? "mx-auto" : ""
            } ${subColor}`}
          >
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}
