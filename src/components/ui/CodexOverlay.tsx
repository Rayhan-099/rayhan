"use client";

import React from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { IconClose } from "./CustomIcons";

export function CodexOverlay() {
  const { codexOpen, setCodexOpen, setTheme, unlockTheme } = useUniverse();

  if (!codexOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-eclipse-black/92"
      role="dialog"
      aria-modal="true"
      aria-labelledby="codex-title"
    >
      <div
        className="fixed inset-0"
        onClick={() => setCodexOpen(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-eclipse-surface border border-relic-gold/40 rounded-lg p-6 sm:p-10 shadow-2xl">
        {/* Corner Filigree */}
        <div className="film-bracket absolute inset-3 pointer-events-none opacity-60" />

        <div className="flex items-start justify-between gap-4 border-b border-gunmetal pb-5 mb-6">
          <div>
            <span className="font-silksong text-[10px] uppercase tracking-[0.22em] text-relic-gold block mb-1">
              Secret Archive Manuscript
            </span>
            <h2
              id="codex-title"
              className="font-cloister text-4xl sm:text-5xl text-porcelain leading-tight"
            >
              The Architect&apos;s Codex
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCodexOpen(false)}
            aria-label="Close Codex"
            className="p-2 text-steel hover:text-porcelain transition-colors"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-6 text-steel-light">
          <p className="font-hywenhei text-sm leading-relaxed text-porcelain/90">
            You found the quiet ledger behind the interface. This portfolio was built to feel less
            like a static resume and more like a curated world — blending disciplined software
            engineering with the games and typography that shaped my taste.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
            <div className="p-4 rounded bg-eclipse-black/60 border border-gunmetal">
              <h3 className="font-cloister text-xl text-relic-gold mb-1">
                Six Voices of Type
              </h3>
              <ul className="space-y-1.5 text-xs">
                <li className="font-hywenhei text-porcelain">HYWenHei-85W · Genshin UI</li>
                <li className="font-mojangles text-steel-light">Mojangles · Minecraft Sandbox</li>
                <li className="font-silksong text-steel-light">Trajan Pro · Silksong Atmosphere</li>
                <li className="font-cyberpunk text-ember text-[11px]">Cyberpunk Hud</li>
                <li className="font-matisse text-porcelain text-sm">Matisse EB · Eva Editorial</li>
                <li className="font-cloister text-relic-gold text-base">Cloister Black · Codex</li>
              </ul>
            </div>

            <div className="p-4 rounded bg-eclipse-black/60 border border-gunmetal">
              <h3 className="font-cloister text-xl text-ember mb-1">
                Secret Passages
              </h3>
              <ul className="space-y-2 text-xs font-mojangles text-steel-light">
                <li>
                  <span className="text-ember">~ / Ctrl+K</span> -&gt; Archive Terminal
                </li>
                <li>
                  <span className="text-ember">Up Up Dn Dn L R L R B A</span> -&gt; Breach
                </li>
                <li>
                  <span className="text-ember">5 Relics</span> -&gt; Scattered on page
                </li>
                <li>
                  <span className="text-ember">theme nerv</span> -&gt; Eva Protocol
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-4 border-t border-gunmetal flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => {
                unlockTheme("nerv");
                setTheme("nerv", true);
              }}
              className="px-4 py-2 rounded bg-crimson hover:bg-crimson-hover text-porcelain font-mojangles text-xs transition-colors"
            >
              ACTIVATE MAGI PROTOCOL
            </button>
            <button
              type="button"
              onClick={() => setCodexOpen(false)}
              className="px-4 py-2 rounded border border-gunmetal hover:border-steel text-steel-light hover:text-porcelain font-hywenhei text-xs transition-colors"
            >
              Seal Manuscript
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
