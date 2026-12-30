"use client";

import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { soundEngine } from "@/lib/sound";
import {
  ACHIEVEMENTS,
  AchievementId,
  RELICS,
  RelicId,
  THEMES,
  ThemeId,
} from "@/lib/universe";

export interface ToastItem {
  id: string;
  title: string;
  subtitle: string;
  xp?: number;
  kind: "achievement" | "relic" | "theme" | "info";
}

interface UniverseContextValue {
  theme: ThemeId;
  setTheme: (theme: ThemeId, unlock?: boolean) => void;
  unlockedThemes: ThemeId[];
  unlockTheme: (theme: ThemeId) => void;
  soundEnabled: boolean;
  toggleSound: () => void;
  setSoundEnabled: (value: boolean) => void;
  collectedRelics: RelicId[];
  collectRelic: (id: RelicId) => void;
  unlockedAchievements: AchievementId[];
  unlockAchievement: (id: AchievementId) => void;
  terminalOpen: boolean;
  setTerminalOpen: (open: boolean) => void;
  drawerOpen: boolean;
  setDrawerOpen: (open: boolean) => void;
  codexOpen: boolean;
  setCodexOpen: (open: boolean) => void;
  openCodex: () => void;
  pushToast: (toast: Omit<ToastItem, "id">) => void;
  toasts: ToastItem[];
  dismissToast: (id: string) => void;
  syncFlashActive: boolean;
  triggerSyncFlash: () => void;
  totalXP: number;
}

const STORAGE_KEY = "rayhan_archive_state_v1";

const DEFAULT_UNLOCKED_THEMES: ThemeId[] = THEMES.filter((t) => t.unlockedByDefault).map(
  (t) => t.id
);

const KONAMI_SEQUENCE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

const UniverseContext = createContext<UniverseContextValue | null>(null);

export function UniverseProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeId>("eclipse");
  const [unlockedThemes, setUnlockedThemes] = useState<ThemeId[]>(DEFAULT_UNLOCKED_THEMES);
  const [soundEnabled, setSoundEnabledState] = useState(false); // OFF by default
  const [collectedRelics, setCollectedRelics] = useState<RelicId[]>([]);
  const [unlockedAchievements, setUnlockedAchievements] = useState<AchievementId[]>([]);
  const [terminalOpen, setTerminalOpenState] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [codexOpen, setCodexOpen] = useState(false);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [syncFlashActive, setSyncFlashActive] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Hydrate persisted state from localStorage
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.theme && THEMES.some((t) => t.id === parsed.theme)) {
          setThemeState(parsed.theme);
          document.documentElement.setAttribute("data-theme", parsed.theme);
        }
        if (Array.isArray(parsed.unlockedThemes)) {
          const merged = Array.from(new Set([...DEFAULT_UNLOCKED_THEMES, ...parsed.unlockedThemes]));
          setUnlockedThemes(merged as ThemeId[]);
        }
        if (Array.isArray(parsed.collectedRelics)) {
          setCollectedRelics(parsed.collectedRelics as RelicId[]);
        }
        if (Array.isArray(parsed.unlockedAchievements)) {
          setUnlockedAchievements(parsed.unlockedAchievements as AchievementId[]);
        }
      } else {
        document.documentElement.setAttribute("data-theme", "eclipse");
      }
    } catch {
      document.documentElement.setAttribute("data-theme", "eclipse");
    }
    setHydrated(true);
  }, []);

  // Persist changes (sound stays OFF by default across sessions for safety)
  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          theme,
          unlockedThemes,
          collectedRelics,
          unlockedAchievements,
        })
      );
    } catch {
      // Ignore storage quota issues
    }
  }, [hydrated, theme, unlockedThemes, collectedRelics, unlockedAchievements]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    setToasts((prev) => [...prev.slice(-2), { ...toast, id }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id));
    }, 4400);
  }, []);

  const triggerSyncFlash = useCallback(() => {
    setSyncFlashActive(true);
    setTimeout(() => setSyncFlashActive(false), 950);
  }, []);

  const unlockAchievement = useCallback(
    (id: AchievementId) => {
      setUnlockedAchievements((prev) => {
        if (prev.includes(id)) return prev;
        const meta = ACHIEVEMENTS.find((a) => a.id === id);
        if (meta) {
          soundEngine.achievement();
          pushToast({
            kind: "achievement",
            title: meta.title,
            subtitle: meta.description,
            xp: meta.xp,
          });
        }
        return [...prev, id];
      });
    },
    [pushToast]
  );

  const unlockTheme = useCallback(
    (next: ThemeId) => {
      setUnlockedThemes((prev) => {
        if (prev.includes(next)) return prev;
        const meta = THEMES.find((t) => t.id === next);
        if (meta) {
          pushToast({
            kind: "theme",
            title: `THEME UNLOCKED: ${meta.name}`,
            subtitle: meta.subtitle,
          });
        }
        return [...prev, next];
      });
    },
    [pushToast]
  );

  const setTheme = useCallback(
    (next: ThemeId, unlock = false) => {
      if (unlock) {
        unlockTheme(next);
      }
      setThemeState(next);
      if (typeof document !== "undefined") {
        document.documentElement.setAttribute("data-theme", next);
      }
      soundEngine.chime();
      if (next !== "eclipse") {
        unlockAchievement("theme-architect");
      }
    },
    [unlockAchievement, unlockTheme]
  );

  const setSoundEnabled = useCallback(
    (value: boolean) => {
      setSoundEnabledState(value);
      soundEngine.setEnabled(value);
      if (value) {
        soundEngine.chime();
        pushToast({
          kind: "info",
          title: "AUDIO SYNTH ONLINE",
          subtitle: "Procedural Web Audio SFX enabled.",
        });
      }
    },
    [pushToast]
  );

  const toggleSound = useCallback(() => {
    setSoundEnabled(!soundEnabled);
  }, [setSoundEnabled, soundEnabled]);

  const collectRelic = useCallback(
    (id: RelicId) => {
      setCollectedRelics((prev) => {
        if (prev.includes(id)) return prev;
        const next = [...prev, id];
        const meta = RELICS.find((r) => r.id === id);
        soundEngine.relic();
        pushToast({
          kind: "relic",
          title: `RELIC ${next.length}/${RELICS.length}: ${meta?.name ?? id}`,
          subtitle: meta?.whisper ?? "Hidden artifact recovered.",
        });
        if (next.length >= RELICS.length) {
          setTimeout(() => unlockAchievement("relic-hunter"), 450);
        }
        return next;
      });
    },
    [pushToast, unlockAchievement]
  );

  const setTerminalOpen = useCallback(
    (open: boolean) => {
      setTerminalOpenState(open);
      if (open) {
        soundEngine.tick();
        unlockAchievement("first-contact");
      }
    },
    [unlockAchievement]
  );

  const openCodex = useCallback(() => {
    setCodexOpen(true);
    soundEngine.chime();
    unlockAchievement("codex-reader");
  }, [unlockAchievement]);

  // Global keyboard shortcuts: Terminal (` or Ctrl/Cmd+K), Konami code, Escape
  useEffect(() => {
    let buffer: string[] = [];

    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable);

      // Ctrl/Cmd + K toggles terminal anywhere
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setTerminalOpen(!terminalOpen);
        return;
      }

      if (e.key === "Escape") {
        if (terminalOpen) setTerminalOpenState(false);
        else if (codexOpen) setCodexOpen(false);
        else if (drawerOpen) setDrawerOpen(false);
        return;
      }

      if (inInput) return;

      // Backtick / tilde toggles terminal
      if (e.key === "`" || e.key === "~") {
        e.preventDefault();
        setTerminalOpen(!terminalOpen);
        return;
      }

      // Konami sequence detection
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key;
      buffer = [...buffer, key].slice(-KONAMI_SEQUENCE.length);
      const matched = KONAMI_SEQUENCE.every((k, i) => buffer[i] === k);
      if (matched) {
        buffer = [];
        triggerSyncFlash();
        soundEngine.alert();
        unlockTheme("nerv");
        unlockTheme("overworld");
        unlockTheme("cyber");
        unlockAchievement("konami");
        setCodexOpen(true);
        unlockAchievement("codex-reader");
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [terminalOpen, codexOpen, drawerOpen, setTerminalOpen, triggerSyncFlash, unlockAchievement, unlockTheme]);

  const totalXP = unlockedAchievements.reduce((sum, id) => {
    const found = ACHIEVEMENTS.find((a) => a.id === id);
    return sum + (found ? found.xp : 0);
  }, 0);

  return (
    <UniverseContext.Provider
      value={{
        theme,
        setTheme,
        unlockedThemes,
        unlockTheme,
        soundEnabled,
        toggleSound,
        setSoundEnabled,
        collectedRelics,
        collectRelic,
        unlockedAchievements,
        unlockAchievement,
        terminalOpen,
        setTerminalOpen,
        drawerOpen,
        setDrawerOpen,
        codexOpen,
        setCodexOpen,
        openCodex,
        pushToast,
        toasts,
        dismissToast,
        syncFlashActive,
        triggerSyncFlash,
        totalXP,
      }}
    >
      {children}
      {/* Subtle Konami / Breach sync flash */}
      {syncFlashActive && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-[100] pointer-events-none bg-ember/30 sync-flash"
        />
      )}
    </UniverseContext.Provider>
  );
}

export function useUniverse() {
  const ctx = useContext(UniverseContext);
  if (!ctx) {
    throw new Error("useUniverse must be used inside UniverseProvider");
  }
  return ctx;
}
