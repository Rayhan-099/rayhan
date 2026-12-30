export type ThemeId = "eclipse" | "nerv" | "silksong" | "cyber" | "overworld";

export interface ThemeMeta {
  id: ThemeId;
  name: string;
  subtitle: string;
  swatch: string;
  accent: string;
  bg: string;
  unlockHint: string;
  unlockedByDefault: boolean;
}

export const THEMES: ThemeMeta[] = [
  {
    id: "eclipse",
    name: "ECLIPSE",
    subtitle: "Signature obsidian & ember",
    swatch: "#110D13",
    accent: "#FF493D",
    bg: "#17121A",
    unlockHint: "Default visual identity",
    unlockedByDefault: true,
  },
  {
    id: "silksong",
    name: "PHARLOOM",
    subtitle: "Aged ivory & crimson silk",
    swatch: "#140F16",
    accent: "#DA5262",
    bg: "#1C141E",
    unlockHint: "Always unlocked — switch via Drawer or Terminal",
    unlockedByDefault: true,
  },
  {
    id: "cyber",
    name: "NIGHT SIGNAL",
    subtitle: "Gunmetal & optic cyan HUD",
    swatch: "#0A0D12",
    accent: "#5CE1E6",
    bg: "#10151D",
    unlockHint: "Solve Code Breach or run `theme cyber`",
    unlockedByDefault: false,
  },
  {
    id: "nerv",
    name: "MAGI ALERT",
    subtitle: "Evangelion stark crimson editorial",
    swatch: "#0B0809",
    accent: "#FF4500",
    bg: "#140C0E",
    unlockHint: "Clear Synaptic Calibration or enter Konami code",
    unlockedByDefault: false,
  },
  {
    id: "overworld",
    name: "VOXEL NIGHT",
    subtitle: "Deep slate & emerald ore",
    swatch: "#101213",
    accent: "#7ECC5E",
    bg: "#181C1A",
    unlockHint: "Mine 5 blocks in Voxel Lab or enter Konami code",
    unlockedByDefault: false,
  },
];

export type RelicId = "primogem" | "needle" | "orbital-key" | "redstone" | "grimoire-seal";

export interface RelicMeta {
  id: RelicId;
  name: string;
  location: string;
  whisper: string;
  fontClass: string;
}

export const RELICS: RelicMeta[] = [
  {
    id: "primogem",
    name: "Astral Shard",
    location: "Hero Stage",
    whisper: "A crystalline fragment drifting above the title plate.",
    fontClass: "font-hywenhei",
  },
  {
    id: "needle",
    name: "Silk Needle",
    location: "About Dossier",
    whisper: "Forged needle tucked beside the architectural portrait.",
    fontClass: "font-silksong",
  },
  {
    id: "orbital-key",
    name: "SAR Orbital Key",
    location: "Projects Archive",
    whisper: "Synthetic aperture transponder synced to SatQuery AI.",
    fontClass: "font-cyberpunk",
  },
  {
    id: "redstone",
    name: "Redstone Core",
    location: "Skills Constellation",
    whisper: "Energized voxel dust humming inside the tech star map.",
    fontClass: "font-mojangles",
  },
  {
    id: "grimoire-seal",
    name: "Obsidian Seal",
    location: "Footer Colophon",
    whisper: "Wax seal binding the secret Cloister Black Codex.",
    fontClass: "font-cloister",
  },
];

export type AchievementId =
  | "first-contact"
  | "block-breaker"
  | "debugger-prime"
  | "neural-reflex"
  | "relic-hunter"
  | "konami"
  | "codex-reader"
  | "theme-architect";

export interface AchievementMeta {
  id: AchievementId;
  title: string;
  description: string;
  xp: number;
}

export const ACHIEVEMENTS: AchievementMeta[] = [
  {
    id: "first-contact",
    title: "FIRST CONTACT",
    description: "Opened the hidden Archive Terminal.",
    xp: 100,
  },
  {
    id: "block-breaker",
    title: "BLOCK BREAKER",
    description: "Mined 5 blocks in the Voxel Lab sandbox.",
    xp: 150,
  },
  {
    id: "debugger-prime",
    title: "DEBUGGER PRIME",
    description: "Patched all 3 defects in Code Breach.",
    xp: 250,
  },
  {
    id: "neural-reflex",
    title: "NEURAL REFLEX",
    description: "Registered a sub-260ms hit in Synaptic Calibration.",
    xp: 200,
  },
  {
    id: "relic-hunter",
    title: "RELIC HUNTER",
    description: "Discovered all 5 hidden relics across the archive.",
    xp: 400,
  },
  {
    id: "konami",
    title: "KONAMI PROTOCOL",
    description: "Entered the legendary sequence and breached the archive.",
    xp: 300,
  },
  {
    id: "codex-reader",
    title: "CODEX INITIATE",
    description: "Unsealed the Cloister Black Grimoire.",
    xp: 150,
  },
  {
    id: "theme-architect",
    title: "AESTHETIC SHIFTER",
    description: "Shifted the archive into an alternate visual protocol.",
    xp: 100,
  },
];

export const TOTAL_XP = ACHIEVEMENTS.reduce((sum, a) => sum + a.xp, 0);
