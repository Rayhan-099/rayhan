"use client";

import React, { useEffect, useState } from "react";
import { VoxelLab } from "../arcade/VoxelLab";
import { CodeBreach } from "../arcade/CodeBreach";
import { SynapticCalibration } from "../arcade/SynapticCalibration";
import { soundEngine } from "@/lib/sound";

type GameTab = "voxel" | "breach" | "reflex";

const GAMES: { id: GameTab; label: string; tag: string; font: string; desc: string }[] = [
  {
    id: "voxel",
    label: "Voxel Lab",
    tag: "SANDBOX",
    font: "font-mojangles",
    desc: "Mine ores, swap palettes, and place pixel blocks.",
  },
  {
    id: "breach",
    label: "Code Breach",
    tag: "DEBUG",
    font: "font-cyberpunk",
    desc: "Spot the defect across Python, JS, and SQL snippets.",
  },
  {
    id: "reflex",
    label: "Synaptic Sync",
    tag: "REFLEX",
    font: "font-matisse",
    desc: "Three-round reaction calibration chamber.",
  },
];

export function Arcade() {
  const [active, setActive] = useState<GameTab>("voxel");

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (detail === "voxel" || detail === "breach" || detail === "reflex") {
        setActive(detail);
      }
    };
    window.addEventListener("rayhan-arcade-tab", handler);
    return () => window.removeEventListener("rayhan-arcade-tab", handler);
  }, []);

  return (
    <section
      id="arcade"
      className="relative py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
      aria-label="Interactive Developer Arcade"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 pb-6 border-b border-gunmetal/60">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-cyberpunk text-[11px] tracking-[0.2em] text-ember">
              ARCADE
            </span>
            <span className="font-matisse text-xs text-steel/70">起動</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-silksong uppercase tracking-tight text-porcelain">
            Playable Lab
          </h2>
        </div>
        <p className="font-hywenhei text-sm text-steel-light max-w-md leading-relaxed">
          Optional micro-experiments built purely in the browser. Clear them to unlock hidden themes, XP, and archive trophies.
        </p>
      </div>

      {/* Game Selector Tabs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-6" role="tablist" aria-label="Mini-game selector">
        {GAMES.map((g) => {
          const isSel = active === g.id;
          return (
            <button
              key={g.id}
              type="button"
              role="tab"
              aria-selected={isSel}
              data-cursor="play"
              onClick={() => {
                setActive(g.id);
                soundEngine.tick();
              }}
              className={`text-left p-4 rounded-xl border transition-all duration-200 ${
                isSel
                  ? "bg-eclipse-surface border-ember shadow-lg"
                  : "bg-eclipse-black/60 border-gunmetal hover:border-gunmetal-border hover:bg-eclipse-surface/60"
              }`}
            >
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-ember">
                  {g.tag}
                </span>
                <span
                  className={`w-2 h-2 rounded-full ${isSel ? "bg-ember" : "bg-gunmetal-border"}`}
                />
              </div>
              <h3 className={`text-lg text-porcelain ${g.font}`}>{g.label}</h3>
              <p className="font-hywenhei text-xs text-steel mt-1">{g.desc}</p>
            </button>
          );
        })}
      </div>

      {/* Active Game Frame */}
      <div className="relative rounded-xl border border-gunmetal-border bg-eclipse-surface p-6 sm:p-9 shadow-2xl overflow-hidden">
        <div className="film-bracket absolute inset-2.5 pointer-events-none opacity-45" />
        <div className="relative z-10">
          {active === "voxel" && <VoxelLab />}
          {active === "breach" && <CodeBreach />}
          {active === "reflex" && <SynapticCalibration />}
        </div>
      </div>
    </section>
  );
}
