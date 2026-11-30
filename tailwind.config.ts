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
        ivory: {
          DEFAULT: "#F8F5F0",
          50: "#FCFAF7",
          100: "#F8F5F0",
          200: "#F0E9DF",
        },
        beige: {
          DEFAULT: "#E9E0D5",
          light: "#F2ECE3",
          dark: "#D8CCBD",
        },
        sand: {
          DEFAULT: "#D7C6B2",
          light: "#E3D7C7",
          dark: "#C5B29B",
        },
        walnut: {
          DEFAULT: "#654B3B",
          light: "#7D5E4A",
          dark: "#4E3A2D",
          hover: "#533D30",
        },
        espresso: {
          DEFAULT: "#28221E",
          light: "#3E352F",
          dark: "#1A1613",
        },
      },
      fontFamily: {
        serif: ["var(--font-serif)", "Georgia", "Cambria", "serif"],
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
      },
      boxShadow: {
        subtle: "0 2px 10px rgba(40, 34, 30, 0.04)",
        card: "0 10px 30px -10px rgba(40, 34, 30, 0.08)",
        "card-hover": "0 20px 40px -15px rgba(40, 34, 30, 0.12)",
        modal: "0 25px 60px -15px rgba(40, 34, 30, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
