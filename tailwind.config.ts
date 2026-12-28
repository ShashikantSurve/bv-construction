import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: {
          DEFAULT: "#102A43",
          dark: "#0A1C2E",
          light: "#1B3F63",
          muted: "#24496D",
        },
        charcoal: {
          DEFAULT: "#20262E",
          light: "#38414C",
        },
        concrete: {
          DEFAULT: "#E8EAED",
          light: "#F4F5F7",
          dark: "#D1D5DB",
        },
        orange: {
          brand: "#E88A32",
          hover: "#D4761E",
          soft: "#FFF3E6",
        },
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "Montserrat", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "sans-serif"],
      },
      boxShadow: {
        premium: "0 18px 45px -15px rgba(16, 42, 67, 0.16)",
        card: "0 8px 30px -12px rgba(16, 42, 67, 0.12)",
        "card-hover": "0 20px 45px -15px rgba(16, 42, 67, 0.22)",
      },
      backgroundImage: {
        "grid-pattern":
          "linear-gradient(to right, rgba(16,42,67,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(16,42,67,0.06) 1px, transparent 1px)",
      },
    },
  },
  plugins: [],
};

export default config;
