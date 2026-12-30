"use client";

import React, { useEffect, useRef, useState } from "react";

export function OrbitalPreloader() {
  const [visible, setVisible] = useState(true);
  const [fading, setFading] = useState(false);
  const [progress, setProgress] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      setVisible(false);
      return;
    }

    const hasLoaded = sessionStorage.getItem("rayhan_preloader_done");
    if (hasLoaded) {
      setVisible(false);
      return;
    }

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = 180 * dpr;
    canvas.height = 180 * dpr;
    ctx.scale(dpr, dpr);

    const startTime = performance.now();
    const duration = 900;
    const dotsCount = 20;
    const radius = 56;

    const render = (time: number) => {
      const elapsed = time - startTime;
      const t = Math.min(1, elapsed / duration);
      setProgress(Math.round(t * 100));

      ctx.clearRect(0, 0, 180, 180);
      const cx = 90;
      const cy = 90;

      // Outer Silksong hairline ring
      ctx.beginPath();
      ctx.arc(cx, cy, radius + 12, 0, Math.PI * 2);
      ctx.strokeStyle = "rgba(245, 232, 232, 0.12)";
      ctx.lineWidth = 1;
      ctx.stroke();

      // Active progress arc
      ctx.beginPath();
      ctx.arc(cx, cy, radius, -Math.PI / 2, -Math.PI / 2 + t * Math.PI * 2);
      ctx.strokeStyle = "#FF493D";
      ctx.lineWidth = 1.6;
      ctx.stroke();

      // Orbiting particles
      for (let i = 0; i < dotsCount; i++) {
        const angle = (i / dotsCount) * Math.PI * 2 + time * 0.0028;
        const wave = Math.sin(angle * 3 + time * 0.004) * 3;
        const x = cx + Math.cos(angle) * (radius + 6 + wave);
        const y = cy + Math.sin(angle) * (radius + 6 + wave);
        const isLead = i === Math.floor(((time * 0.002) % 1) * dotsCount);
        ctx.beginPath();
        ctx.arc(x, y, isLead ? 2.5 : 1.3, 0, Math.PI * 2);
        ctx.fillStyle = isLead ? "#FF493D" : "rgba(245, 232, 232, 0.45)";
        ctx.fill();
      }

      if (t < 1) {
        rafRef.current = requestAnimationFrame(render);
      } else {
        setFading(true);
        sessionStorage.setItem("rayhan_preloader_done", "true");
        setTimeout(() => setVisible(false), 420);
      }
    };

    rafRef.current = requestAnimationFrame(render);

    const fallbackTimer = setTimeout(() => {
      setFading(true);
      setTimeout(() => setVisible(false), 260);
    }, 1350);

    return () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(fallbackTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-50 pointer-events-none flex flex-col items-center justify-center bg-eclipse-black transition-opacity duration-400 ease-out ${
        fading ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div className="relative flex flex-col items-center">
        <div className="relative w-[180px] h-[180px] flex items-center justify-center">
          <canvas
            ref={canvasRef}
            style={{ width: "180px", height: "180px" }}
            className="absolute inset-0 select-none pointer-events-none"
          />
          <span className="font-matisse text-4xl text-porcelain select-none">
            零
          </span>
        </div>

        <span className="font-cyberpunk text-[10px] tracking-[0.26em] text-ember mt-4">
          BOOTING
        </span>
        <span className="font-mojangles text-xs text-steel tabular-nums tracking-widest mt-1">
          {String(progress).padStart(3, "0")}%
        </span>
      </div>
    </div>
  );
}
