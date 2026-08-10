import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./data/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: "#050816",
        card: "#111827",
        "card-2": "#0b1224",
        primary: "#4F46E5",
        accent: "#06B6D4",
        secondary: "#9333EA",
        text: "#FFFFFF",
        muted: "#94A3B8",
        border: "rgba(148,163,184,0.14)",
      },
      fontFamily: {
        display: ["var(--font-display)"],
        body: ["var(--font-body)"],
        mono: ["var(--font-mono)"],
      },
      fontSize: {
        h1: "clamp(3.2rem, 11vw, 7rem)",
        h2: "clamp(2.4rem, 5vw, 3.6rem)",
        h3: "clamp(1.3rem, 3vw, 2rem)",
      },
      borderRadius: {
        xl2: "20px",
      },
      backgroundImage: {
        "gradient-primary": "linear-gradient(120deg, #4F46E5, #06B6D4 50%, #9333EA)",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-6px)" },
        },
        shine: {
          to: { backgroundPosition: "200% 0" },
        },
      },
      animation: {
        float: "float 5s ease-in-out infinite",
        shine: "shine 4s linear infinite",
      },
    },
  },
  plugins: [],
};

export default config;
