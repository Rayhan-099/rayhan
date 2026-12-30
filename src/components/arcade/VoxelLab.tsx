"use client";

import React, { useCallback, useEffect, useState } from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { soundEngine } from "@/lib/sound";

type BlockId = "empty" | "grass" | "stone" | "wood" | "redstone" | "diamond" | "obsidian" | "ember";

interface BlockDef {
  id: BlockId;
  label: string;
  bg: string;
  top: string;
  shade: string;
}

const BLOCKS: Record<Exclude<BlockId, "empty">, BlockDef> = {
  grass: { id: "grass", label: "Grass", bg: "#6E5039", top: "#6AA854", shade: "#4F3726" },
  stone: { id: "stone", label: "Stone", bg: "#7E7C84", top: "#9E9CA5", shade: "#5A5860" },
  wood: { id: "wood", label: "Oak", bg: "#9C7346", top: "#BC905E", shade: "#704F2C" },
  redstone: { id: "redstone", label: "Redstone", bg: "#69646B", top: "#D9382E", shade: "#4D1714" },
  diamond: { id: "diamond", label: "Diamond", bg: "#6A6E75", top: "#5CE1E6", shade: "#2B6E73" },
  obsidian: { id: "obsidian", label: "Obsidian", bg: "#292032", top: "#423254", shade: "#140F1A" },
  ember: { id: "ember", label: "Ember", bg: "#A51F30", top: "#FF493D", shade: "#5E111B" },
};

const PALETTE: Exclude<BlockId, "empty">[] = [
  "grass",
  "stone",
  "wood",
  "redstone",
  "diamond",
  "obsidian",
  "ember",
];

const COLS = 10;
const ROWS = 7;

const PRESET_TERRAIN: BlockId[][] = [
  ["empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "empty", "empty", "empty", "empty", "empty", "ember", "empty", "empty"],
  ["empty", "empty", "grass", "empty", "empty", "empty", "grass", "grass", "empty", "empty"],
  ["empty", "grass", "grass", "grass", "stone", "grass", "grass", "stone", "grass", "empty"],
  ["grass", "stone", "stone", "redstone", "stone", "stone", "diamond", "stone", "stone", "grass"],
  ["stone", "stone", "obsidian", "stone", "redstone", "stone", "stone", "stone", "obsidian", "stone"],
  ["obsidian", "obsidian", "obsidian", "stone", "obsidian", "obsidian", "obsidian", "stone", "obsidian", "obsidian"],
];

const PRESET_HEART: BlockId[][] = [
  ["empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "ember", "ember", "empty", "empty", "ember", "ember", "empty", "empty"],
  ["empty", "ember", "redstone", "ember", "ember", "ember", "ember", "ember", "ember", "empty"],
  ["empty", "ember", "ember", "ember", "ember", "ember", "ember", "ember", "ember", "empty"],
  ["empty", "empty", "ember", "ember", "ember", "ember", "ember", "ember", "empty", "empty"],
  ["empty", "empty", "empty", "ember", "ember", "ember", "ember", "empty", "empty", "empty"],
  ["empty", "empty", "empty", "empty", "ember", "ember", "empty", "empty", "empty", "empty"],
];

const PRESET_R: BlockId[][] = [
  ["empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "ember", "ember", "ember", "ember", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "ember", "empty", "empty", "ember", "empty", "diamond", "empty", "empty"],
  ["empty", "empty", "ember", "ember", "ember", "empty", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "ember", "empty", "ember", "empty", "empty", "empty", "empty", "empty"],
  ["empty", "empty", "ember", "empty", "empty", "ember", "empty", "empty", "empty", "empty"],
  ["empty", "stone", "stone", "stone", "stone", "stone", "stone", "stone", "empty", "empty"],
];

const cloneGrid = (g: BlockId[][]) => g.map((row) => [...row]);

interface Particle {
  id: number;
  r: number;
  c: number;
  color: string;
}

export function VoxelLab() {
  const { unlockAchievement, unlockTheme } = useUniverse();
  const [grid, setGrid] = useState<BlockId[][]>(() => cloneGrid(PRESET_TERRAIN));
  const [mode, setMode] = useState<"mine" | "build">("mine");
  const [selected, setSelected] = useState<Exclude<BlockId, "empty">>("diamond");
  const [minedCount, setMinedCount] = useState(0);
  const [placedCount, setPlacedCount] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [inventory, setInventory] = useState<Record<string, number>>({
    grass: 4,
    stone: 6,
    wood: 4,
    redstone: 2,
    diamond: 2,
    obsidian: 2,
    ember: 3,
  });

  useEffect(() => {
    if (minedCount >= 5) {
      unlockAchievement("block-breaker");
      unlockTheme("overworld");
    }
  }, [minedCount, unlockAchievement, unlockTheme]);

  const spawnBurst = useCallback((r: number, c: number, color: string) => {
    const id = Date.now() + Math.random();
    setParticles((p) => [...p.slice(-12), { id, r, c, color }]);
    setTimeout(() => {
      setParticles((p) => p.filter((x) => x.id !== id));
    }, 340);
  }, []);

  const handleCell = (r: number, c: number) => {
    const current = grid[r][c];
    if (mode === "mine") {
      if (current === "empty") return;
      const def = BLOCKS[current];
      const next = cloneGrid(grid);
      next[r][c] = "empty";
      setGrid(next);
      setMinedCount((n) => n + 1);
      setInventory((inv) => ({ ...inv, [current]: (inv[current] || 0) + 1 }));
      spawnBurst(r, c, def.top);
      soundEngine.blockBreak();
    } else {
      if (current !== "empty") return;
      const next = cloneGrid(grid);
      next[r][c] = selected;
      setGrid(next);
      setPlacedCount((n) => n + 1);
      spawnBurst(r, c, BLOCKS[selected].top);
      soundEngine.blockPlace();
    }
  };

  const applyPreset = (preset: BlockId[][]) => {
    setGrid(cloneGrid(preset));
    soundEngine.chime();
  };

  const clearWorld = () => {
    setGrid(Array.from({ length: ROWS }, () => Array.from({ length: COLS }, () => "empty" as BlockId)));
    soundEngine.blockBreak();
  };

  return (
    <div className="space-y-5 font-mojangles">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setMode("mine");
              soundEngine.tick();
            }}
            className={`px-3.5 py-2 rounded border text-xs transition-colors ${
              mode === "mine"
                ? "bg-ember text-eclipse-black border-ember"
                : "bg-eclipse-black text-steel-light border-gunmetal hover:border-steel"
            }`}
          >
            MINE MODE
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("build");
              soundEngine.tick();
            }}
            className={`px-3.5 py-2 rounded border text-xs transition-colors ${
              mode === "build"
                ? "bg-relic-gold text-eclipse-black border-relic-gold"
                : "bg-eclipse-black text-steel-light border-gunmetal hover:border-steel"
            }`}
          >
            BUILD MODE
          </button>
        </div>

        <div className="flex items-center gap-3 text-[11px] text-steel-light">
          <span>
            MINED: <strong className="text-ember">{minedCount}</strong>
            {minedCount < 5 && <span className="text-steel"> / 5</span>}
          </span>
          <span>
            PLACED: <strong className="text-relic-gold">{placedCount}</strong>
          </span>
        </div>
      </div>

      {/* Playable Voxel Grid */}
      <div
        className="relative mx-auto max-w-[440px] rounded border-2 border-gunmetal-border bg-eclipse-black p-2 shadow-inner pixelated"
        aria-label="Interactive Voxel Lab block grid"
      >
        <div
          className="grid gap-1"
          style={{ gridTemplateColumns: `repeat(${COLS}, minmax(0, 1fr))` }}
        >
          {grid.map((row, r) =>
            row.map((cell, c) => {
              const burst = particles.find((p) => p.r === r && p.c === c);
              if (cell === "empty") {
                return (
                  <button
                    key={`${r}-${c}`}
                    type="button"
                    onClick={() => handleCell(r, c)}
                    aria-label={`Empty cell row ${r + 1} col ${c + 1}`}
                    className={`relative aspect-square rounded-[2px] border transition-colors ${
                      mode === "build"
                        ? "border-gunmetal/60 hover:border-relic-gold/80 bg-eclipse-surface/35 hover:bg-eclipse-surface"
                        : "border-gunmetal/25 bg-eclipse-surface/15"
                    }`}
                  >
                    {burst && (
                      <span
                        className="absolute inset-1 rounded-[1px] opacity-80 animate-ping"
                        style={{ backgroundColor: burst.color }}
                      />
                    )}
                  </button>
                );
              }
              const def = BLOCKS[cell];
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCell(r, c)}
                  aria-label={`${def.label} block row ${r + 1} col ${c + 1}`}
                  className="group relative aspect-square rounded-[2px] overflow-hidden transition-transform active:scale-90 hover:brightness-115 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember"
                  style={{
                    backgroundColor: def.bg,
                    boxShadow: `inset 0 4px 0 ${def.top}, inset 0 -4px 0 ${def.shade}`,
                  }}
                >
                  {/* Pixel specular corner */}
                  <span
                    aria-hidden="true"
                    className="absolute top-1 left-1 w-1.5 h-1.5 opacity-55"
                    style={{ backgroundColor: "#FFFFFF" }}
                  />
                  {mode === "mine" && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-0 bg-porcelain/0 group-hover:bg-porcelain/15 transition-colors"
                    />
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Hotbar Inventory */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {PALETTE.map((id) => {
          const def = BLOCKS[id];
          const isSel = selected === id && mode === "build";
          return (
            <button
              key={id}
              type="button"
              onClick={() => {
                setSelected(id);
                setMode("build");
                soundEngine.tick();
              }}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded border text-[10px] transition-all ${
                isSel
                  ? "border-relic-gold bg-eclipse-elevated text-porcelain scale-105"
                  : "border-gunmetal bg-eclipse-black text-steel hover:border-steel hover:text-porcelain"
              }`}
            >
              <span
                className="w-3.5 h-3.5 rounded-[1px] shrink-0"
                style={{
                  backgroundColor: def.bg,
                  boxShadow: `inset 0 2px 0 ${def.top}, inset 0 -2px 0 ${def.shade}`,
                }}
              />
              <span>{def.label}</span>
              <span className="text-relic-gold">{inventory[id] || 0}</span>
            </button>
          );
        })}
      </div>

      {/* Presets & Hint */}
      <div className="pt-3 border-t border-gunmetal/60 flex flex-wrap items-center justify-between gap-2 text-[10px] text-steel">
        <div className="flex flex-wrap items-center gap-2">
          <span>PRESETS:</span>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_TERRAIN)}
            className="px-2 py-1 rounded border border-gunmetal hover:border-ember text-steel-light hover:text-porcelain"
          >
            CAVE
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_HEART)}
            className="px-2 py-1 rounded border border-gunmetal hover:border-ember text-steel-light hover:text-porcelain"
          >
            HEART
          </button>
          <button
            type="button"
            onClick={() => applyPreset(PRESET_R)}
            className="px-2 py-1 rounded border border-gunmetal hover:border-ember text-steel-light hover:text-porcelain"
          >
            R-CREST
          </button>
          <button
            type="button"
            onClick={clearWorld}
            className="px-2 py-1 rounded border border-gunmetal hover:border-crimson text-steel hover:text-porcelain"
          >
            CLEAR
          </button>
        </div>
        <span>Mine 5 blocks to unlock VOXEL NIGHT theme.</span>
      </div>
    </div>
  );
}
