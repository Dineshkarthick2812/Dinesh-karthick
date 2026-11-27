"use client";

import React, { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface TraceSegment {
  points: { x: number; y: number }[];
  progress: number;
  speed: number;
  color: string;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  alpha: number;
  color: string;
}

/**
 * Interactive circuit-board background with orthogonal PCB pathways,
 * animated signal packets, floating particles, and cursor proximity node glow.
 */
export default function CircuitBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const mouse = { x: -9999, y: -9999 };

    const colors = ["#22d3ee", "#3b82f6", "#a855f7"];
    let traces: TraceSegment[] = [];
    let particles: FloatingParticle[] = [];

    const buildScene = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const traceCount = width < 768 ? 14 : 26;
      const gridSize = 48;

      traces = Array.from({ length: traceCount }, (_, i) => {
        const startX = Math.floor((Math.random() * width) / gridSize) * gridSize;
        const startY = Math.floor((Math.random() * height) / gridSize) * gridSize;
        const step1 = (Math.floor(Math.random() * 5) + 2) * gridSize * (Math.random() > 0.5 ? 1 : -1);
        const step2 = (Math.floor(Math.random() * 4) + 2) * gridSize * (Math.random() > 0.5 ? 1 : -1);
        const step3 = (Math.floor(Math.random() * 4) + 1) * gridSize * (Math.random() > 0.5 ? 1 : -1);

        const points = [
          { x: startX, y: startY },
          { x: startX + step1, y: startY },
          { x: startX + step1, y: startY + step2 },
          { x: startX + step1 + step3, y: startY + step2 },
        ];

        return {
          points,
          progress: Math.random(),
          speed: 0.002 + Math.random() * 0.003,
          color: colors[i % colors.length],
        };
      });

      const particleCount = width < 768 ? 28 : 54;
      particles = Array.from({ length: particleCount }, (_, i) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.28,
        vy: (Math.random() - 0.5) * 0.28,
        radius: 1 + Math.random() * 1.6,
        alpha: 0.2 + Math.random() * 0.5,
        color: colors[i % colors.length],
      }));
    };

    const getPointOnPolyline = (points: { x: number; y: number }[], t: number) => {
      const segLengths: number[] = [];
      let total = 0;
      for (let i = 0; i < points.length - 1; i++) {
        const dx = points[i + 1].x - points[i].x;
        const dy = points[i + 1].y - points[i].y;
        const len = Math.hypot(dx, dy);
        segLengths.push(len);
        total += len;
      }
      if (total === 0) return points[0];
      let target = t * total;
      for (let i = 0; i < segLengths.length; i++) {
        if (target <= segLengths[i] || i === segLengths.length - 1) {
          const ratio = segLengths[i] === 0 ? 0 : target / segLengths[i];
          return {
            x: points[i].x + (points[i + 1].x - points[i].x) * ratio,
            y: points[i].y + (points[i + 1].y - points[i].y) * ratio,
          };
        }
        target -= segLengths[i];
      }
      return points[points.length - 1];
    };

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height);

      // Subtle ambient radial cursor glow
      if (mouse.x > 0 && mouse.y > 0) {
        const grad = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 240);
        grad.addColorStop(0, "rgba(34, 211, 238, 0.08)");
        grad.addColorStop(0.5, "rgba(59, 130, 246, 0.03)");
        grad.addColorStop(1, "rgba(5, 8, 20, 0)");
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, width, height);
      }

      // Draw PCB traces & glowing solder pads
      for (const trace of traces) {
        ctx.beginPath();
        ctx.moveTo(trace.points[0].x, trace.points[0].y);
        for (let i = 1; i < trace.points.length; i++) {
          ctx.lineTo(trace.points[i].x, trace.points[i].y);
        }
        ctx.strokeStyle = "rgba(56, 189, 248, 0.075)";
        ctx.lineWidth = 1.25;
        ctx.stroke();

        // Terminal solder pads
        for (const pt of [trace.points[0], trace.points[trace.points.length - 1]]) {
          const dist = Math.hypot(pt.x - mouse.x, pt.y - mouse.y);
          const nearCursor = dist < 170;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, nearCursor ? 3.5 : 2, 0, Math.PI * 2);
          ctx.fillStyle = nearCursor ? trace.color : "rgba(56, 189, 248, 0.22)";
          ctx.fill();
        }

        // Animated signal packet
        if (!prefersReducedMotion) {
          trace.progress = (trace.progress + trace.speed) % 1;
          const packet = getPointOnPolyline(trace.points, trace.progress);

          ctx.beginPath();
          ctx.arc(packet.x, packet.y, 2.4, 0, Math.PI * 2);
          ctx.fillStyle = trace.color;
          ctx.shadowColor = trace.color;
          ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      }

      // Floating glowing particles
      for (const p of particles) {
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < 0) p.x = width;
          if (p.x > width) p.x = 0;
          if (p.y < 0) p.y = height;
          if (p.y > height) p.y = 0;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = p.color;
        ctx.globalAlpha = p.alpha;
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      if (!prefersReducedMotion) {
        animationId = window.requestAnimationFrame(drawFrame);
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    buildScene();
    drawFrame();

    window.addEventListener("resize", buildScene);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener("resize", buildScene);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationId) window.cancelAnimationFrame(animationId);
    };
  }, [prefersReducedMotion]);

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
      {/* Atmospheric gradient orbs */}
      <div className="absolute -top-40 -left-32 h-[520px] w-[520px] rounded-full bg-cyan-500/10 blur-[130px]" />
      <div className="absolute top-1/3 -right-32 h-[480px] w-[480px] rounded-full bg-purple-600/12 blur-[140px]" />
      <div className="absolute bottom-0 left-1/3 h-[420px] w-[420px] rounded-full bg-blue-600/10 blur-[130px]" />
      <div className="absolute inset-0 bg-grid-pattern opacity-45" />
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
