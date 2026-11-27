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
        obsidian: "#050814",
        void: "#080d1f",
        panel: "#0c142b",
        electric: "#3b82f6",
        cyanpulse: "#06b6d4",
        neonglow: "#22d3ee",
        plasma: "#a855f7",
        violetcore: "#7c3aed",
      },
      fontFamily: {
        sans: ["var(--font-space-grotesk)", "system-ui", "sans-serif"],
        display: ["var(--font-orbitron)", "var(--font-space-grotesk)", "sans-serif"],
        mono: ["var(--font-jetbrains-mono)", "monospace"],
      },
      backgroundImage: {
        "gradient-radial": "radial-gradient(var(--tw-gradient-stops))",
        "circuit-grid":
          "linear-gradient(to right, rgba(34, 211, 238, 0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(34, 211, 238, 0.06) 1px, transparent 1px)",
      },
      boxShadow: {
        "neon-cyan": "0 0 24px rgba(34, 211, 238, 0.28), inset 0 0 12px rgba(34, 211, 238, 0.08)",
        "neon-blue": "0 0 28px rgba(59, 130, 246, 0.3), inset 0 0 14px rgba(59, 130, 246, 0.08)",
        "neon-purple": "0 0 28px rgba(168, 85, 247, 0.28), inset 0 0 14px rgba(168, 85, 247, 0.08)",
      },
      animation: {
        "pulse-slow": "pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        "spin-slow": "spin 18s linear infinite",
        "scanline": "scanline 6s linear infinite",
      },
      keyframes: {
        scanline: {
          "0%": { transform: "translateY(-100%)" },
          "100%": { transform: "translateY(400%)" },
        },
      },
    },
  },
  plugins: [],
};

export default config;
