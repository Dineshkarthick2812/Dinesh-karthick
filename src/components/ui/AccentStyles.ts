import type { AccentColor } from "@/data/portfolioData";

/**
 * Clean Prime Video inspired slate & steel-blue accent tokens (no neon colors).
 */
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
    border: "border-white/10",
    hoverBorder: "hover:border-[#00A8E1]/60",
    glow: "hover:shadow-prime-hover",
    badge: "bg-[#00A8E1]/15 text-[#66D1F5] border-[#00A8E1]/35",
    text: "text-[#00A8E1]",
    dot: "bg-[#00A8E1]",
    line: "from-[#00A8E1] to-[#1A98FF]/30",
    hex: "#00A8E1",
  },
  blue: {
    border: "border-white/10",
    hoverBorder: "hover:border-[#1A98FF]/60",
    glow: "hover:shadow-prime-hover",
    badge: "bg-[#1A98FF]/15 text-[#80C4FF] border-[#1A98FF]/35",
    text: "text-[#1A98FF]",
    dot: "bg-[#1A98FF]",
    line: "from-[#1A98FF] to-slate-500/30",
    hex: "#1A98FF",
  },
  purple: {
    border: "border-white/10",
    hoverBorder: "hover:border-slate-400/50",
    glow: "hover:shadow-prime-hover",
    badge: "bg-slate-700/40 text-slate-200 border-slate-500/40",
    text: "text-sky-300",
    dot: "bg-sky-400",
    line: "from-sky-400 to-slate-600/30",
    hex: "#38BDF8",
  },
};
