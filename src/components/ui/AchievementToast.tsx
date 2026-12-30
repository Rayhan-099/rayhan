"use client";

import React from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { IconClose } from "./CustomIcons";

export function AchievementToast() {
  const { toasts, dismissToast } = useUniverse();

  if (toasts.length === 0) return null;

  return (
    <div
      className="fixed bottom-5 right-5 z-[80] flex flex-col gap-2.5 w-[min(340px,calc(100vw-2.5rem))] pointer-events-none"
      aria-live="polite"
      aria-atomic="true"
    >
      {toasts.map((toast) => {
        const accent =
          toast.kind === "relic"
            ? "border-relic-gold/60 text-relic-gold"
            : toast.kind === "theme"
              ? "border-relic-optic/60 text-relic-optic"
              : toast.kind === "achievement"
                ? "border-ember/70 text-ember"
                : "border-gunmetal-border text-porcelain";

        return (
          <div
            key={toast.id}
            role="status"
            className={`pointer-events-auto relative flex items-start gap-3 p-3.5 rounded-lg bg-eclipse-surface/95 border shadow-2xl transition-all duration-300 ${accent}`}
          >
            {/* Genshin-inspired diamond seal */}
            <div className="shrink-0 mt-0.5 w-8 h-8 flex items-center justify-center relative">
              <div className="w-5 h-5 rotate-45 border border-current bg-eclipse-elevated flex items-center justify-center">
                <span className="w-1.5 h-1.5 bg-current" />
              </div>
            </div>

            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between gap-2">
                <span className="font-silksong text-[10px] uppercase tracking-[0.18em] text-steel-light">
                  {toast.kind === "achievement"
                    ? "Achievement Unlocked"
                    : toast.kind === "relic"
                      ? "Relic Recovered"
                      : toast.kind === "theme"
                        ? "Protocol Unlocked"
                        : "System Signal"}
                </span>
                {toast.xp && (
                  <span className="font-mojangles text-[11px] text-relic-gold shrink-0">
                    +{toast.xp} XP
                  </span>
                )}
              </div>
              <p className="font-hywenhei text-xs text-porcelain mt-0.5 leading-snug">
                {toast.title}
              </p>
              <p className="font-hywenhei text-[11px] text-steel mt-0.5 leading-snug">
                {toast.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={() => dismissToast(toast.id)}
              aria-label="Dismiss notification"
              className="text-steel hover:text-porcelain p-1 transition-colors shrink-0"
            >
              <IconClose className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
