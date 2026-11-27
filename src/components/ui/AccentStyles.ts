import type { AccentColor } from "@/data/portfolioData";

export const ACCENT_THEME: Record<
  AccentColor,
  {
    border: string;
    hoverBorder: string;
    glow: string;
    badge: string;
    text: string;
    dot: string;
    line: string;
    hex: string;
  }
> = {
  cyan: {
    border: "border-cyan-400/20",
    hoverBorder: "hover:border-cyan-400/50",
    glow: "hover:shadow-neon-cyan",
    badge: "bg-cyan-500/10 text-cyan-300 border-cyan-400/30",
    text: "text-cyan-300",
    dot: "bg-cyan-400",
    line: "from-cyan-400/80 to-blue-500/20",
    hex: "#22d3ee",
  },
  blue: {
    border: "border-blue-400/20",
    hoverBorder: "hover:border-blue-400/50",
    glow: "hover:shadow-neon-blue",
    badge: "bg-blue-500/10 text-blue-300 border-blue-400/30",
    text: "text-blue-300",
    dot: "bg-blue-400",
    line: "from-blue-400/80 to-purple-500/20",
    hex: "#3b82f6",
  },
  purple: {
    border: "border-purple-400/20",
    hoverBorder: "hover:border-purple-400/50",
    glow: "hover:shadow-neon-purple",
    badge: "bg-purple-500/10 text-purple-300 border-purple-400/30",
    text: "text-purple-300",
    dot: "bg-purple-400",
    line: "from-purple-400/80 to-cyan-400/20",
    hex: "#a855f7",
  },
};
