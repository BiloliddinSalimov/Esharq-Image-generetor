import type { Config } from "tailwindcss";

export default {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        esharq: {
          bg: "#000000",
          accent: "#27DFE9",
        },
        pillar: {
          education: "#3B82F6",
          proof: "#10B981",
          authority: "#8B5CF6",
          pain: "#EF4444",
          brand: "#27DFE9",
        },
      },
      fontFamily: {
        sans: [
          "system-ui",
          "-apple-system",
          "Segoe UI",
          "Roboto",
          "Helvetica",
          "Arial",
          "sans-serif",
        ],
      },
    },
  },
  plugins: [],
} satisfies Config;
