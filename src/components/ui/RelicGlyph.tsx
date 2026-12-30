"use client";

import React from "react";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { RELICS, RelicId } from "@/lib/universe";

interface RelicGlyphProps {
  id: RelicId;
  className?: string;
}

export function RelicGlyph({ id, className = "" }: RelicGlyphProps) {
  const { collectedRelics, collectRelic } = useUniverse();
  const collected = collectedRelics.includes(id);
  const meta = RELICS.find((r) => r.id === id);

  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        if (!collected) collectRelic(id);
      }}
      data-cursor="relic"
      aria-label={
        collected
          ? `Recovered relic: ${meta?.name}`
          : `Inspect hidden relic: ${meta?.name}`
      }
      title={collected ? `${meta?.name} (Recovered)` : `??? — Click to collect`}
      className={`group relative inline-flex items-center justify-center w-8 h-8 rounded-full transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-relic-gold ${
        collected
          ? "opacity-40 cursor-default"
          : "opacity-80 hover:opacity-100 hover:scale-110 cursor-pointer relic-float"
      } ${className}`}
    >
      {!collected && (
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-relic-gold/20 blur-md group-hover:bg-relic-gold/40 transition-colors"
        />
      )}
      <svg
        width="18"
        height="18"
        viewBox="0 0 24 24"
        fill="none"
        className={`relative z-10 transition-colors ${
          collected ? "text-steel" : "text-relic-gold group-hover:text-porcelain"
        }`}
      >
        {id === "primogem" && (
          <path
            d="M12 2L15 9L22 12L15 15L12 22L9 15L2 12L9 9L12 2Z"
            fill={collected ? "none" : "currentColor"}
            fillOpacity="0.35"
            stroke="currentColor"
            strokeWidth="1.5"
          />
        )}
        {id === "needle" && (
          <>
            <line x1="12" y1="2" x2="12" y2="22" stroke="currentColor" strokeWidth="1.5" />
            <ellipse cx="12" cy="5.5" rx="1.6" ry="2.5" stroke="currentColor" strokeWidth="1.3" />
            <path d="M8 10L12 8L16 10" stroke="currentColor" strokeWidth="1.3" />
          </>
        )}
        {id === "orbital-key" && (
          <>
            <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" />
            <ellipse
              cx="12"
              cy="12"
              rx="10"
              ry="3.8"
              transform="rotate(-28 12 12)"
              stroke="currentColor"
              strokeWidth="1.3"
            />
            <circle cx="12" cy="12" r="1.6" fill="currentColor" />
          </>
        )}
        {id === "redstone" && (
          <>
            <rect
              x="5"
              y="5"
              width="14"
              height="14"
              stroke="currentColor"
              strokeWidth="1.5"
              fill={collected ? "none" : "currentColor"}
              fillOpacity="0.25"
            />
            <rect x="9" y="9" width="6" height="6" fill="currentColor" />
          </>
        )}
        {id === "grimoire-seal" && (
          <>
            <polygon
              points="12,2 20,7 20,17 12,22 4,17 4,7"
              stroke="currentColor"
              strokeWidth="1.5"
              fill={collected ? "none" : "currentColor"}
              fillOpacity="0.2"
            />
            <circle cx="12" cy="12" r="3" stroke="currentColor" strokeWidth="1.3" />
          </>
        )}
      </svg>
    </button>
  );
}
