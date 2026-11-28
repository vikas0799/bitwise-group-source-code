import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx,mdx}",
    "./components/**/*.{ts,tsx,mdx}",
    "./lib/**/*.{ts,tsx}"
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "ui-sans-serif", "sans-serif"]
      },
      colors: {
        ink: {
          DEFAULT: "#0b1530",
          soft: "#1e293b"
        },
        navy: {
          950: "#030712",
          900: "#06101f",
          800: "#081a33",
          700: "#0b2450"
        },
        primary: {
          DEFAULT: "#2563eb",
          dark: "#1e3a8a",
          light: "#60a5fa"
        },
        electric: {
          300: "#67e8f9",
          400: "#22d3ee",
          500: "#06b6d4"
        }
      },
      boxShadow: {
        card: "0 1px 2px rgba(15, 23, 42, 0.04), 0 8px 24px -12px rgba(15, 23, 42, 0.12)",
        "card-hover": "0 2px 4px rgba(15, 23, 42, 0.04), 0 24px 48px -20px rgba(30, 64, 175, 0.28)",
        glow: "0 0 36px rgba(34, 211, 238, 0.22)",
        "glow-blue": "0 20px 80px rgba(37, 99, 235, 0.25)"
      },
      backgroundImage: {
        "grid-lines":
          "linear-gradient(rgba(15,23,42,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(15,23,42,0.06) 1px, transparent 1px)",
        "grid-lines-dark":
          "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
        "radial-lines":
          "repeating-radial-gradient(circle at center, rgba(37,99,235,0.10) 0 1px, transparent 1px 34px)"
      },
      keyframes: {
        "fade-up": {
          from: { opacity: "0", transform: "translateY(18px)" },
          to: { opacity: "1", transform: "none" }
        },
        drift: {
          "0%, 100%": { transform: "translate3d(0, 0, 0) scale(1)" },
          "33%": { transform: "translate3d(4%, -6%, 0) scale(1.06)" },
          "66%": { transform: "translate3d(-5%, 4%, 0) scale(0.96)" }
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-10px)" }
        },
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" }
        },
        scan: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(100%)" }
        },
        shimmer: {
          from: { backgroundPosition: "200% 0" },
          to: { backgroundPosition: "-200% 0" }
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.9)", opacity: "0.7" },
          "100%": { transform: "scale(1.6)", opacity: "0" }
        },
        dash: {
          to: { strokeDashoffset: "-24" }
        }
      },
      animation: {
        // CSS (not Framer) for above-the-fold text, so it shows before JavaScript loads.
        "fade-up": "fade-up 0.8s cubic-bezier(0.2, 0.7, 0.2, 1) both",
        drift: "drift 22s ease-in-out infinite",
        "drift-slow": "drift 30s ease-in-out infinite reverse",
        float: "float 6s ease-in-out infinite",
        marquee: "marquee 40s linear infinite",
        scan: "scan 5.5s linear infinite",
        shimmer: "shimmer 6s linear infinite",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.2, 0.6, 0.4, 1) infinite",
        "spin-slow": "spin 48s linear infinite",
        dash: "dash 1.2s linear infinite"
      }
    }
  },
  plugins: []
};

export default config;
