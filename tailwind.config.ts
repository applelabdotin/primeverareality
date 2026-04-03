import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}"
  ],
  theme: {
    extend: {
      colors: {
        canvas: "#080808",
        ink: "#f5f1e8",
        muted: "#a79d8a",
        gold: "#c6a56a",
        bronze: "#7c5e34"
      },
      boxShadow: {
        glow: "0 20px 60px rgba(198, 165, 106, 0.18)"
      },
      backgroundImage: {
        "luxury-grid":
          "linear-gradient(rgba(255,255,255,0.035) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.035) 1px, transparent 1px)"
      }
    }
  },
  plugins: []
};

export default config;
