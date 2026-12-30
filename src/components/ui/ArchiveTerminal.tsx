"use client";

import React, { useEffect, useRef, useState } from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { projects } from "@/content/projects";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { ACHIEVEMENTS, RELICS, THEMES, ThemeId } from "@/lib/universe";
import { soundEngine } from "@/lib/sound";
import { IconClose } from "./CustomIcons";

interface TermLine {
  id: number;
  kind: "cmd" | "out" | "accent" | "error";
  text: string;
}

const INITIAL_LINES: TermLine[] = [
  { id: 1, kind: "accent", text: "RAYHAN.OS // ARCHIVE SHELL v2.0" },
  { id: 2, kind: "out", text: "Type 'help' for commands, 'neofetch' for dossier, or 'play voxel'." },
];

const COMMAND_LIST = [
  "help",
  "whoami",
  "neofetch",
  "ls",
  "ls projects",
  "ls skills",
  "ls relics",
  "cat about",
  "cat contact",
  "cat lumine",
  "cat satquery",
  "cat current-capital",
  "cat hand-tracking",
  "cat health-assistant",
  "open hero",
  "open about",
  "open projects",
  "open experience",
  "open skills",
  "open arcade",
  "open achievements",
  "open certifications",
  "open contact",
  "play voxel",
  "play breach",
  "play reflex",
  "theme eclipse",
  "theme silksong",
  "theme cyber",
  "theme nerv",
  "theme overworld",
  "sound on",
  "sound off",
  "achievements",
  "grimoire",
  "matrix",
  "clear",
  "exit",
];

export function ArchiveTerminal() {
  const {
    terminalOpen,
    setTerminalOpen,
    theme,
    setTheme,
    toggleSound,
    setSoundEnabled,
    collectedRelics,
    unlockedAchievements,
    openCodex,
    triggerSyncFlash,
    totalXP,
  } = useUniverse();

  const [lines, setLines] = useState<TermLine[]>(INITIAL_LINES);
  const [input, setInput] = useState("");
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState<number>(-1);
  const endRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const nextIdRef = useRef(10);

  useEffect(() => {
    if (terminalOpen) {
      setTimeout(() => inputRef.current?.focus(), 60);
    }
  }, [terminalOpen]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [lines]);

  const append = (newLines: Omit<TermLine, "id">[]) => {
    setLines((prev) => [
      ...prev.slice(-80),
      ...newLines.map((l) => ({ ...l, id: nextIdRef.current++ })),
    ]);
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      setTerminalOpen(false);
      setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 120);
      return true;
    }
    return false;
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim();
    if (!cmd) return;
    soundEngine.key();
    setHistory((h) => [cmd, ...h.slice(0, 30)]);
    setHistIdx(-1);
    append([{ kind: "cmd", text: `rayhan@archive:~$ ${cmd}` }]);

    const lower = cmd.toLowerCase();
    const parts = lower.split(/\s+/);
    const base = parts[0];
    const arg = parts.slice(1).join(" ");

    if (lower === "help") {
      append([
        { kind: "accent", text: "AVAILABLE COMMANDS:" },
        { kind: "out", text: "  whoami                Developer identity card" },
        { kind: "out", text: "  neofetch              System spec readout" },
        { kind: "out", text: "  ls [projects|skills|relics]" },
        { kind: "out", text: "  cat [about|contact|lumine|satquery|...]" },
        { kind: "out", text: "  open <section>        Jump to portfolio section" },
        { kind: "out", text: "  play <voxel|breach|reflex>" },
        { kind: "out", text: "  theme <eclipse|silksong|cyber|nerv|overworld>" },
        { kind: "out", text: "  sound <on|off>        Toggle procedural SFX" },
        { kind: "out", text: "  achievements          Show discovery progress" },
        { kind: "out", text: "  grimoire              Unseal secret Cloister Codex" },
        { kind: "out", text: "  matrix                Trigger sync pulse" },
        { kind: "out", text: "  clear | exit" },
      ]);
      return;
    }

    if (lower === "whoami") {
      append([
        { kind: "accent", text: `${profile.name} — ${profile.role}` },
        { kind: "out", text: `Location: ${profile.location}` },
        { kind: "out", text: `Education: B.Tech CSE, AKTU` },
        { kind: "out", text: `Focus: Full-Stack Systems · Computer Vision · Agentic AI` },
      ]);
      return;
    }

    if (lower === "neofetch") {
      append([
        { kind: "accent", text: "  ┌── RAYHAN.OS ──────────────────┐" },
        { kind: "out", text: `  │ OS:      Archive v2.0 (Next14)│` },
        { kind: "out", text: `  │ Theme:   ${theme.toUpperCase().padEnd(21)}│` },
        { kind: "out", text: `  │ Relics:  ${`${collectedRelics.length}/${RELICS.length}`.padEnd(21)}│` },
        { kind: "out", text: `  │ XP:      ${`${totalXP}`.padEnd(21)}│` },
        { kind: "out", text: `  │ Stack:   PyTorch · FastAPI    │` },
        { kind: "out", text: `  │ Fonts:   6/6 Custom WOFF2     │` },
        { kind: "accent", text: "  └───────────────────────────────┘" },
      ]);
      return;
    }

    if (lower === "ls" || lower === "ls projects") {
      append([
        { kind: "accent", text: "SYSTEMS ARCHIVE:" },
        ...projects.map((p) => ({
          kind: "out" as const,
          text: `  /${p.id.padEnd(26)} ${p.date}  (${p.subtitle})`,
        })),
      ]);
      return;
    }

    if (lower === "ls skills") {
      append([
        { kind: "accent", text: "ENGINEERING DOMAINS:" },
        ...skills.map((s) => ({
          kind: "out" as const,
          text: `  [${s.category}] ${s.items.map((i) => i.name).join(", ")}`,
        })),
      ]);
      return;
    }

    if (lower === "ls relics") {
      append([
        { kind: "accent", text: `RELIC LEDGER (${collectedRelics.length}/${RELICS.length}):` },
        ...RELICS.map((r) => {
          const found = collectedRelics.includes(r.id);
          return {
            kind: (found ? "accent" : "out") as "accent" | "out",
            text: `  [${found ? "X" : " "}] ${found ? r.name : "???"} — ${r.location}`,
          };
        }),
      ]);
      return;
    }

    if (base === "cat") {
      if (arg === "about") {
        append(profile.aboutDetails.map((d) => ({ kind: "out" as const, text: `  ${d}` })));
        return;
      }
      if (arg === "contact") {
        append([
          { kind: "accent", text: `EMAIL:    ${profile.email}` },
          { kind: "out", text: `GITHUB:   ${profile.social.github}` },
          { kind: "out", text: `LINKEDIN: ${profile.social.linkedin}` },
          { kind: "out", text: `LEETCODE: ${profile.social.leetcode}` },
        ]);
        return;
      }
      const proj = projects.find(
        (p) => p.id.toLowerCase().includes(arg) || p.title.toLowerCase().includes(arg)
      );
      if (proj) {
        append([
          { kind: "accent", text: `${proj.title} (${proj.date})` },
          { kind: "out", text: proj.description },
          { kind: "out", text: `STACK: ${proj.technologies.join(" · ")}` },
          { kind: "out", text: `STATS: ${proj.stats}` },
          { kind: "out", text: `LIVE:  ${proj.links.live || "N/A"}` },
        ]);
        return;
      }
      append([{ kind: "error", text: `cat: '${arg}' not found.` }]);
      return;
    }

    if (base === "open") {
      if (scrollToSection(arg)) {
        append([{ kind: "accent", text: `Navigating to #${arg}...` }]);
      } else {
        append([{ kind: "error", text: `Section '${arg}' not found.` }]);
      }
      return;
    }

    if (base === "play") {
      const valid = ["voxel", "breach", "reflex"];
      if (valid.includes(arg)) {
        window.dispatchEvent(new CustomEvent("rayhan-arcade-tab", { detail: arg }));
        scrollToSection("arcade");
        append([{ kind: "accent", text: `Launching ${arg.toUpperCase()} module...` }]);
      } else {
        append([{ kind: "error", text: `Unknown game. Try: voxel, breach, reflex` }]);
      }
      return;
    }

    if (base === "theme") {
      const found = THEMES.find((t) => t.id === (arg as ThemeId));
      if (found) {
        setTheme(found.id, true);
        append([{ kind: "accent", text: `Visual protocol shifted -> ${found.name}` }]);
      } else {
        append([{ kind: "error", text: `Valid themes: ${THEMES.map((t) => t.id).join(", ")}` }]);
      }
      return;
    }

    if (base === "sound") {
      if (arg === "on") {
        setSoundEnabled(true);
        append([{ kind: "accent", text: "Audio synthesizer: ENABLED" }]);
      } else if (arg === "off") {
        setSoundEnabled(false);
        append([{ kind: "out", text: "Audio synthesizer: MUTED" }]);
      } else {
        toggleSound();
        append([{ kind: "accent", text: "Toggled audio synthesizer." }]);
      }
      return;
    }

    if (lower === "achievements") {
      append([
        { kind: "accent", text: `TROPHIES ${unlockedAchievements.length}/${ACHIEVEMENTS.length} · ${totalXP} XP` },
        ...ACHIEVEMENTS.map((a) => ({
          kind: (unlockedAchievements.includes(a.id) ? "accent" : "out") as "accent" | "out",
          text: `  [${unlockedAchievements.includes(a.id) ? "*" : " "}] ${a.title} (+${a.xp} XP)`,
        })),
      ]);
      return;
    }

    if (lower === "grimoire" || lower === "sudo unlock-grimoire" || lower === "codex") {
      setTerminalOpen(false);
      openCodex();
      return;
    }

    if (lower === "matrix") {
      triggerSyncFlash();
      soundEngine.alert();
      append([{ kind: "accent", text: "PATTERN BLUE — SYNC PULSE EMITTED." }]);
      return;
    }

    if (lower === "clear") {
      setLines([]);
      return;
    }

    if (lower === "exit" || lower === "quit") {
      setTerminalOpen(false);
      return;
    }

    append([{ kind: "error", text: `Command not found: '${cmd}'. Type 'help'.` }]);
  };

  if (!terminalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[85] flex items-center justify-center p-4 bg-eclipse-black/82"
      role="dialog"
      aria-modal="true"
      aria-label="Archive Command Terminal"
    >
      <div
        className="fixed inset-0"
        onClick={() => setTerminalOpen(false)}
        aria-hidden="true"
      />
      <div className="relative z-10 w-full max-w-2xl h-[min(520px,82vh)] flex flex-col rounded-lg overflow-hidden bg-eclipse-black border border-ember/50 shadow-2xl">
        {/* Titlebar */}
        <div className="flex items-center justify-between px-4 py-2.5 bg-eclipse-surface border-b border-gunmetal">
          <div className="flex items-center gap-2.5">
            <span className="w-2.5 h-2.5 rounded-full bg-ember" />
            <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-porcelain">
              TERMINAL
            </span>
            <span className="font-mojangles text-[11px] text-steel hidden sm:inline">
              rayhan@archive:~$
            </span>
          </div>
          <button
            type="button"
            onClick={() => setTerminalOpen(false)}
            aria-label="Close terminal"
            className="text-steel hover:text-porcelain p-1 transition-colors"
          >
            <IconClose className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Command Pills */}
        <div className="flex items-center gap-1.5 px-3 py-2 bg-eclipse-surface/60 border-b border-gunmetal/60 overflow-x-auto">
          {["help", "neofetch", "ls projects", "play voxel", "theme cyber", "grimoire"].map(
            (q) => (
              <button
                key={q}
                type="button"
                onClick={() => runCommand(q)}
                className="shrink-0 px-2 py-0.5 rounded text-[10px] font-mojangles bg-eclipse-elevated border border-gunmetal text-steel-light hover:text-ember hover:border-ember/50 transition-colors"
              >
                {q}
              </button>
            )
          )}
        </div>

        {/* Output Log */}
        <div
          className="flex-1 overflow-y-auto p-4 font-mojangles text-xs leading-relaxed space-y-1.5 cursor-text"
          onClick={() => inputRef.current?.focus()}
        >
          {lines.map((l) => (
            <pre
              key={l.id}
              className={`whitespace-pre-wrap break-words ${
                l.kind === "cmd"
                  ? "text-porcelain"
                  : l.kind === "accent"
                    ? "text-ember"
                    : l.kind === "error"
                      ? "text-crimson-hover"
                      : "text-steel-light"
              }`}
            >
              {l.text}
            </pre>
          ))}
          <div ref={endRef} />
        </div>

        {/* Prompt Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            runCommand(input);
            setInput("");
          }}
          className="flex items-center gap-2 px-4 py-3 bg-eclipse-surface border-t border-gunmetal"
        >
          <span className="font-mojangles text-xs text-ember shrink-0">&gt;</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "ArrowUp") {
                e.preventDefault();
                const next = Math.min(history.length - 1, histIdx + 1);
                if (next >= 0 && history[next]) {
                  setHistIdx(next);
                  setInput(history[next]);
                }
              } else if (e.key === "ArrowDown") {
                e.preventDefault();
                const next = histIdx - 1;
                if (next < 0) {
                  setHistIdx(-1);
                  setInput("");
                } else {
                  setHistIdx(next);
                  setInput(history[next]);
                }
              } else if (e.key === "Tab") {
                e.preventDefault();
                const match = COMMAND_LIST.find((c) =>
                  c.startsWith(input.toLowerCase())
                );
                if (match) setInput(match);
              }
            }}
            placeholder="Type a command (try 'help' or 'theme nerv')..."
            autoComplete="off"
            spellCheck={false}
            className="flex-1 bg-transparent text-porcelain placeholder:text-steel/50 font-mojangles text-xs focus:outline-none"
          />
          <button
            type="submit"
            className="px-3 py-1 rounded bg-crimson hover:bg-crimson-hover text-porcelain font-mojangles text-[10px] transition-colors"
          >
            RUN
          </button>
        </form>
      </div>
    </div>
  );
}
