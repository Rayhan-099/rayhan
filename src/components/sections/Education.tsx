"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { education } from "@/content/education";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Education() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".edu-block", {
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
        y: 22,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="education"
      ref={containerRef}
      className="py-20 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
      aria-label="Academic Foundation and Education"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 pb-6 border-b border-gunmetal/60 gap-4">
        <div>
          <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember block mb-2">
            ACADEMY
          </span>
          <h2 className="text-4xl md:text-5xl font-silksong uppercase tracking-tight text-porcelain">
            Education
          </h2>
        </div>
        <p className="font-hywenhei text-sm text-steel-light max-w-md leading-relaxed">
          Formal university foundations in computer science, algorithms, and software systems.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {education.map((item, idx) => {
          const isPrimary = idx === 0;
          return (
            <div
              key={item.institution + idx}
              className={`edu-block p-6 rounded-xl bg-eclipse-surface border flex flex-col justify-between transition-colors ${
                isPrimary
                  ? "border-ember/50 relative overflow-hidden"
                  : "border-gunmetal/70 hover:border-gunmetal-border"
              }`}
            >
              {isPrimary && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-ember" />
              )}

              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gunmetal/50">
                  <span className="font-mojangles text-[10px] text-ember uppercase">
                    {isPrimary ? "PRIMARY DEGREE" : `0${idx + 1} CREDENTIAL`}
                  </span>
                  {isPrimary && (
                    <span className="font-mojangles text-[10px] px-2 py-0.5 rounded bg-crimson/25 text-ember border border-crimson/40">
                      ACTIVE
                    </span>
                  )}
                </div>

                <h3 className="text-base sm:text-lg font-hywenhei text-porcelain mb-2 leading-snug">
                  {item.degree}
                </h3>
                <p className="text-xs sm:text-sm font-silksong text-steel-light mb-3">
                  {item.institution}
                </p>

                {isPrimary && (
                  <p className="font-hywenhei text-[11px] text-steel leading-relaxed pt-2">
                    Data Structures &amp; Algorithms · Operating Systems · Database Management · Computer Vision &amp; AI
                  </p>
                )}
              </div>

              <div className="pt-4 mt-4 border-t border-gunmetal/60 flex items-center justify-between text-[11px] font-mojangles text-steel gap-2">
                <span>{item.dates}</span>
                <span>{item.location.split(",")[0]}</span>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
