import { ArrowRight } from "lucide-react";

/**
 * Botón / link de Nova Real Estate.
 * Estética premium-comercial: pill, glow azul en primary.
 * Variantes: primary | outline | white | ghost
 */
export default function NRButton({
  as = "a",
  href = "#",
  variant = "primary",
  size = "md",
  withArrow = false,
  className = "",
  children,
  ...props
}) {
  const base =
    "group inline-flex items-center justify-center gap-2 rounded-full font-semibold tracking-tight transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-nr-blue-bright focus-visible:ring-offset-2 focus-visible:ring-offset-nr-black";

  const sizes = {
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-4 text-[15px]",
  };

  const variants = {
    primary:
      "bg-nr-blue text-white shadow-nr-blue hover:bg-nr-blue-bright hover:-translate-y-0.5",
    outline:
      "border border-white/25 text-white hover:bg-white/10 hover:border-white/45",
    white: "bg-white text-nr-ink hover:bg-nr-mist hover:-translate-y-0.5",
    ghost: "text-white/80 hover:text-white",
  };

  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`;
  const Tag = as;

  return (
    <Tag href={Tag === "a" ? href : undefined} className={cls} {...props}>
      {children}
      {withArrow && (
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      )}
    </Tag>
  );
}
