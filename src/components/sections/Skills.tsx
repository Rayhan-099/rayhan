"use client";

import React, { useMemo, useState } from "react";
import { skills } from "@/content/skills";
import { projects } from "@/content/projects";
import { SpotlightLuminance } from "../ui/SpotlightLuminance";
import { RelicGlyph } from "../ui/RelicGlyph";
import { soundEngine } from "@/lib/sound";

// Domain anchor positions in normalized SVG space (0..1000 x 0..520)
const DOMAIN_ANCHORS = [
  { cx: 185, cy: 145, color: "#FF493D" }, // Languages
  { cx: 500, cy: 115, color: "#5CE1E6" }, // AI and Data Science
  { cx: 815, cy: 155, color: "#D8B87E" }, // Web Frameworks
  { cx: 215, cy: 385, color: "#A51F30" }, // Databases & Cloud
  { cx: 500, cy: 410, color: "#C7C4CF" }, // Tools
  { cx: 795, cy: 380, color: "#FF665C" }, // Core Competencies
];

export function Skills() {
  const [viewMode, setViewMode] = useState<"constellation" | "matrix">("constellation");
  const [selectedDomain, setSelectedDomain] = useState<string>(skills[1].category);
  const [hoveredTech, setHoveredTech] = useState<string | null>(null);

  const constellationNodes = useMemo(() => {
    return skills.map((cat, dIdx) => {
      const anchor = DOMAIN_ANCHORS[dIdx] || { cx: 500, cy: 260, color: "#FF493D" };
      const r = 88;
      const children = cat.items.map((item, i) => {
        const angle = (i / cat.items.length) * Math.PI * 2 - Math.PI / 2;
        const cos = Math.cos(angle);
        const sin = Math.sin(angle);
        const x = anchor.cx + cos * r;
        const y = anchor.cy + sin * (r * 0.78);
        return {
          name: item.name,
          x,
          y,
          lx: x + cos * 14,
          ly: y + sin * 14 + 3,
          align: cos > 0.25 ? "start" : cos < -0.25 ? "end" : "middle",
        };
      });
      return {
        category: cat.category,
        anchor,
        children,
      };
    });
  }, []);

  const activeNode =
    constellationNodes.find((n) => n.category === selectedDomain) || constellationNodes[0];

  const relatedProjects = useMemo(() => {
    const query = (hoveredTech || "").toLowerCase();
    if (!query) return [];
    return projects.filter((p) => {
      const hay = [
        p.title,
        p.subtitle,
        p.description,
        ...p.technologies,
      ]
        .join(" ")
        .toLowerCase();
      const token = query.replace(".js", "").split(" ")[0];
      return token.length > 1 && hay.includes(token);
    });
  }, [hoveredTech]);

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
      aria-label="Technical Skills Constellation and Matrix"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-gunmetal/60 gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
              TOOLKIT
            </span>
            <span className="font-matisse text-xs text-steel/70">設計</span>
          </div>
          <h2 className="text-4xl md:text-6xl font-silksong uppercase tracking-tight text-porcelain">
            Skill Constellation
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <RelicGlyph id="redstone" />
          <div className="inline-flex p-1 rounded-full bg-eclipse-surface border border-gunmetal">
            <button
              type="button"
              onClick={() => {
                setViewMode("constellation");
                soundEngine.tick();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-hywenhei transition-colors ${
                viewMode === "constellation"
                  ? "bg-crimson text-porcelain"
                  : "text-steel hover:text-porcelain"
              }`}
            >
              Constellation
            </button>
            <button
              type="button"
              onClick={() => {
                setViewMode("matrix");
                soundEngine.tick();
              }}
              className={`px-3.5 py-1.5 rounded-full text-xs font-hywenhei transition-colors ${
                viewMode === "matrix"
                  ? "bg-crimson text-porcelain"
                  : "text-steel hover:text-porcelain"
              }`}
            >
              Matrix
            </button>
          </div>
        </div>
      </div>

      {viewMode === "constellation" ? (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Interactive SVG Constellation Map */}
          <div className="lg:col-span-8 relative rounded-xl border border-gunmetal-border bg-eclipse-surface p-3 sm:p-5 overflow-hidden">
            <div className="absolute inset-0 archive-grid-bg opacity-45 pointer-events-none" />
            <svg
              viewBox="0 0 1000 520"
              className="relative z-10 w-full h-auto select-none"
              role="img"
              aria-label="Interactive engineering constellation connecting skill domains"
            >
              {/* Inter-domain orbital lines */}
              {[
                [0, 1],
                [1, 2],
                [0, 3],
                [1, 4],
                [2, 5],
                [3, 4],
                [4, 5],
              ].map(([a, b], i) => (
                <line
                  key={i}
                  x1={DOMAIN_ANCHORS[a].cx}
                  y1={DOMAIN_ANCHORS[a].cy}
                  x2={DOMAIN_ANCHORS[b].cx}
                  y2={DOMAIN_ANCHORS[b].cy}
                  stroke="rgba(245, 232, 232, 0.12)"
                  strokeWidth="1"
                  strokeDasharray="4 6"
                />
              ))}

              {/* Star clusters */}
              {constellationNodes.map((cluster) => {
                const isActive = cluster.category === selectedDomain;
                return (
                  <g key={cluster.category}>
                    {/* Spoke lines */}
                    {cluster.children.map((ch) => (
                      <line
                        key={ch.name}
                        x1={cluster.anchor.cx}
                        y1={cluster.anchor.cy}
                        x2={ch.x}
                        y2={ch.y}
                        stroke={isActive ? cluster.anchor.color : "rgba(169,165,178,0.22)"}
                        strokeOpacity={isActive ? 0.55 : 0.3}
                        strokeWidth={isActive ? 1.2 : 0.7}
                      />
                    ))}

                    {/* Satellite tech nodes */}
                    {cluster.children.map((ch) => {
                      const hot = hoveredTech === ch.name;
                      return (
                        <g
                          key={ch.name}
                          onMouseEnter={() => {
                            setSelectedDomain(cluster.category);
                            setHoveredTech(ch.name);
                          }}
                          onClick={() => {
                            setSelectedDomain(cluster.category);
                            setHoveredTech(ch.name);
                            soundEngine.tick();
                          }}
                          className="cursor-pointer"
                        >
                          <circle
                            cx={ch.x}
                            cy={ch.y}
                            r={hot ? 7 : isActive ? 4.5 : 3.2}
                            fill={hot || isActive ? cluster.anchor.color : "#A9A5B2"}
                            opacity={hot ? 1 : isActive ? 0.9 : 0.55}
                          />
                          {isActive && (
                            <text
                              x={ch.lx}
                              y={ch.ly}
                              textAnchor={ch.align as "start" | "middle" | "end"}
                              fill="#F5E8E8"
                              fontSize="11"
                              style={{ fontFamily: "var(--font-mojangles)" }}
                            >
                              {ch.name}
                            </text>
                          )}
                        </g>
                      );
                    })}

                    {/* Domain Core Star */}
                    <g
                      onClick={() => {
                        setSelectedDomain(cluster.category);
                        setHoveredTech(null);
                        soundEngine.chime();
                      }}
                      className="cursor-pointer"
                    >
                      {isActive && (
                        <circle
                          cx={cluster.anchor.cx}
                          cy={cluster.anchor.cy}
                          r={24}
                          fill={cluster.anchor.color}
                          opacity="0.14"
                        />
                      )}
                      <circle
                        cx={cluster.anchor.cx}
                        cy={cluster.anchor.cy}
                        r={isActive ? 11 : 7.5}
                        fill="#17121A"
                        stroke={cluster.anchor.color}
                        strokeWidth={isActive ? 2.5 : 1.5}
                      />
                      <circle
                        cx={cluster.anchor.cx}
                        cy={cluster.anchor.cy}
                        r={isActive ? 4 : 2.5}
                        fill={cluster.anchor.color}
                      />
                      <text
                        x={cluster.anchor.cx}
                        y={cluster.anchor.cy + 30}
                        textAnchor="middle"
                        fill={isActive ? "#F5E8E8" : "#A9A5B2"}
                        fontSize="12"
                        style={{ fontFamily: "var(--font-silksong)" }}
                      >
                        {cluster.category.split(" ")[0].toUpperCase()}
                      </text>
                    </g>
                  </g>
                );
              })}
            </svg>
            <p className="relative z-10 mt-2 font-mojangles text-[10px] text-steel text-center">
              CLICK OR HOVER ANY STAR NODE TO EXPLORE CONNECTED PROJECTS
            </p>
          </div>

          {/* Right Inspection Panel */}
          <div className="lg:col-span-4 rounded-xl border border-gunmetal bg-eclipse-surface p-6 flex flex-col justify-between gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between border-b border-gunmetal/70 pb-3">
                <span className="font-silksong text-xs uppercase tracking-[0.14em] text-ember">
                  Active Cluster
                </span>
                <span className="font-mojangles text-[10px] text-steel">
                  {activeNode.children.length} NODES
                </span>
              </div>
              <h3 className="font-matisse text-2xl text-porcelain leading-tight">
                {activeNode.category}
              </h3>

              <div className="flex flex-wrap gap-1.5">
                {activeNode.children.map((ch) => (
                  <button
                    key={ch.name}
                    type="button"
                    onClick={() => {
                      setHoveredTech(ch.name);
                      soundEngine.tick();
                    }}
                    className={`px-2.5 py-1 rounded border text-[11px] font-mojangles transition-colors ${
                      hoveredTech === ch.name
                        ? "border-ember bg-burgundy/60 text-porcelain"
                        : "border-gunmetal bg-eclipse-black text-steel-light hover:border-steel hover:text-porcelain"
                    }`}
                  >
                    {ch.name}
                  </button>
                ))}
              </div>

              {/* Dynamic Project Cross-Reference */}
              <div className="pt-4 border-t border-gunmetal/60 space-y-2">
                <span className="font-mojangles text-[10px] text-steel uppercase block">
                  {hoveredTech ? `PROJECTS USING ${hoveredTech.toUpperCase()}` : "TAP A TECHNOLOGY ABOVE"}
                </span>
                {hoveredTech && relatedProjects.length > 0 ? (
                  <div className="space-y-1.5">
                    {relatedProjects.map((p) => (
                      <a
                        key={p.id}
                        href="#projects"
                        className="block p-2.5 rounded border border-gunmetal hover:border-ember bg-eclipse-black/60 transition-colors"
                      >
                        <span className="font-hywenhei text-xs text-porcelain block">
                          {p.title}
                        </span>
                        <span className="font-mojangles text-[10px] text-ember">
                          {p.subtitle}
                        </span>
                      </a>
                    ))}
                  </div>
                ) : (
                  <p className="font-hywenhei text-xs text-steel leading-relaxed">
                    {hoveredTech
                      ? `Core toolkit discipline applied across coursework, labs, and production builds.`
                      : `No artificial percentages — only technologies used in real systems and research.`}
                  </p>
                )}
              </div>
            </div>

            {/* Domain Quick Pills */}
            <div className="flex flex-wrap gap-1.5 pt-3 border-t border-gunmetal/60">
              {skills.map((s) => (
                <button
                  key={s.category}
                  type="button"
                  onClick={() => {
                    setSelectedDomain(s.category);
                    setHoveredTech(null);
                    soundEngine.tick();
                  }}
                  className={`px-2 py-0.5 rounded text-[10px] font-mojangles border transition-colors ${
                    selectedDomain === s.category
                      ? "border-ember text-ember"
                      : "border-gunmetal text-steel hover:text-porcelain"
                  }`}
                >
                  {s.category.split(" ")[0].toUpperCase()}
                </button>
              ))}
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skills.map((category) => (
            <SpotlightLuminance
              key={category.category}
              spotlightColor="rgba(165, 31, 48, 0.14)"
              borderHighlightColor="rgba(255, 73, 61, 0.35)"
              spotlightRadius={240}
              className="rounded-xl"
            >
              <div className="p-6 rounded-xl bg-eclipse-surface border border-gunmetal h-full space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gunmetal/60">
                  <h3 className="font-silksong text-xs uppercase tracking-wider text-porcelain">
                    {category.category}
                  </h3>
                  <span className="font-mojangles text-[10px] text-ember">
                    {category.items.length}
                  </span>
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {category.items.map((item) => (
                    <span
                      key={item.name}
                      className="px-2.5 py-1 text-[11px] font-mojangles bg-eclipse-black text-steel-light border border-gunmetal rounded"
                    >
                      {item.name}
                    </span>
                  ))}
                </div>
              </div>
            </SpotlightLuminance>
          ))}
        </div>
      )}
    </section>
  );
}
