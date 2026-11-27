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
        primeBg: "#0F171E",
        primeSurface: "#1B2530",
        primeCard: "#232F3E",
        primeBlue: "#00A8E1",
        primeSky: "#1A98FF",
        primeMuted: "#8197A4",
      },
      fontFamily: {
        sans: ['"Inter"', '"Segoe UI"', "system-ui", "sans-serif"],
        display: ['"Plus Jakarta Sans"', '"Inter"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono"', "ui-monospace", "SFMono-Regular", "monospace"],
      },
      boxShadow: {
        "prime-card": "0 12px 32px rgba(0, 0, 0, 0.45)",
        "prime-hover": "0 18px 40px rgba(0, 0, 0, 0.65)",
      },
    },
  },
  plugins: [],
};

export default config;
