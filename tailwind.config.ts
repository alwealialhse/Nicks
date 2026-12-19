/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./lib/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg-rgb) / <alpha-value>)",
        surface: "rgb(var(--surface-rgb) / <alpha-value>)",
        card: "rgb(var(--card-rgb) / <alpha-value>)",
        card2: "rgb(var(--card-2-rgb) / <alpha-value>)",
        line: "var(--line)",
        ink: "rgb(var(--text-rgb) / <alpha-value>)",
        mute: "rgb(var(--muted-rgb) / <alpha-value>)",
        accent: "rgb(var(--accent-rgb) / <alpha-value>)",
        mint: "rgb(var(--mint-rgb) / <alpha-value>)",
        gold: "rgb(var(--gold-rgb) / <alpha-value>)",
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      fontFamily: {
        sans: ["'IBM Plex Sans Arabic'", "'Tajawal'", "system-ui", "-apple-system", "'Segoe UI'", "Tahoma", "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px -12px var(--accent)",
        card: "0 18px 40px -24px rgba(0,0,0,0.95)",
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "sheet-up": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up .4s ease-out both",
        "sheet-up": "sheet-up .28s cubic-bezier(.22,1,.36,1) both",
      },
    },
  },
  plugins: [],
};
