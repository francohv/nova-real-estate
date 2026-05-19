/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,jsx}",
    "./components/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        /* ---- Nova Real Estate (namespaced: nr-*) ---- */
        "nr-black": "#08090B",
        "nr-ink": "#0E1014",
        "nr-charcoal": "#15181F",
        "nr-graphite": "#222631",
        "nr-paper": "#FFFFFF",
        "nr-mist": "#F4F5F7",
        "nr-gray": "#99A0AD",
        "nr-blue": "#1F5FF0",
        "nr-blue-bright": "#3B82F6",
        "nr-blue-deep": "#0B3FB0",
        "nr-blue-soft": "#E9F0FF",
      },
      fontFamily: {
        sans: [
          "Inter",
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      maxWidth: {
        container: "1280px",
      },
      letterSpacing: {
        eyebrow: "0.2em",
      },
      boxShadow: {
        "nr-card": "0 10px 30px rgba(0,0,0,0.30), 0 30px 70px rgba(0,0,0,0.35)",
        "nr-blue": "0 12px 34px rgba(31,95,240,0.35)",
        "nr-soft": "0 2px 8px rgba(8,9,11,0.06), 0 18px 44px rgba(8,9,11,0.10)",
      },
      backgroundImage: {
        "nr-grid":
          "linear-gradient(rgba(255,255,255,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.045) 1px, transparent 1px)",
        "nr-glow":
          "radial-gradient(60% 60% at 75% 15%, rgba(31,95,240,0.22) 0%, rgba(8,9,11,0) 70%)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "fade-in": {
          "0%": { opacity: "0" },
          "100%": { opacity: "1" },
        },
        "pan-slow": {
          "0%": { transform: "scale(1.04) translate3d(0,0,0)" },
          "100%": { transform: "scale(1.10) translate3d(-1%,1%,0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.85s cubic-bezier(0.16,1,0.3,1) both",
        "fade-in": "fade-in 1.1s ease both",
        "pan-slow": "pan-slow 22s ease-in-out infinite alternate",
      },
    },
  },
  plugins: [],
};
