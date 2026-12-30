"use client";

import React, { useState } from "react";
import Link from "next/link";
import { profile } from "@/content/profile";
import { IconGitHub, IconLinkedIn, IconLeetCode } from "./CustomIcons";
import { RelicGlyph } from "./RelicGlyph";
import { useUniverse } from "@/components/providers/UniverseProvider";

const TYPE_SPECIMENS = [
  { name: "HYWenHei-85W", role: "Primary UI", cls: "font-hywenhei" },
  { name: "Mojangles", role: "Sandbox & Shell", cls: "font-mojangles" },
  { name: "Silksong", role: "Atmosphere", cls: "font-silksong" },
  { name: "Cyberpunk", role: "HUD Signals", cls: "font-cyberpunk" },
  { name: "Matisse EB", role: "Editorial", cls: "font-matisse" },
  { name: "Cloister Black", role: "Secret Codex", cls: "font-cloister" },
];

export function Footer() {
  const { openCodex, setDrawerOpen, setTerminalOpen } = useUniverse();
  const [showSpecimens, setShowSpecimens] = useState(false);

  return (
    <footer className="w-full bg-eclipse-black border-t border-gunmetal py-16 text-steel">
      <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-gunmetal/60">
          {/* Brand Colophon */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-1.5 h-1.5 rounded-full bg-ember" />
              <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-porcelain">
                OPERATIONAL
              </span>
            </div>
            <h2 className="text-3xl font-matisse uppercase text-porcelain">
              Rayhan Khan
            </h2>
            <p className="font-hywenhei text-xs sm:text-sm text-steel-light max-w-sm leading-relaxed">
              Interactive engineering archive. Built with Next.js, TypeScript, GSAP, Three/OGL shaders, Web Audio synthesis, and six custom typefaces.
            </p>
            <div className="flex items-center gap-3 pt-1">
              <RelicGlyph id="grimoire-seal" />
              <button
                type="button"
                onClick={openCodex}
                className="font-cloister text-lg text-relic-gold hover:text-porcelain transition-colors"
              >
                Unseal the Codex
              </button>
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-porcelain">
              Directory
            </h3>
            <ul className="space-y-2 text-xs font-hywenhei text-steel-light">
              {[
                ["About", "#about"],
                ["Projects", "#projects"],
                ["Experience", "#experience"],
                ["Skills", "#skills"],
                ["Playable Lab", "#arcade"],
                ["Contact", "#contact"],
              ].map(([lbl, href]) => (
                <li key={href}>
                  <a href={href} className="hover:text-ember transition-colors">
                    {lbl}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Interactive Controls & Profiles */}
          <div className="md:col-span-4 space-y-4">
            <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-porcelain">
              Outlets &amp; Tools
            </h3>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="px-3 py-1.5 rounded border border-gunmetal hover:border-ember font-mojangles text-[10px] text-porcelain"
              >
                TERMINAL (~)
              </button>
              <button
                type="button"
                onClick={() => setDrawerOpen(true)}
                className="px-3 py-1.5 rounded border border-gunmetal hover:border-relic-gold font-mojangles text-[10px] text-relic-gold"
              >
                VAULT / THEMES
              </button>
              <button
                type="button"
                onClick={() => setShowSpecimens((s) => !s)}
                className="px-3 py-1.5 rounded border border-gunmetal hover:border-steel font-mojangles text-[10px] text-steel-light"
              >
                {showSpecimens ? "HIDE FONTS" : "6 FONTS"}
              </button>
            </div>
            <div className="flex items-center gap-4 pt-2 text-xs font-hywenhei">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-steel-light hover:text-porcelain"
              >
                <IconGitHub className="w-4 h-4 text-ember" />
                <span>GitHub</span>
              </a>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-steel-light hover:text-porcelain"
              >
                <IconLinkedIn className="w-4 h-4 text-ember" />
                <span>LinkedIn</span>
              </a>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-steel-light hover:text-porcelain"
              >
                <IconLeetCode className="w-4 h-4 text-ember" />
                <span>LeetCode</span>
              </a>
            </div>
          </div>
        </div>

        {/* Collapsible 6-Font Specimen Bar */}
        {showSpecimens && (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pb-8 border-b border-gunmetal/60">
            {TYPE_SPECIMENS.map((sp) => (
              <div
                key={sp.name}
                className="p-3 rounded-lg bg-eclipse-surface border border-gunmetal space-y-1"
              >
                <p className={`text-sm text-porcelain truncate ${sp.cls}`}>
                  {sp.name === "Cyberpunk" ? "CYBERPUNK" : sp.name}
                </p>
                <p className="font-mojangles text-[10px] text-steel">{sp.role}</p>
              </div>
            ))}
          </div>
        )}

        {/* Legal Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs font-hywenhei text-steel/80 gap-4">
          <p>© {new Date().getFullYear()} Rayhan Khan. All rights reserved.</p>
          <div className="flex items-center gap-5">
            <Link href="/terms" className="hover:text-porcelain transition-colors">
              Terms
            </Link>
            <Link href="/privacy" className="hover:text-porcelain transition-colors">
              Privacy
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
