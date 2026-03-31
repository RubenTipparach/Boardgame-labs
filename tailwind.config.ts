import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        space: {
          900: "#0a0e27",
          800: "#131842",
          700: "#1e2761",
          600: "#2a3a8f",
        },
        rocket: {
          500: "#ff6b35",
          400: "#ff8c5a",
        },
      },
    },
  },
  plugins: [],
};

export default config;
