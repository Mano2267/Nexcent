import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./data/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: "#4CAF50",
        ink: "#4D4D4D",
        navy: "#263238",
        soft: "#F5F7F9"
      },
      boxShadow: {
        card: "0 10px 28px rgba(38, 50, 56, 0.12)"
      }
    }
  },
  plugins: []
};

export default config;
