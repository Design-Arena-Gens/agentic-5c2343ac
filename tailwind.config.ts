import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#3F75FF",
          dark: "#2040B3"
        },
        accent: {
          DEFAULT: "#FFD166",
          dark: "#F4A261"
        }
      },
      fontFamily: {
        display: ["var(--font-playfair)"],
        sans: ["var(--font-inter)"]
      },
      backgroundImage: {
        "hero-gradient":
          "radial-gradient(circle at top left, rgba(63,117,255,0.55), rgba(63,117,255,0)), radial-gradient(circle at bottom right, rgba(255,209,102,0.55), rgba(255,209,102,0))"
      }
    }
  },
  plugins: []
};

export default config;
