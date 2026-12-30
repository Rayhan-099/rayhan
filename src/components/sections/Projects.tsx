"use client";

import React, { useState, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { projects } from "@/content/projects";
import { Project } from "@/types";
import { ProjectModal } from "../ui/ProjectModal";
import { WorksWheel3D } from "../ui/WorksWheel3D";
import FlexCarousel, { FlexCarouselItem } from "../ui/FlexCarousel";
import { MagneticButton } from "../ui/MagneticButton";
import { Tilt3DCard } from "../ui/Tilt3DCard";
import { RelicGlyph } from "../ui/RelicGlyph";
import {
  IconExternalLink,
  IconArrowRight,
  IconCrosshair,
  IconGitHub,
} from "../ui/CustomIcons";
import { soundEngine } from "@/lib/sound";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const LUMINE_STORY = [
  {
    key: "problem",
    label: "Problem",
    text: "Dermatological screening often lacks fast, structured triage tools that preserve patient longitudinal history without sacrificing privacy.",
  },
  {
    key: "solution",
    label: "Solution",
    text: "Paired Meta's DINOv2 self-supervised vision transformer (31 classes) with Google Gemini for contextual clinical explanations and an encrypted scan vault.",
  },
  {
    key: "implementation",
    label: "Architecture",
    text: "Asynchronous FastAPI backend deployed across Vercel and Render with PostgreSQL ACID persistence, stateless JWT auth, token-bucket rate limiting, and 40+ Pytest suites.",
  },
  {
    key: "impact",
    label: "Outcome",
    text: "Sub-350ms model inference delivering Top-3 probability vectors, longitudinal risk trends, and zero-persistence privacy opt-in controls.",
  },
];

const FILTERS = [
  { id: "all", label: "All Systems" },
  { id: "ai", label: "AI / Vision" },
  { id: "fullstack", label: "Full-Stack" },
  { id: "edge", label: "Edge / 3D" },
];

export function Projects() {
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [activeLumineLayer, setActiveLumineLayer] = useState(0);
  const [lumineStoryIdx, setLumineStoryIdx] = useState(0);
  const [satView, setSatView] = useState(0);
  const [ccView, setCcView] = useState(0);
  const [filter, setFilter] = useState("all");
  const [showWheel, setShowWheel] = useState(false);
  const [handPos, setHandPos] = useState({ x: 0.5, y: 0.5 });

  const containerRef = useRef<HTMLElement>(null);

  const lumine = projects.find((p) => p.id === "lumine")!;
  const satquery = projects.find((p) => p.id === "satquery-ai")!;
  const currentCapital = projects.find((p) => p.id === "current-capital")!;
  const handTracking = projects.find((p) => p.id === "hand-tracking-visualizer")!;
  const healthAssistant = projects.find((p) => p.id === "health-assistant")!;
  const secondaryProjects = [satquery, currentCapital, handTracking, healthAssistant];

  const currentLumineView = lumine.gallery?.[activeLumineLayer] || {
    id: "overview",
    label: "01 Overview",
    image: lumine.image,
    caption: lumine.subtitle,
    telemetry: "MODEL: DINOv2 ViT",
  };

  const carouselItems: FlexCarouselItem[] = projects.map((p) => ({
    src: p.image,
    alt: p.title,
    title: p.title,
    subtitle: p.subtitle,
    description: p.description,
    link: p.links.live || p.links.github,
  }));

  const matchesFilter = (id: string) => {
    if (filter === "all") return true;
    if (filter === "ai") return id === "satquery-ai" || id === "lumine";
    if (filter === "fullstack") return id === "current-capital" || id === "health-assistant";
    if (filter === "edge") return id === "hand-tracking-visualizer";
    return true;
  };

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      const items = gsap.utils.toArray<HTMLElement>(".project-fade-in");
      items.forEach((item) => {
        gsap.from(item, {
          scrollTrigger: { trigger: item, start: "top 84%" },
          y: 28,
          opacity: 0,
          duration: 0.8,
          ease: "power2.out",
        });
      });

      const lumineFrame = containerRef.current?.querySelector<HTMLElement>(".lumine-clip-frame");
      const lumineInner = containerRef.current?.querySelector<HTMLElement>(".lumine-inner-image");
      if (lumineFrame && lumineInner) {
        gsap.fromTo(
          lumineFrame,
          { clipPath: "inset(6% 3% 6% 3% round 20px)", scale: 0.96 },
          {
            clipPath: "inset(0% 0% 0% 0% round 12px)",
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lumineFrame,
              start: "top 88%",
              end: "top 28%",
              scrub: 1.2,
            },
          }
        );
        gsap.fromTo(
          lumineInner,
          { scale: 1.12 },
          {
            scale: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: lumineFrame,
              start: "top 88%",
              end: "top 28%",
              scrub: 1.2,
            },
          }
        );
      }
    },
    { scope: containerRef }
  );

  return (
    <section
      id="projects"
      ref={containerRef}
      className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 pb-6 border-b border-gunmetal/80 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
              ARCHIVE
            </span>
            <span className="font-matisse text-xs text-steel/70">開発記録</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-silksong uppercase tracking-tight text-porcelain">
            Selected Systems
          </h2>
        </div>
        <p className="font-hywenhei text-sm md:text-base text-steel-light max-w-xl leading-relaxed">
          Each system wears its own interface identity — spanning clinical computer vision, SAR satellite orchestration, financial analytics, Edge AI graphics, and hackathon-winning healthcare tooling.
        </p>
      </div>

      <div className="space-y-20">
        {/* 1. WebGL Liquid Showcase */}
        <div className="project-fade-in space-y-3">
          <div className="flex items-center justify-between">
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
              GALLERY
            </span>
            <span className="font-mojangles text-[10px] text-steel">
              DRAG OR CLICK TO INSPECT
            </span>
          </div>
          <div className="rounded-xl border border-gunmetal bg-eclipse-surface overflow-hidden shadow-2xl relative w-full h-[460px] md:h-[560px]">
            <FlexCarousel
              items={carouselItems}
              preset="liquid"
              intro="rise"
              cardHeight={0.62}
              gap={16}
              squeeze={0.2}
              focusOnClick={true}
              captions={true}
              captureWheel={false}
              onSelect={(index) => {
                const selected = projects[index];
                if (selected) setActiveProject(selected);
              }}
            />
          </div>
        </div>

        {/* 2. Flagship Case Study: LUMINE AI */}
        {matchesFilter("lumine") && (
          <article className="project-fade-in space-y-7 pt-6 border-t border-gunmetal/80">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <div className="flex flex-wrap items-center gap-2.5 mb-2">
                  <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
                    FLAGSHIP
                  </span>
                  <span className="px-2.5 py-0.5 text-[10px] font-mojangles bg-burgundy/80 text-porcelain border border-crimson/40 rounded">
                    {lumine.date}
                  </span>
                </div>
                <h3 className="text-4xl sm:text-5xl md:text-6xl font-matisse uppercase tracking-tight text-porcelain">
                  {lumine.title}
                </h3>
                <p className="text-xs sm:text-sm font-silksong uppercase tracking-[0.14em] text-steel-light mt-1">
                  {lumine.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <MagneticButton strength={0.3} radius={80}>
                  <button
                    type="button"
                    data-cursor="project"
                    onClick={() => setActiveProject(lumine)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-porcelain font-hywenhei text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Inspect Dossier</span>
                    <IconArrowRight className="w-3.5 h-3.5" />
                  </button>
                </MagneticButton>
                {lumine.links.live && (
                  <a
                    href={lumine.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-gunmetal hover:bg-gunmetal-border text-porcelain font-hywenhei text-xs uppercase tracking-wider transition-colors"
                  >
                    <span>Live</span>
                    <IconExternalLink className="w-3.5 h-3.5 text-steel" />
                  </a>
                )}
                {lumine.links.github && (
                  <a
                    href={lumine.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Lumine AI GitHub Repository"
                    className="p-2.5 rounded-full bg-eclipse-surface border border-gunmetal hover:border-ember text-steel hover:text-porcelain transition-colors"
                  >
                    <IconGitHub className="w-4 h-4" />
                  </a>
                )}
              </div>
            </div>

            {/* Layer Switcher */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <IconCrosshair className="w-3.5 h-3.5 text-ember" />
                <span className="font-mojangles text-[11px] uppercase text-steel-light">
                  ARCHITECTURAL LAYER VIEW
                </span>
              </div>
              <div
                className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-eclipse-surface border border-gunmetal"
                role="tablist"
                aria-label="Lumine AI layers"
              >
                {lumine.gallery?.map((view, idx) => (
                  <button
                    key={view.id}
                    type="button"
                    role="tab"
                    aria-selected={activeLumineLayer === idx}
                    onClick={() => {
                      setActiveLumineLayer(idx);
                      soundEngine.tick();
                    }}
                    className={`px-3 py-1.5 rounded-lg text-[11px] font-mojangles transition-all ${
                      activeLumineLayer === idx
                        ? "bg-crimson text-porcelain border border-ember/40"
                        : "text-steel-light hover:text-porcelain hover:bg-gunmetal/60"
                    }`}
                  >
                    {view.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Clip-Masked Interactive Canvas */}
            <Tilt3DCard maxTilt={3.5} perspective={1200} glareOpacity={0.1} className="w-full">
              <div
                onClick={() => setActiveProject(lumine)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setActiveProject(lumine);
                  }
                }}
                role="button"
                tabIndex={0}
                data-cursor="project"
                aria-label="Open Lumine AI dossier"
                className="lumine-clip-frame group relative cursor-pointer w-full aspect-[16/10] sm:aspect-[16/9] lg:aspect-[2/1] rounded-xl overflow-hidden border border-gunmetal hover:border-ember/60 bg-eclipse-surface shadow-2xl transition-colors"
              >
                <div className="lumine-inner-image absolute inset-0 w-full h-full">
                  {lumine.gallery?.map((view, idx) => (
                    <div
                      key={view.id}
                      className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                        activeLumineLayer === idx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                      }`}
                    >
                      <Image
                        src={view.image}
                        alt={view.caption || lumine.title}
                        fill
                        priority={idx === 0}
                        sizes="(max-width: 768px) 100vw, 1200px"
                        className="object-cover object-top grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-[1.02] transition-all duration-700"
                      />
                    </div>
                  ))}
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/95 via-eclipse-black/20 to-eclipse-black/55 pointer-events-none z-20" />
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between text-[11px] font-mojangles pointer-events-none z-30 gap-2">
                  <span className="bg-eclipse-black/90 px-3 py-1.5 rounded-lg border border-gunmetal text-porcelain truncate">
                    {currentLumineView.telemetry}
                  </span>
                  <span className="hidden sm:inline-block bg-eclipse-black/90 px-3 py-1.5 rounded-lg border border-gunmetal text-steel-light">
                    {currentLumineView.caption}
                  </span>
                </div>
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mojangles pointer-events-none z-30 gap-2">
                  <span className="bg-eclipse-black/90 px-3 py-1.5 rounded-lg border border-gunmetal text-steel-light truncate">
                    {lumine.stats}
                  </span>
                  <span className="hidden sm:inline-block bg-eclipse-black/90 px-3 py-1.5 rounded-lg border border-ember/50 text-ember">
                    OPEN DOSSIER -&gt;
                  </span>
                </div>
              </div>
            </Tilt3DCard>

            {/* Problem -> Solution -> Implementation -> Impact Storytelling */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 pt-2">
              <div className="lg:col-span-7 rounded-xl border border-gunmetal bg-eclipse-surface p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {LUMINE_STORY.map((s, idx) => (
                    <button
                      key={s.key}
                      type="button"
                      onClick={() => {
                        setLumineStoryIdx(idx);
                        soundEngine.tick();
                      }}
                      className={`px-3 py-1 rounded text-xs font-hywenhei transition-colors ${
                        lumineStoryIdx === idx
                          ? "bg-ember text-eclipse-black"
                          : "bg-eclipse-black border border-gunmetal text-steel hover:text-porcelain"
                      }`}
                    >
                      0{idx + 1} · {s.label}
                    </button>
                  ))}
                </div>
                <p className="font-hywenhei text-sm md:text-base text-porcelain/90 leading-relaxed min-h-[3.5em]">
                  {LUMINE_STORY[lumineStoryIdx].text}
                </p>
              </div>

              <div className="lg:col-span-5 rounded-xl border border-gunmetal bg-eclipse-surface p-5 sm:p-6 space-y-3">
                <span className="font-silksong text-[11px] uppercase tracking-[0.16em] text-ember block">
                  Stack &amp; Verified Deliverables
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {lumine.technologies.map((t) => (
                    <span
                      key={t}
                      className="px-2 py-0.5 text-[10px] font-mojangles bg-eclipse-black border border-gunmetal text-steel-light rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <ul className="space-y-1.5 pt-2 border-t border-gunmetal/60 text-xs font-hywenhei text-steel-light">
                  {lumine.deliverables.map((d, i) => (
                    <li key={i} className="flex gap-2">
                      <span className="text-ember font-mojangles">&gt;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </article>
        )}

        {/* Filter Bar + View Mode */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-8 border-t border-gunmetal/70">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => {
                  setFilter(f.id);
                  soundEngine.tick();
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-hywenhei border transition-colors ${
                  filter === f.id
                    ? "bg-crimson border-crimson text-porcelain"
                    : "bg-eclipse-surface border-gunmetal text-steel hover:text-porcelain"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              setShowWheel((w) => !w);
              soundEngine.tick();
            }}
            className="px-4 py-1.5 rounded-full border border-gunmetal-border bg-eclipse-surface hover:border-ember text-xs font-mojangles text-steel-light hover:text-ember transition-colors"
          >
            {showWheel ? "GRID VIEW" : "3D DRUM REEL"}
          </button>
        </div>

        {/* Distinct Project Identity Plates (Bespoke Card Designs) */}
        {!showWheel ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {/* SATQUERY AI — Orbital Radar HUD Plate */}
            {matchesFilter("satquery-ai") && (
              <article className="project-fade-in relative rounded-xl border border-relic-optic/35 bg-eclipse-surface overflow-hidden flex flex-col justify-between shadow-xl group">
                <div className="p-6 pb-4 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <div className="flex items-center gap-2 mb-1.5">
                        <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-relic-optic">
                          ORBITAL
                        </span>
                        <span className="font-mojangles text-[10px] px-2 py-0.5 rounded bg-eclipse-black border border-relic-optic/40 text-relic-optic">
                          {satquery.contextLabel}
                        </span>
                      </div>
                      <h3 className="font-matisse text-3xl text-porcelain uppercase">
                        {satquery.title}
                      </h3>
                      <p className="font-hywenhei text-xs text-steel-light mt-0.5">
                        {satquery.subtitle}
                      </p>
                    </div>
                    <RelicGlyph id="orbital-key" />
                  </div>

                  {/* Interactive Dual-View SAR Preview with subtle radar sweep */}
                  <div
                    onClick={() => setActiveProject(satquery)}
                    data-cursor="project"
                    className="relative aspect-[16/9] rounded-lg overflow-hidden border border-gunmetal cursor-pointer bg-eclipse-black"
                  >
                    <Image
                      src={satquery.gallery?.[satView]?.image || satquery.image}
                      alt={satquery.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/90 via-transparent to-eclipse-black/30" />
                    {/* Subtle rotating radar ring */}
                    <div
                      aria-hidden="true"
                      className="radar-sweep-beam absolute top-3 right-3 w-12 h-12 rounded-full border border-relic-optic/50 pointer-events-none flex items-center justify-center"
                    >
                      <span className="w-1/2 h-[1px] bg-relic-optic origin-left translate-x-1/2 block" />
                    </div>
                    <div className="absolute bottom-2.5 left-2.5 flex gap-1.5 z-10">
                      {["01 Mission", "02 Pipeline"].map((lbl, idx) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSatView(idx);
                            soundEngine.tick();
                          }}
                          className={`px-2 py-0.5 rounded font-mojangles text-[10px] border ${
                            satView === idx
                              ? "bg-relic-optic text-eclipse-black border-relic-optic"
                              : "bg-eclipse-black/85 text-steel-light border-gunmetal"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="font-hywenhei text-xs sm:text-sm text-steel-light leading-relaxed">
                    {satquery.description}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-gunmetal/70 bg-eclipse-black/40 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mojangles text-[10px] text-relic-optic">
                    10M SAR + OPTICAL
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(satquery)}
                      className="px-3.5 py-1.5 rounded-full bg-gunmetal hover:bg-crimson text-porcelain font-hywenhei text-xs transition-colors"
                    >
                      Dossier
                    </button>
                    {satquery.links.live && (
                      <a
                        href={satquery.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-optic text-steel hover:text-relic-optic"
                        aria-label="Open SatQuery AI live"
                      >
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {satquery.links.github && (
                      <a
                        href={satquery.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-optic text-steel hover:text-relic-optic"
                        aria-label="Open SatQuery AI GitHub"
                      >
                        <IconGitHub className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* CURRENT CAPITAL — Financial Ledger Terminal Plate */}
            {matchesFilter("current-capital") && (
              <article className="project-fade-in relative rounded-xl border border-gunmetal-border bg-eclipse-black overflow-hidden flex flex-col justify-between shadow-xl group">
                <div className="p-6 pb-4 space-y-4">
                  <div className="flex items-start justify-between gap-3 border-b border-gunmetal/70 pb-3">
                    <div>
                      <span className="font-mojangles text-[10px] text-relic-gold block mb-1">
                        LEDGER // {currentCapital.date.toUpperCase()}
                      </span>
                      <h3 className="font-silksong text-2xl sm:text-3xl text-porcelain uppercase">
                        {currentCapital.title}
                      </h3>
                      <p className="font-hywenhei text-xs text-steel mt-0.5">
                        {currentCapital.subtitle}
                      </p>
                    </div>
                    <span className="font-mojangles text-[10px] px-2 py-1 rounded border border-relic-gold/40 text-relic-gold shrink-0">
                      MERN
                    </span>
                  </div>

                  {/* Interactive 4-View Ledger Preview */}
                  <div
                    onClick={() => setActiveProject(currentCapital)}
                    data-cursor="project"
                    className="relative aspect-[16/9] rounded-lg overflow-hidden border border-gunmetal cursor-pointer bg-eclipse-surface"
                  >
                    <Image
                      src={currentCapital.gallery?.[ccView]?.image || currentCapital.image}
                      alt={currentCapital.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/92 via-transparent to-transparent" />
                    <div className="absolute bottom-2.5 left-2.5 right-2.5 flex flex-wrap gap-1 z-10">
                      {["Command", "Analytics", "Advisor", "Ledger"].map((lbl, idx) => (
                        <button
                          key={lbl}
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setCcView(idx);
                            soundEngine.tick();
                          }}
                          className={`px-2 py-0.5 rounded font-mojangles text-[10px] border ${
                            ccView === idx
                              ? "bg-relic-gold text-eclipse-black border-relic-gold"
                              : "bg-eclipse-black/85 text-steel border-gunmetal"
                          }`}
                        >
                          {lbl}
                        </button>
                      ))}
                    </div>
                  </div>

                  <p className="font-hywenhei text-xs sm:text-sm text-steel-light leading-relaxed">
                    {currentCapital.description}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-gunmetal bg-eclipse-surface flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mojangles text-[10px] text-steel-light">
                    SUB-100MS REST API
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(currentCapital)}
                      className="px-3.5 py-1.5 rounded-full bg-gunmetal hover:bg-crimson text-porcelain font-hywenhei text-xs transition-colors"
                    >
                      Dossier
                    </button>
                    {currentCapital.links.live && (
                      <a
                        href={currentCapital.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-gold text-steel hover:text-relic-gold"
                        aria-label="Open Current Capital live"
                      >
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {currentCapital.links.github && (
                      <a
                        href={currentCapital.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-gold text-steel hover:text-relic-gold"
                        aria-label="Open Current Capital GitHub"
                      >
                        <IconGitHub className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* HAND TRACKING VISUALIZER — Interactive Spatial Landmark Plate */}
            {matchesFilter("hand-tracking-visualizer") && (
              <article className="project-fade-in relative rounded-xl border border-ember/40 bg-eclipse-surface overflow-hidden flex flex-col justify-between shadow-xl group">
                <div className="p-6 pb-4 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-ember block mb-1">
                        SPATIAL
                      </span>
                      <h3 className="font-matisse text-3xl text-porcelain uppercase">
                        {handTracking.title}
                      </h3>
                      <p className="font-hywenhei text-xs text-steel-light mt-0.5">
                        {handTracking.subtitle}
                      </p>
                    </div>
                    <span className="font-mojangles text-[10px] px-2 py-1 rounded bg-burgundy/60 border border-ember/40 text-ember shrink-0">
                      60 FPS
                    </span>
                  </div>

                  {/* Interactive Pointer-Reactive Landmark Mesh */}
                  <div
                    onClick={() => setActiveProject(handTracking)}
                    onMouseMove={(e) => {
                      const r = e.currentTarget.getBoundingClientRect();
                      setHandPos({
                        x: (e.clientX - r.left) / r.width,
                        y: (e.clientY - r.top) / r.height,
                      });
                    }}
                    data-cursor="project"
                    className="relative aspect-[16/9] rounded-lg overflow-hidden border border-gunmetal cursor-pointer bg-eclipse-black"
                  >
                    <Image
                      src={handTracking.image}
                      alt={handTracking.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-center opacity-75 group-hover:opacity-95 transition-opacity"
                    />
                    <svg
                      viewBox="0 0 100 60"
                      className="absolute inset-0 w-full h-full pointer-events-none"
                      aria-hidden="true"
                    >
                      {[
                        [20, 44],
                        [34, 28],
                        [50, 20],
                        [66, 26],
                        [80, 40],
                      ].map(([bx, by], i) => {
                        const px = bx + (handPos.x - 0.5) * (10 + i * 2);
                        const py = by + (handPos.y - 0.5) * (8 + (4 - i) * 2);
                        return (
                          <g key={i}>
                            <line
                              x1={50 + (handPos.x - 0.5) * 6}
                              y1={52}
                              x2={px}
                              y2={py}
                              stroke="rgb(var(--rgb-ember))"
                              strokeOpacity="0.65"
                              strokeWidth="0.6"
                            />
                            <circle cx={px} cy={py} r="1.6" fill="rgb(var(--rgb-porcelain))" />
                          </g>
                        );
                      })}
                    </svg>
                    <span className="absolute bottom-2.5 left-2.5 px-2 py-0.5 rounded bg-eclipse-black/90 border border-gunmetal font-mojangles text-[10px] text-steel-light">
                      21 LANDMARKS · MOVE CURSOR
                    </span>
                  </div>

                  <p className="font-hywenhei text-xs sm:text-sm text-steel-light leading-relaxed">
                    {handTracking.description}
                  </p>
                </div>

                <div className="px-6 py-4 border-t border-gunmetal/70 bg-eclipse-black/40 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mojangles text-[10px] text-ember">
                    THREE.JS + MEDIAPIPE
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(handTracking)}
                      className="px-3.5 py-1.5 rounded-full bg-gunmetal hover:bg-crimson text-porcelain font-hywenhei text-xs transition-colors"
                    >
                      Dossier
                    </button>
                    {handTracking.links.live && (
                      <a
                        href={handTracking.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-ember text-steel hover:text-ember"
                        aria-label="Open Hand Tracking live"
                      >
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {handTracking.links.github && (
                      <a
                        href={handTracking.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-ember text-steel hover:text-ember"
                        aria-label="Open Hand Tracking GitHub"
                      >
                        <IconGitHub className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}

            {/* HEALTH ASSISTANT — SIH 2025 Winner Honors Plaque */}
            {matchesFilter("health-assistant") && (
              <article className="project-fade-in relative rounded-xl border border-relic-gold/40 bg-eclipse-surface overflow-hidden flex flex-col justify-between shadow-xl group">
                <div className="film-bracket absolute inset-2 pointer-events-none opacity-45" />
                <div className="relative z-10 p-6 pb-4 space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="font-cloister text-lg text-relic-gold block leading-none mb-1">
                        Winner · SIH 2025
                      </span>
                      <h3 className="font-silksong text-2xl sm:text-3xl text-porcelain uppercase">
                        {healthAssistant.title}
                      </h3>
                      <p className="font-hywenhei text-xs text-steel-light mt-0.5">
                        {healthAssistant.subtitle}
                      </p>
                    </div>
                    <span className="font-mojangles text-[10px] px-2 py-1 rounded border border-relic-gold/40 text-relic-gold shrink-0">
                      48H SPRINT
                    </span>
                  </div>

                  <div
                    onClick={() => setActiveProject(healthAssistant)}
                    data-cursor="project"
                    className="relative aspect-[16/9] rounded-lg overflow-hidden border border-gunmetal cursor-pointer bg-eclipse-black"
                  >
                    <Image
                      src={healthAssistant.image}
                      alt={healthAssistant.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover object-top grayscale contrast-110 group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/90 via-transparent to-transparent" />
                    <span className="absolute bottom-2.5 left-2.5 px-2.5 py-0.5 rounded bg-eclipse-black/90 border border-relic-gold/40 font-mojangles text-[10px] text-relic-gold">
                      6-MEMBER TEAM LEAD · &lt;250MS QUERIES
                    </span>
                  </div>

                  <p className="font-hywenhei text-xs sm:text-sm text-steel-light leading-relaxed">
                    {healthAssistant.description}
                  </p>
                </div>

                <div className="relative z-10 px-6 py-4 border-t border-gunmetal/70 bg-eclipse-black/40 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-mojangles text-[10px] text-relic-gold">
                    REACT + SUPABASE
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setActiveProject(healthAssistant)}
                      className="px-3.5 py-1.5 rounded-full bg-gunmetal hover:bg-crimson text-porcelain font-hywenhei text-xs transition-colors"
                    >
                      Dossier
                    </button>
                    {healthAssistant.links.live && (
                      <a
                        href={healthAssistant.links.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-gold text-steel hover:text-relic-gold"
                        aria-label="Open Health Assistant live"
                      >
                        <IconExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {healthAssistant.links.github && (
                      <a
                        href={healthAssistant.links.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-2 rounded-full border border-gunmetal hover:border-relic-gold text-steel hover:text-relic-gold"
                        aria-label="Open Health Assistant GitHub"
                      >
                        <IconGitHub className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            )}
          </div>
        ) : (
          <div className="project-fade-in pt-4">
            <WorksWheel3D
              projects={secondaryProjects}
              onSelectProject={setActiveProject}
            />
          </div>
        )}
      </div>

      <ProjectModal project={activeProject} onClose={() => setActiveProject(null)} />
    </section>
  );
}
