import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        // Display/heading font — elegant and distinctive
        display: ["var(--font-display)", "serif"],
        // Body font — clean and readable
        body: ["var(--font-body)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      colors: {
        // Base canvas
        canvas: {
          DEFAULT: "#080d1a",
          50: "#0d1424",
          100: "#111827",
          200: "#1a2235",
          300: "#1f2d42",
        },
        // Surface elevations
        surface: {
          DEFAULT: "#131c30",
          raised: "#1a2540",
          overlay: "#1f2d4d",
        },
        // Borders
        border: {
          DEFAULT: "rgba(255,255,255,0.07)",
          subtle: "rgba(255,255,255,0.04)",
          strong: "rgba(255,255,255,0.14)",
        },
        // Primary accent — warm amber
        amber: {
          DEFAULT: "#e8922a",
          light: "#f0a84a",
          dark: "#c97520",
          muted: "rgba(232,146,42,0.12)",
          glow: "rgba(232,146,42,0.25)",
        },
        // Secondary — soft violet
        violet: {
          DEFAULT: "#8b7cf6",
          light: "#a78bfa",
          dark: "#6d5ce8",
          muted: "rgba(139,124,246,0.12)",
        },
        // Success — emerald
        emerald: {
          DEFAULT: "#10b981",
          light: "#34d399",
          dark: "#059669",
          muted: "rgba(16,185,129,0.12)",
        },
        // Text hierarchy
        text: {
          primary: "#f0f4ff",
          secondary: "#8899bb",
          muted: "#4d6080",
          disabled: "#2d4060",
        },
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "gradient-mesh":
          "radial-gradient(at 40% 20%, rgba(139,124,246,0.08) 0px, transparent 50%), radial-gradient(at 80% 0%, rgba(232,146,42,0.06) 0px, transparent 50%), radial-gradient(at 0% 50%, rgba(16,185,129,0.04) 0px, transparent 50%)",
        "card-gradient":
          "linear-gradient(135deg, rgba(255,255,255,0.04) 0%, rgba(255,255,255,0.01) 100%)",
        "amber-glow":
          "radial-gradient(ellipse at center, rgba(232,146,42,0.15) 0%, transparent 70%)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(0,0,0,0.4), 0 0 0 1px rgba(255,255,255,0.06)",
        "card-hover":
          "0 4px 24px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.1)",
        amber: "0 0 20px rgba(232,146,42,0.2)",
        violet: "0 0 20px rgba(139,124,246,0.2)",
        inner: "inset 0 1px 0 rgba(255,255,255,0.06)",
      },
      animation: {
        "fade-in": "fadeIn 0.4s ease forwards",
        "slide-up": "slideUp 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "slide-in-right":
          "slideInRight 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        "card-flip": "cardFlip 0.6s cubic-bezier(0.16, 1, 0.3, 1) forwards",
        pulse: "pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "shimmer": "shimmer 2s linear infinite",
        "float": "float 3s ease-in-out infinite",
        "glow-pulse": "glowPulse 2s ease-in-out infinite",
      },
      keyframes: {
        fadeIn: {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        slideUp: {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        slideInRight: {
          from: { opacity: "0", transform: "translateX(16px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        cardFlip: {
          from: { transform: "rotateY(0deg)" },
          to: { transform: "rotateY(180deg)" },
        },
        shimmer: {
          from: { backgroundPosition: "-200% 0" },
          to: { backgroundPosition: "200% 0" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-6px)" },
        },
        glowPulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.6" },
        },
      },
      borderRadius: {
        xl: "12px",
        "2xl": "16px",
        "3xl": "24px",
      },
      backdropBlur: {
        xs: "4px",
      },
    },
  },
  plugins: [],
};

export default config;
