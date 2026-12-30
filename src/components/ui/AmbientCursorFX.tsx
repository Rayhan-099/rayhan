"use client";

import React, { useEffect, useRef, useState } from "react";

export function AmbientCursorFX() {
  const ringRef = useRef<HTMLDivElement>(null);
  const [label, setLabel] = useState<string>("");
  const [active, setActive] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    setActive(true);

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let raf = 0;

    const onMove = (e: MouseEvent) => {
      mx = e.clientX;
      my = e.clientY;
      const target = e.target as HTMLElement | null;
      const cursorEl = target?.closest("[data-cursor]") as HTMLElement | null;
      const kind = cursorEl?.getAttribute("data-cursor") || "";
      if (kind === "project") setLabel("VIEW");
      else if (kind === "play") setLabel("PLAY");
      else if (kind === "relic") setLabel("RELIC");
      else setLabel("");
    };

    const tick = () => {
      rx += (mx - rx) * 0.18;
      ry += (my - ry) * 0.18;
      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      }
      raf = requestAnimationFrame(tick);
    };

    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(tick);

    return () => {
      window.removeEventListener("mousemove", onMove);
      cancelAnimationFrame(raf);
    };
  }, []);

  if (!active) return null;

  return (
    <div
      ref={ringRef}
      aria-hidden="true"
      className={`fixed top-0 left-0 z-[70] pointer-events-none hidden lg:flex items-center justify-center rounded-full border transition-[width,height,border-color,background-color] duration-200 ${
        label
          ? "w-14 h-14 border-ember bg-ember/15"
          : "w-7 h-7 border-porcelain/25 bg-transparent"
      }`}
    >
      {label && (
        <span className="font-mojangles text-[9px] text-porcelain tracking-wider">
          {label}
        </span>
      )}
    </div>
  );
}
