import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        brand: {
          50: "#eefdf8",
          100: "#d5faef",
          500: "#14b37d",
          600: "#109465",
          700: "#0d744f"
        }
      }
    }
  },
  plugins: []
};

export default config;
