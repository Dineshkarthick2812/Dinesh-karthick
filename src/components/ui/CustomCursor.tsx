"use client";

import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";

/**
 * Futuristic engineering reticle cursor for fine-pointer desktop devices.
 * Automatically disabled on touch devices or when reduced-motion is preferred.
 */
export default function CustomCursor() {
  const prefersReducedMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [isInteractive, setIsInteractive] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);

  const ringX = useSpring(cursorX, { stiffness: 320, damping: 28, mass: 0.35 });
  const ringY = useSpring(cursorY, { stiffness: 320, damping: 28, mass: 0.35 });

  useEffect(() => {
    if (prefersReducedMotion || typeof window === "undefined") return;
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setEnabled(true);

    const handleMove = (e: MouseEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      if (!isVisible) setIsVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='button'], input, textarea, [data-magnetic='true']")
      );
      setIsInteractive(interactive);
    };

    const handleLeave = () => setIsVisible(false);
    const handleEnter = () => setIsVisible(true);

    window.addEventListener("mousemove", handleMove, { passive: true });
    document.addEventListener("mouseleave", handleLeave);
    document.addEventListener("mouseenter", handleEnter);

    return () => {
      window.removeEventListener("mousemove", handleMove);
      document.removeEventListener("mouseleave", handleLeave);
      document.removeEventListener("mouseenter", handleEnter);
    };
  }, [prefersReducedMotion, cursorX, cursorY, isVisible]);

  if (!enabled || !isVisible) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[90] hidden md:block">
      {/* Outer HUD reticle */}
      <motion.div
        style={{ x: ringX, y: ringY }}
        animate={{
          scale: isInteractive ? 1.55 : 1,
          borderColor: isInteractive ? "rgba(168, 85, 247, 0.85)" : "rgba(34, 211, 238, 0.55)",
        }}
        transition={{ duration: 0.18 }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-9 w-9 rounded-full border bg-cyan-400/5 shadow-[0_0_16px_rgba(34,211,238,0.22)]"
      />
      {/* Inner core dot */}
      <motion.div
        style={{ x: cursorX, y: cursorY }}
        animate={{
          scale: isInteractive ? 0.55 : 1,
        }}
        className="fixed top-0 left-0 -translate-x-1/2 -translate-y-1/2 h-2 w-2 rounded-full bg-cyan-300 shadow-[0_0_10px_#22d3ee]"
      />
    </div>
  );
}
