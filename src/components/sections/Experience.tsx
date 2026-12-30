"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { experience } from "@/content/experience";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const horizontalTrackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const [activePhase, setActivePhase] = useState("EP.00 // FOUNDATIONS");
  const [activeChapter, setActiveChapter] = useState(0);

  const chapters = [
    { target: 0.04, label: "EP.00 ORIGIN" },
    { target: 0.48, label: "EP.01 SYNK AI" },
    { target: 0.9, label: "EP.02 BCG" },
  ];

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!sectionRef.current || !stageRef.current || !horizontalTrackRef.current) return;
      if (reduced || window.innerWidth < 768) return;

      const track = horizontalTrackRef.current;
      const progressBar = progressBarRef.current;

      const applyHorizontal = (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const maxTranslate = Math.max(0, track.scrollWidth - window.innerWidth);
        const tx = -clamped * maxTranslate;
        track.style.transform = `translate3d(${tx.toFixed(1)}px, 0, 0)`;

        if (progressBar) {
          progressBar.style.width = `${(clamped * 100).toFixed(1)}%`;
        }

        const dateBgs = track.querySelectorAll<HTMLElement>(".exp-date-bg");
        dateBgs.forEach((el) => {
          el.style.transform = `translate3d(${(-tx * 0.14).toFixed(1)}px, 0, 0)`;
        });

        if (clamped < 0.3) {
          setActivePhase("EP.00 // FOUNDATIONS");
          setActiveChapter(0);
        } else if (clamped < 0.72) {
          setActivePhase("EP.01 // SYNK AI");
          setActiveChapter(1);
        } else {
          setActivePhase("EP.02 // BCG DATA SCIENCE");
          setActiveChapter(2);
        }
      };

      applyHorizontal(0);

      const st = ScrollTrigger.create({
        trigger: sectionRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stageRef.current,
        pinSpacing: false,
        anticipatePin: 1,
        scrub: 0.6,
        onUpdate: (self) => applyHorizontal(self.progress),
        onRefresh: (self) => applyHorizontal(self ? self.progress : 0),
      });

      return () => st.kill();
    },
    { scope: sectionRef }
  );

  const scrollToChapter = (target: number) => {
    if (!sectionRef.current) return;
    const totalDist = sectionRef.current.offsetHeight - window.innerHeight;
    const top = sectionRef.current.getBoundingClientRect().top + window.scrollY;
    window.scrollTo({ top: top + target * totalDist, behavior: "smooth" });
  };

  const bcg = experience.find((e) => e.id === "bcg-data-science")!;
  const synk = experience.find((e) => e.id === "synk-ai")!;

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="relative w-full bg-eclipse-black text-porcelain md:h-[260vh] border-t border-gunmetal/60"
      aria-label="Professional Experience"
    >
      <div
        ref={stageRef}
        className="relative w-full md:h-screen md:overflow-hidden flex flex-col justify-between py-14 md:py-16 px-6 md:px-14"
      >
        <div className="absolute inset-0 archive-grid-bg opacity-45 pointer-events-none" />

        {/* Top Evangelion Status Strip */}
        <header className="relative z-20 w-full max-w-[1400px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gunmetal/80">
          <div className="flex items-center gap-3">
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
              CHRONICLE
            </span>
            <span className="font-mojangles text-xs text-porcelain">{activePhase}</span>
          </div>
          <div className="flex items-center gap-3">
            <span className="font-mojangles text-[10px] text-steel">SYNC</span>
            <div className="w-32 h-[2px] bg-gunmetal overflow-hidden">
              <div ref={progressBarRef} className="h-full bg-ember w-0" />
            </div>
          </div>
        </header>

        {/* Horizontal Cinema Track */}
        <div className="relative z-20 flex-1 w-full my-auto overflow-hidden flex items-center py-8 md:py-0">
          <div
            ref={horizontalTrackRef}
            className="flex flex-col md:flex-row items-stretch md:items-center h-full gap-10 md:gap-0 will-change-transform"
          >
            {/* EP 00 — INTRO */}
            <div className="relative flex-shrink-0 w-full md:w-[76vw] px-2 md:px-12 flex flex-col justify-center">
              <div className="max-w-2xl space-y-4">
                <span className="font-mojangles text-xs text-ember block">
                  EPISODE 00 // 零
                </span>
                <h2 className="text-4xl sm:text-6xl md:text-7xl font-matisse-condensed uppercase text-porcelain leading-[0.88]">
                  Where I&apos;ve <span className="metallic-title">Been</span>
                </h2>
                <p className="font-hywenhei text-sm md:text-base text-steel-light leading-relaxed max-w-xl">
                  From computer science foundations at AKTU to applied machine learning pipelines and enterprise churn modeling.
                </p>
                <div className="h-1.5 w-40 eva-stripes" aria-hidden="true" />
              </div>
            </div>

            {/* EP 01 — SYNK AI */}
            <div className="relative flex-shrink-0 w-full md:w-[92vw] px-2 md:px-14 flex flex-col justify-center">
              <span
                aria-hidden="true"
                className="exp-date-bg hidden md:block absolute -top-10 right-20 text-[13vw] font-matisse-condensed text-porcelain/[0.04] select-none pointer-events-none"
              >
                2026
              </span>
              <div className="relative z-10 max-w-4xl p-6 md:p-10 rounded-xl bg-eclipse-surface border border-gunmetal-border shadow-2xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gunmetal/80">
                  <div className="flex items-center gap-3">
                    <span className="font-matisse text-xl text-ember">壱</span>
                    <span className="font-mojangles text-xs text-steel-light">
                      {synk.date.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-ember">
                    REMOTE
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-5xl font-matisse-condensed uppercase text-porcelain leading-[0.94]">
                    {synk.role}
                  </h3>
                  <p className="font-silksong text-sm uppercase tracking-[0.16em] text-ember mt-2">
                    {synk.company}
                  </p>
                </div>

                <ul className="space-y-2.5 font-hywenhei text-sm text-steel-light leading-relaxed">
                  {synk.description.map((d, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="font-mojangles text-ember shrink-0">&gt;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-gunmetal/70 flex flex-wrap gap-2 font-mojangles text-[10px] text-steel-light">
                  {["Python", "PyTorch", "Pandas", "NumPy", "Evaluation Harnesses"].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded bg-eclipse-black border border-gunmetal">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* EP 02 — BCG */}
            <div className="relative flex-shrink-0 w-full md:w-[92vw] px-2 md:px-14 flex flex-col justify-center">
              <span
                aria-hidden="true"
                className="exp-date-bg hidden md:block absolute -top-10 right-20 text-[13vw] font-matisse-condensed text-porcelain/[0.04] select-none pointer-events-none"
              >
                OCT 26
              </span>
              <div className="relative z-10 max-w-4xl p-6 md:p-10 rounded-xl bg-eclipse-surface border border-gunmetal-border shadow-2xl space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-gunmetal/80">
                  <div className="flex items-center gap-3">
                    <span className="font-matisse text-xl text-ember">弐</span>
                    <span className="font-mojangles text-xs text-steel-light">
                      {bcg.date.toUpperCase()}
                    </span>
                  </div>
                  <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-ember">
                    REMOTE
                  </span>
                </div>

                <div>
                  <h3 className="text-3xl sm:text-5xl font-matisse-condensed uppercase text-porcelain leading-[0.94]">
                    {bcg.role}
                  </h3>
                  <p className="font-silksong text-sm uppercase tracking-[0.16em] text-ember mt-2">
                    {bcg.company}
                  </p>
                </div>

                <ul className="space-y-2.5 font-hywenhei text-sm text-steel-light leading-relaxed">
                  {bcg.description.map((d, i) => (
                    <li key={i} className="flex gap-2.5">
                      <span className="font-mojangles text-ember shrink-0">&gt;</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-4 border-t border-gunmetal/70 flex flex-wrap gap-2 font-mojangles text-[10px] text-steel-light">
                  {["Random Forest", "Scikit-learn", "Statistical Testing", "Python", "Churn Analytics"].map((t) => (
                    <span key={t} className="px-2.5 py-1 rounded bg-eclipse-black border border-gunmetal">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Chapter Jumps */}
        <div className="hidden md:flex relative z-20 w-full max-w-[1400px] mx-auto items-center justify-between pt-4 border-t border-gunmetal/80">
          <div className="flex items-center gap-2">
            {chapters.map((ch, idx) => (
              <button
                key={ch.label}
                type="button"
                onClick={() => scrollToChapter(ch.target)}
                className={`px-4 py-1.5 rounded-full border font-mojangles text-[11px] transition-colors ${
                  activeChapter === idx
                    ? "bg-crimson border-crimson text-porcelain"
                    : "border-gunmetal text-steel hover:text-porcelain hover:border-steel"
                }`}
              >
                {ch.label}
              </button>
            ))}
          </div>
          <span className="font-hywenhei text-xs text-steel">
            Noida · Remote Worldwide
          </span>
        </div>
      </div>
    </section>
  );
}
