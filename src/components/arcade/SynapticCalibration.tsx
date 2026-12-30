"use client";

import React, { useEffect, useRef, useState } from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { soundEngine } from "@/lib/sound";

type Phase = "idle" | "waiting" | "ready" | "early" | "result" | "done";

const TOTAL_ROUNDS = 3;
const BEST_KEY = "rayhan_reflex_best_ms";

export function SynapticCalibration() {
  const { unlockAchievement, unlockTheme } = useUniverse();
  const [phase, setPhase] = useState<Phase>("idle");
  const [rounds, setRounds] = useState<number[]>([]);
  const [lastMs, setLastMs] = useState<number | null>(null);
  const [bestMs, setBestMs] = useState<number | null>(null);
  const startRef = useRef<number>(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(BEST_KEY);
      if (raw) setBestMs(Number(raw));
    } catch {
      // ignore
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  const beginRound = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setPhase("waiting");
    soundEngine.tick();
    const delay = 1300 + Math.random() * 2100;
    timerRef.current = setTimeout(() => {
      startRef.current = performance.now();
      setPhase("ready");
      soundEngine.alert();
    }, delay);
  };

  const resetAll = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRounds([]);
    setLastMs(null);
    setPhase("idle");
  };

  const handlePadClick = () => {
    if (phase === "idle" || phase === "result") {
      beginRound();
      return;
    }
    if (phase === "done") {
      resetAll();
      return;
    }
    if (phase === "early") {
      beginRound();
      return;
    }
    if (phase === "waiting") {
      if (timerRef.current) clearTimeout(timerRef.current);
      soundEngine.error();
      setPhase("early");
      return;
    }
    if (phase === "ready") {
      const ms = Math.max(1, Math.round(performance.now() - startRef.current));
      setLastMs(ms);
      soundEngine.success();
      if (ms < 260) {
        unlockAchievement("neural-reflex");
        unlockTheme("nerv");
      }
      if (bestMs === null || ms < bestMs) {
        setBestMs(ms);
        try {
          localStorage.setItem(BEST_KEY, String(ms));
        } catch {
          // ignore
        }
      }
      setRounds((prev) => {
        const next = [...prev, ms];
        setPhase(next.length >= TOTAL_ROUNDS ? "done" : "result");
        return next;
      });
    }
  };

  const avg =
    rounds.length > 0
      ? Math.round(rounds.reduce((a, b) => a + b, 0) / rounds.length)
      : null;

  const rank =
    avg === null
      ? "UNSCORED"
      : avg < 210
        ? "SYNC 100% // OVERCLOCK"
        : avg < 265
          ? "PILOT GRADE // SHARP"
          : avg < 340
            ? "STANDARD // NOMINAL"
            : "RECALIBRATE";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 font-mojangles text-[11px] text-steel-light">
        <span>
          ROUND: <strong className="text-porcelain">{Math.min(rounds.length + (phase === "done" ? 0 : 1), TOTAL_ROUNDS)}/{TOTAL_ROUNDS}</strong>
        </span>
        <span>
          BEST:{" "}
          <strong className="text-ember">
            {bestMs !== null ? `${bestMs} MS` : "---"}
          </strong>
        </span>
      </div>

      {/* Interactive Calibration Chamber */}
      <button
        type="button"
        onClick={handlePadClick}
        className={`relative w-full min-h-[250px] sm:min-h-[280px] rounded-lg border-2 flex flex-col items-center justify-center p-6 text-center transition-all duration-150 select-none cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ember ${
          phase === "ready"
            ? "bg-ember border-porcelain text-eclipse-black scale-[1.01]"
            : phase === "waiting"
              ? "bg-burgundy/40 border-crimson text-porcelain"
              : phase === "early"
                ? "bg-eclipse-black border-crimson-hover text-ember"
                : "bg-eclipse-black border-gunmetal-border hover:border-ember/70 text-porcelain"
        }`}
      >
        {/* Eva Crosshair Ring */}
        <div
          aria-hidden="true"
          className={`w-28 h-28 rounded-full border flex items-center justify-center mb-4 transition-all duration-200 ${
            phase === "ready"
              ? "border-eclipse-black scale-110"
              : phase === "waiting"
                ? "border-ember/70 animate-pulse"
                : "border-gunmetal-border"
          }`}
        >
          <span
            className={`font-matisse text-2xl ${
              phase === "ready" ? "text-eclipse-black" : "text-ember"
            }`}
          >
            {phase === "ready" ? "!" : phase === "waiting" ? "零" : "Ψ"}
          </span>
        </div>

        <span className="font-matisse text-2xl sm:text-3xl tracking-wide uppercase">
          {phase === "idle" && "Initiate Sync"}
          {phase === "waiting" && "Hold Position..."}
          {phase === "ready" && "SYNC NOW!"}
          {phase === "early" && "Too Early"}
          {phase === "result" && `${lastMs} MS`}
          {phase === "done" && `AVG ${avg} MS`}
        </span>

        <span
          className={`font-mojangles text-[11px] mt-2 ${
            phase === "ready" ? "text-eclipse-black/80" : "text-steel"
          }`}
        >
          {phase === "idle" && "Click or tap when the chamber flashes ember."}
          {phase === "waiting" && "Wait for signal flash before tapping."}
          {phase === "ready" && "TAP / CLICK!"}
          {phase === "early" && "Tap to retry this round."}
          {phase === "result" && `Tap to start round ${rounds.length + 1}/${TOTAL_ROUNDS}.`}
          {phase === "done" && `${rank} — Tap to run again.`}
        </span>
      </button>

      {/* Recorded Rounds */}
      <div className="grid grid-cols-3 gap-2.5 font-mojangles text-xs">
        {Array.from({ length: TOTAL_ROUNDS }).map((_, i) => (
          <div
            key={i}
            className="p-2.5 rounded border border-gunmetal bg-eclipse-black text-center"
          >
            <span className="text-[10px] text-steel block">R0{i + 1}</span>
            <span className={rounds[i] !== undefined ? "text-porcelain" : "text-steel/40"}>
              {rounds[i] !== undefined ? `${rounds[i]} MS` : "---"}
            </span>
          </div>
        ))}
      </div>

      <p className="font-mojangles text-[10px] text-steel text-center">
        Hit under 260 MS to unlock MAGI ALERT (Evangelion) visual protocol.
      </p>
    </div>
  );
}
