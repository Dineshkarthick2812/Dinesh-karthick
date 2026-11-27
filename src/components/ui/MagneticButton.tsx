"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";

interface MagneticButtonProps {
  children: React.ReactNode;
  href?: string;
  download?: boolean | string;
  target?: string;
  rel?: string;
  onClick?: (e: React.MouseEvent<HTMLElement>) => void;
  variant?: "primary" | "secondary" | "ghost";
  className?: string;
  type?: "button" | "submit" | "reset";
  disabled?: boolean;
  ariaLabel?: string;
}

/**
 * Clean Prime-style rounded action button with subtle hover lift.
 */
export default function MagneticButton({
  children,
  href,
  download,
  target,
  rel,
  onClick,
  variant = "primary",
  className = "",
  type = "button",
  disabled = false,
  ariaLabel,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const prefersReducedMotion = useReducedMotion();

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (prefersReducedMotion || disabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    setOffset({
      x: (e.clientX - centerX) * 0.12,
      y: (e.clientY - centerY) * 0.12,
    });
  };

  const handleMouseLeave = () => {
    setOffset({ x: 0, y: 0 });
  };

  const variantClasses = {
    primary:
      "bg-[#00A8E1] text-white border border-[#00A8E1] hover:bg-[#1A98FF] hover:border-[#1A98FF] shadow-md",
    secondary:
      "bg-[#1B2530] text-white border border-white/15 hover:bg-[#232F3E] hover:border-[#00A8E1]/60",
    ghost:
      "bg-transparent text-slate-200 border border-white/15 hover:bg-white/10 hover:text-white",
  }[variant];

  const baseClasses = `group relative inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold tracking-wide transition-all duration-200 cursor-pointer select-none ${variantClasses} ${
    disabled ? "opacity-60 pointer-events-none" : ""
  } ${className}`;

  const innerContent = (
    <span className="relative z-10 inline-flex items-center gap-2">{children}</span>
  );

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      transition={{ type: "spring", stiffness: 280, damping: 22, mass: 0.4 }}
      className="inline-block"
    >
      {href ? (
        <a
          href={href}
          download={download}
          target={target}
          rel={rel}
          onClick={onClick}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          disabled={disabled}
          aria-label={ariaLabel}
          className={baseClasses}
        >
          {innerContent}
        </button>
      )}
    </motion.div>
  );
}
