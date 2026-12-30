"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { achievements } from "@/content/achievements";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Achievements() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".achievement-card", {
        scrollTrigger: { trigger: containerRef.current, start: "top 78%" },
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.14,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="achievements"
      ref={containerRef}
      className="py-24 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
      aria-label="Verified Achievements and Leadership"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-gunmetal/60 gap-4">
        <div>
          <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember block mb-2">
            HONORS
          </span>
          <h2 className="text-4xl md:text-5xl font-silksong uppercase tracking-tight text-porcelain">
            Achievements
          </h2>
        </div>
        <p className="font-hywenhei text-sm text-steel-light max-w-md leading-relaxed">
          Verified national hackathon leadership records and competitive selection outcomes.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
        {achievements.map((item, idx) => (
          <article
            key={item.id || idx}
            className="achievement-card relative p-6 md:p-8 rounded-xl bg-eclipse-surface border border-gunmetal hover:border-relic-gold/55 transition-colors flex flex-col justify-between overflow-hidden"
          >
            <div className="film-bracket absolute inset-2 pointer-events-none opacity-45" />
            <div className="relative z-10">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-gunmetal/60 gap-3">
                <span className="font-cloister text-lg text-relic-gold leading-none">
                  Record 0{idx + 1}
                </span>
                <span className="px-3 py-1 text-[10px] font-mojangles uppercase bg-burgundy/60 text-porcelain border border-crimson/40 rounded-full">
                  {item.role}
                </span>
              </div>

              <h3 className="text-2xl md:text-3xl font-matisse uppercase tracking-tight text-porcelain mb-4 leading-tight">
                {item.title}
              </h3>

              <ul className="space-y-3 text-sm font-hywenhei text-steel-light leading-relaxed">
                {item.details.map((detail, dIdx) => (
                  <li key={dIdx} className="flex items-start gap-2.5">
                    <span className="font-mojangles text-ember text-xs shrink-0 mt-1">&gt;</span>
                    <span>{detail}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="relative z-10 pt-5 mt-6 border-t border-gunmetal/50 flex items-center justify-between text-[10px] font-mojangles text-steel">
              <span>NATIONAL SELECTION</span>
              <span className="text-relic-gold">VERIFIED</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
