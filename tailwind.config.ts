import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
    "./store/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        ink: "#17201b",
        paper: "#f8faf8",
        moss: "#dbe9de",
        leaf: "#4a7c59",
        sky: "#d7eef4",
        ember: "#e46b43",
        gold: "#e6b85c",
        ice: "#cceef7"
      },
      boxShadow: {
        card: "0 20px 70px rgba(30, 48, 41, 0.14)"
      }
    }
  },
  plugins: []
};

export default config;
