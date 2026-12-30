"use client";

import React from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { ACHIEVEMENTS, RELICS, THEMES, TOTAL_XP } from "@/lib/universe";
import { IconClose } from "./CustomIcons";

export function TrophyDrawer() {
  const {
    drawerOpen,
    setDrawerOpen,
    theme,
    setTheme,
    unlockedThemes,
    collectedRelics,
    unlockedAchievements,
    totalXP,
    openCodex,
    setTerminalOpen,
  } = useUniverse();

  if (!drawerOpen) return null;

  const xpPct = Math.round((totalXP / TOTAL_XP) * 100);

  return (
    <div
      className="fixed inset-0 z-[75] flex justify-end bg-eclipse-black/80"
      role="dialog"
      aria-modal="true"
      aria-label="Archive Relics, Achievements and Visual Protocols"
    >
      <div
        className="flex-1"
        onClick={() => setDrawerOpen(false)}
        aria-hidden="true"
      />
      <aside className="relative w-full max-w-md h-full bg-eclipse-surface border-l border-gunmetal-border shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-6 border-b border-gunmetal flex items-start justify-between gap-4">
          <div>
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember block mb-1">
              ARCHIVE LOG
            </span>
            <h2 className="font-matisse text-2xl text-porcelain tracking-tight uppercase">
              Discovery Vault
            </h2>
            <p className="font-mojangles text-[11px] text-steel mt-1">
              XP {totalXP} / {TOTAL_XP} ({xpPct}%)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close Discovery Vault"
            className="p-2 rounded-lg text-steel hover:text-porcelain hover:bg-gunmetal transition-colors"
          >
            <IconClose className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* XP Progress Bar */}
          <div>
            <div className="h-2 w-full bg-eclipse-black border border-gunmetal overflow-hidden">
              <div
                className="h-full bg-ember transition-all duration-500"
                style={{ width: `${xpPct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between font-mojangles text-[11px] text-steel">
              <span>RELICS {collectedRelics.length}/{RELICS.length}</span>
              <span>TROPHIES {unlockedAchievements.length}/{ACHIEVEMENTS.length}</span>
            </div>
          </div>

          {/* Unlockable Theme Switcher */}
          <section className="space-y-3">
            <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-ember">
              Visual Protocols
            </h3>
            <div className="grid grid-cols-1 gap-2.5">
              {THEMES.map((t) => {
                const isUnlocked = unlockedThemes.includes(t.id);
                const isActive = theme === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    disabled={!isUnlocked}
                    onClick={() => isUnlocked && setTheme(t.id)}
                    className={`w-full text-left p-3 rounded-lg border transition-all flex items-center justify-between gap-3 ${
                      isActive
                        ? "border-ember bg-eclipse-elevated"
                        : isUnlocked
                          ? "border-gunmetal bg-eclipse-black/60 hover:border-steel cursor-pointer"
                          : "border-gunmetal/50 bg-eclipse-black/30 opacity-55 cursor-not-allowed"
                    }`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className="w-7 h-7 rounded shrink-0 border border-porcelain/20 flex items-center justify-center"
                        style={{ backgroundColor: t.swatch }}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full"
                          style={{ backgroundColor: t.accent }}
                        />
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span className="font-silksong text-xs text-porcelain">
                            {t.name}
                          </span>
                          {isActive && (
                            <span className="font-mojangles text-[10px] text-ember">
                              ACTIVE
                            </span>
                          )}
                        </div>
                        <p className="font-hywenhei text-[11px] text-steel truncate">
                          {isUnlocked ? t.subtitle : t.unlockHint}
                        </p>
                      </div>
                    </div>
                    {!isUnlocked && (
                      <span className="font-mojangles text-[10px] text-steel shrink-0">
                        LOCKED
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Relics */}
          <section className="space-y-3">
            <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-relic-gold">
              Hidden Relics ({collectedRelics.length}/{RELICS.length})
            </h3>
            <div className="space-y-2">
              {RELICS.map((r) => {
                const found = collectedRelics.includes(r.id);
                return (
                  <div
                    key={r.id}
                    className={`p-3 rounded-lg border flex items-center justify-between gap-3 ${
                      found
                        ? "border-relic-gold/50 bg-eclipse-elevated"
                        : "border-gunmetal/60 bg-eclipse-black/40"
                    }`}
                  >
                    <div className="min-w-0">
                      <p className={`text-xs ${r.fontClass} ${found ? "text-relic-gold" : "text-steel"}`}>
                        {found ? r.name : "Undiscovered Artifact"}
                      </p>
                      <p className="font-hywenhei text-[11px] text-steel mt-0.5">
                        {found ? r.whisper : `Hint: Search the ${r.location}`}
                      </p>
                    </div>
                    <span className="font-mojangles text-[10px] shrink-0 text-steel-light">
                      {found ? "FOUND" : "???"}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Achievements */}
          <section className="space-y-3">
            <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-porcelain">
              Achievements ({unlockedAchievements.length}/{ACHIEVEMENTS.length})
            </h3>
            <div className="space-y-2">
              {ACHIEVEMENTS.map((a) => {
                const done = unlockedAchievements.includes(a.id);
                return (
                  <div
                    key={a.id}
                    className={`p-3 rounded-lg border flex items-start justify-between gap-3 ${
                      done
                        ? "border-ember/50 bg-eclipse-elevated"
                        : "border-gunmetal/50 bg-eclipse-black/40 opacity-70"
                    }`}
                  >
                    <div>
                      <p className="font-hywenhei text-xs text-porcelain">{a.title}</p>
                      <p className="font-hywenhei text-[11px] text-steel mt-0.5">
                        {a.description}
                      </p>
                    </div>
                    <span
                      className={`font-mojangles text-[10px] shrink-0 ${
                        done ? "text-ember" : "text-steel/60"
                      }`}
                    >
                      {done ? `+${a.xp}` : `${a.xp} XP`}
                    </span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Quick Actions */}
          <div className="pt-4 border-t border-gunmetal grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                setTerminalOpen(true);
              }}
              className="px-3 py-2.5 rounded-lg bg-gunmetal hover:bg-gunmetal-border text-porcelain font-mojangles text-[11px] transition-colors"
            >
              OPEN TERMINAL
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerOpen(false);
                openCodex();
              }}
              className="px-3 py-2.5 rounded-lg bg-burgundy hover:bg-crimson text-porcelain font-cloister text-sm transition-colors"
            >
              Open Codex
            </button>
          </div>
        </div>
      </aside>
    </div>
  );
}
