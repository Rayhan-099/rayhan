"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import {
  IconMenu,
  IconClose,
  IconExternalLink,
  IconTerminal,
} from "./CustomIcons";
import { profile } from "@/content/profile";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { RELICS } from "@/lib/universe";

const navItems = [
  { label: "About", href: "#about" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Arcade", href: "#arcade" },
  { label: "Contact", href: "#contact" },
];

export function Navigation() {
  const {
    soundEnabled,
    toggleSound,
    collectedRelics,
    setDrawerOpen,
    setTerminalOpen,
  } = useUniverse();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 36);
      const sections = ["hero", "about", "projects", "experience", "skills", "arcade", "contact"];
      const scrollPos = window.scrollY + 240;
      for (const s of sections) {
        const el = document.getElementById(s);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(s);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-300 px-3 sm:px-6 md:px-10 ${
        isScrolled ? "pt-3 pb-2" : "pt-5 pb-3"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Monolith Brand Mark */}
        <Link
          href="/"
          className="group flex items-center gap-2.5 px-3 py-1.5 rounded-full bg-eclipse-surface/95 border border-gunmetal text-porcelain hover:border-ember/60 transition-colors shrink-0"
        >
          <span className="font-cloister text-base leading-none text-ember">R</span>
          <span className="font-silksong tracking-[0.12em] text-xs uppercase group-hover:text-ember transition-colors hidden sm:inline">
            Rayhan Khan
          </span>
        </Link>

        {/* Center Navigation Pill */}
        <nav
          aria-label="Main navigation"
          className="hidden lg:flex items-center gap-0.5 p-1 bg-eclipse-surface/95 border border-gunmetal rounded-full shadow-xl font-hywenhei text-xs text-steel"
        >
          {navItems.map((item) => {
            const isActive = activeSection === item.href.replace("#", "");
            return (
              <a
                key={item.label}
                href={item.href}
                className={`px-3.5 py-1.5 rounded-full transition-all whitespace-nowrap ${
                  isActive
                    ? "bg-crimson text-porcelain"
                    : "hover:text-porcelain hover:bg-gunmetal/60"
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Right Interactive Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Sound Toggle (OFF by default) */}
          <button
            type="button"
            onClick={toggleSound}
            aria-label={soundEnabled ? "Mute sound effects" : "Enable sound effects"}
            aria-pressed={soundEnabled}
            title={soundEnabled ? "SFX ON" : "SFX OFF (click to enable)"}
            className={`px-2.5 py-1.5 rounded-full border text-[10px] font-mojangles transition-colors ${
              soundEnabled
                ? "bg-burgundy/60 border-ember/60 text-ember"
                : "bg-eclipse-surface/95 border-gunmetal text-steel hover:text-porcelain hover:border-steel"
            }`}
          >
            {soundEnabled ? "SFX ON" : "SFX"}
          </button>

          {/* Relics / Vault / Theme Drawer */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label="Open Discovery Vault and Themes"
            title="Discovery Vault — Relics, Trophies & Themes"
            className="px-2.5 py-1.5 rounded-full bg-eclipse-surface/95 border border-gunmetal hover:border-relic-gold/70 text-relic-gold font-mojangles text-[10px] transition-colors flex items-center gap-1.5"
          >
            <span aria-hidden="true" className="w-1.5 h-1.5 rotate-45 bg-relic-gold inline-block" />
            <span>
              {collectedRelics.length}/{RELICS.length}
            </span>
          </button>

          {/* Terminal Trigger */}
          <button
            type="button"
            onClick={() => setTerminalOpen(true)}
            aria-label="Open Archive Terminal (Shortcut: ~ or Ctrl+K)"
            title="Archive Terminal (` or Ctrl+K)"
            className="hidden sm:inline-flex items-center justify-center w-8 h-8 rounded-full bg-eclipse-surface/95 border border-gunmetal hover:border-ember/60 text-steel hover:text-ember transition-colors"
          >
            <IconTerminal className="w-3.5 h-3.5" />
          </button>

          {/* Resume CTA */}
          <a
            href="/resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 sm:px-3.5 py-1.5 rounded-full text-xs font-hywenhei text-porcelain bg-crimson hover:bg-crimson-hover transition-colors"
          >
            <span>Resume</span>
            <IconExternalLink className="w-3 h-3 text-porcelain/80" />
          </a>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-full bg-eclipse-surface/95 border border-gunmetal text-steel hover:text-porcelain focus:outline-none"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <IconClose className="w-4 h-4" /> : <IconMenu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-x-4 top-[68px] bg-eclipse-surface border border-gunmetal-border rounded-xl p-5 shadow-2xl z-50">
          <nav className="flex flex-col space-y-2" aria-label="Mobile navigation">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-silksong text-sm uppercase tracking-wider text-steel hover:text-porcelain py-2 border-b border-gunmetal/40"
              >
                {item.label}
              </a>
            ))}
            <div className="pt-3 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTerminalOpen(true);
                }}
                className="px-3 py-2 rounded-lg bg-eclipse-black border border-gunmetal text-ember font-mojangles text-[11px]"
              >
                &gt;_ TERMINAL
              </button>
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="font-hywenhei text-xs text-steel-light hover:text-ember"
              >
                GitHub
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
