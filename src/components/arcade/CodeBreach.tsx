"use client";

import React, { useState } from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { soundEngine } from "@/lib/sound";

interface BugChallenge {
  id: string;
  lang: string;
  title: string;
  prompt: string;
  code: string[];
  bugLine: number;
  options: { label: string; correct: boolean; explanation: string }[];
}

const CHALLENGES: BugChallenge[] = [
  {
    id: "async-fastapi",
    lang: "PYTHON",
    title: "01 // Missing Await on Inference",
    prompt: "Lumine's FastAPI endpoint returns a coroutine object instead of JSON predictions.",
    code: [
      "async def analyze_scan(image_bytes: bytes):",
      "    tensor = preprocess(image_bytes)",
      "    result = run_dinov2_inference(tensor)",
      "    return {'top_class': result['label']}",
    ],
    bugLine: 2,
    options: [
      {
        label: "result = await run_dinov2_inference(tensor)",
        correct: true,
        explanation: "PASS: Awaiting the async inference call resolves the prediction dict before indexing.",
      },
      {
        label: "tensor = await preprocess(image_bytes)",
        correct: false,
        explanation: "FAIL: preprocess() is synchronous. The coroutine is run_dinov2_inference().",
      },
      {
        label: "return dict(result)",
        correct: false,
        explanation: "FAIL: Converting a coroutine object to dict raises TypeError.",
      },
    ],
  },
  {
    id: "js-closure",
    lang: "JAVASCRIPT",
    title: "02 // Closure Loop Trap",
    prompt: "All 3 delayed telemetry callbacks print '3' instead of 0, 1, 2.",
    code: [
      "function schedulePings() {",
      "  for (var i = 0; i < 3; i++) {",
      "    setTimeout(() => console.log(i), i * 100);",
      "  }",
      "}",
    ],
    bugLine: 1,
    options: [
      {
        label: "Replace `var i = 0` with `let i = 0`",
        correct: true,
        explanation: "PASS: Block-scoped `let` creates a fresh binding per loop iteration.",
      },
      {
        label: "Change `i < 3` to `i <= 3`",
        correct: false,
        explanation: "FAIL: That just logs '4' four times because `var` is function-scoped.",
      },
      {
        label: "Change `i * 100` to `100`",
        correct: false,
        explanation: "FAIL: The loop finishes before any timeout fires regardless of delay.",
      },
    ],
  },
  {
    id: "sql-null",
    lang: "SQL",
    title: "03 // Silent NULL Filter",
    prompt: "Ledger query misses every transaction where `category` has not been assigned yet.",
    code: [
      "SELECT id, amount, created_at",
      "FROM transactions",
      "WHERE category = NULL",
      "ORDER BY created_at DESC;",
    ],
    bugLine: 2,
    options: [
      {
        label: "WHERE category IS NULL",
        correct: true,
        explanation: "PASS: In SQL three-valued logic, `= NULL` always evaluates to UNKNOWN. Use `IS NULL`.",
      },
      {
        label: "WHERE category == NULL",
        correct: false,
        explanation: "FAIL: Standard SQL does not use `==`, and NULL cannot be compared with equality.",
      },
      {
        label: "WHERE category = 'NULL'",
        correct: false,
        explanation: "FAIL: That only matches the literal 4-character string 'NULL', not missing values.",
      },
    ],
  },
];

export function CodeBreach() {
  const { unlockAchievement, unlockTheme } = useUniverse();
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState<string[]>([]);
  const [feedback, setFeedback] = useState<{ ok: boolean; text: string } | null>(null);

  const challenge = CHALLENGES[step];
  const allDone = solved.length === CHALLENGES.length;

  const pickOption = (opt: { label: string; correct: boolean; explanation: string }) => {
    if (opt.correct) {
      soundEngine.success();
      setFeedback({ ok: true, text: opt.explanation });
      setSolved((prev) => {
        if (prev.includes(challenge.id)) return prev;
        const next = [...prev, challenge.id];
        if (next.length === CHALLENGES.length) {
          unlockAchievement("debugger-prime");
          unlockTheme("cyber");
        }
        return next;
      });
    } else {
      soundEngine.error();
      setFeedback({ ok: false, text: opt.explanation });
    }
  };

  return (
    <div className="space-y-5">
      {/* Challenge Stepper */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          {CHALLENGES.map((c, idx) => {
            const isSolved = solved.includes(c.id);
            const isActive = step === idx;
            return (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setStep(idx);
                  setFeedback(null);
                  soundEngine.tick();
                }}
                className={`px-3 py-1.5 rounded border font-mojangles text-[11px] transition-colors ${
                  isActive
                    ? "bg-ember text-eclipse-black border-ember"
                    : isSolved
                      ? "bg-burgundy/60 text-relic-optic border-relic-optic/50"
                      : "bg-eclipse-black text-steel border-gunmetal hover:border-steel"
                }`}
              >
                {isSolved ? `[OK] 0${idx + 1}` : `0${idx + 1} ${c.lang}`}
              </button>
            );
          })}
        </div>
        <span className="font-mojangles text-[11px] text-steel-light">
          PATCHED: <strong className="text-relic-optic">{solved.length}/{CHALLENGES.length}</strong>
        </span>
      </div>

      {/* Challenge Body */}
      <div className="rounded-lg border border-gunmetal-border bg-eclipse-black p-4 sm:p-5 space-y-4">
        <div>
          <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-relic-optic block mb-1">
            {challenge.lang}
          </span>
          <h4 className="font-hywenhei text-sm sm:text-base text-porcelain">
            {challenge.title}
          </h4>
          <p className="font-hywenhei text-xs text-steel mt-1">{challenge.prompt}</p>
        </div>

        {/* Code Block */}
        <div className="rounded border border-gunmetal bg-eclipse-surface p-3.5 overflow-x-auto font-mojangles text-xs leading-relaxed">
          {challenge.code.map((line, idx) => {
            const isBug = idx === challenge.bugLine;
            return (
              <div
                key={idx}
                className={`flex gap-3 px-2 py-0.5 rounded-sm ${
                  isBug ? "bg-crimson/20 text-porcelain" : "text-steel-light"
                }`}
              >
                <span className="text-steel/50 select-none w-4 shrink-0">{idx + 1}</span>
                <pre className="whitespace-pre">{line}</pre>
                {isBug && (
                  <span className="ml-auto text-ember text-[10px] shrink-0">
                    &lt;- CHECK
                  </span>
                )}
              </div>
            );
          })}
        </div>

        {/* Surgical Patch Options */}
        <div className="space-y-2">
          <span className="font-mojangles text-[10px] text-steel uppercase tracking-wider block">
            SELECT PATCH TO RUN TESTS:
          </span>
          {challenge.options.map((opt, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => pickOption(opt)}
              className="w-full text-left px-3.5 py-2.5 rounded border border-gunmetal hover:border-ember bg-eclipse-elevated hover:bg-burgundy/30 font-mojangles text-xs text-porcelain transition-colors"
            >
              {opt.label}
            </button>
          ))}
        </div>

        {/* Test Output */}
        {feedback && (
          <div
            className={`p-3 rounded border font-mojangles text-xs flex items-center justify-between gap-3 ${
              feedback.ok
                ? "border-relic-optic/60 bg-relic-optic/10 text-relic-optic"
                : "border-ember/60 bg-crimson/20 text-porcelain"
            }`}
          >
            <span>{feedback.text}</span>
            {feedback.ok && step < CHALLENGES.length - 1 && (
              <button
                type="button"
                onClick={() => {
                  setStep((s) => s + 1);
                  setFeedback(null);
                }}
                className="shrink-0 px-3 py-1 rounded bg-ember text-eclipse-black text-[10px]"
              >
                NEXT -&gt;
              </button>
            )}
          </div>
        )}
      </div>

      {allDone && (
        <div className="p-3.5 rounded border border-relic-optic/60 bg-eclipse-elevated font-mojangles text-xs text-relic-optic flex flex-wrap items-center justify-between gap-2">
          <span>ALL 3 TESTS PASSED — NIGHT SIGNAL THEME UNLOCKED!</span>
          <button
            type="button"
            onClick={() => {
              setSolved([]);
              setStep(0);
              setFeedback(null);
            }}
            className="underline text-steel-light hover:text-porcelain"
          >
            REPLAY
          </button>
        </div>
      )}
    </div>
  );
}
