"use client";

import React, { useMemo, useState } from "react";
import { certifications } from "@/content/certifications";
import { IconExternalLink, IconShield } from "../ui/CustomIcons";
import { soundEngine } from "@/lib/sound";

export function Certifications() {
  const [filter, setFilter] = useState<string>("featured");
  const [query, setQuery] = useState("");

  const displayed = useMemo(() => {
    let base = certifications;
    if (filter === "featured") base = certifications.filter((c) => c.featured);
    else if (filter === "ibm") base = certifications.filter((c) => c.issuer.toLowerCase().includes("ibm"));
    else if (filter === "google") base = certifications.filter((c) => c.issuer.toLowerCase().includes("google"));
    else if (filter === "other")
      base = certifications.filter(
        (c) => !c.issuer.toLowerCase().includes("ibm") && !c.issuer.toLowerCase().includes("google")
      );

    const q = query.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (c) =>
        c.name.toLowerCase().includes(q) ||
        c.issuer.toLowerCase().includes(q) ||
        c.id.toLowerCase().includes(q)
    );
  }, [filter, query]);

  const counts = {
    featured: certifications.filter((c) => c.featured).length,
    all: certifications.length,
    ibm: certifications.filter((c) => c.issuer.toLowerCase().includes("ibm")).length,
    google: certifications.filter((c) => c.issuer.toLowerCase().includes("google")).length,
    other: certifications.filter(
      (c) => !c.issuer.toLowerCase().includes("ibm") && !c.issuer.toLowerCase().includes("google")
    ).length,
  };

  return (
    <section
      id="certifications"
      className="py-24 md:py-28 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
      aria-label="Verified Certifications and Credentials"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-10 pb-6 border-b border-gunmetal/60 gap-4">
        <div>
          <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember block mb-2">
            VAULT
          </span>
          <h2 className="text-4xl md:text-5xl font-silksong uppercase tracking-tight text-porcelain">
            Certifications
          </h2>
        </div>
        <p className="font-hywenhei text-sm text-steel-light max-w-md leading-relaxed">
          {certifications.length} verified credentials spanning agentic AI, RAG architectures, machine learning, and cloud engineering.
        </p>
      </div>

      {/* Filters + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 mb-8">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: "featured", label: `Featured (${counts.featured})` },
            { id: "all", label: `All (${counts.all})` },
            { id: "ibm", label: `IBM (${counts.ibm})` },
            { id: "google", label: `Google (${counts.google})` },
            { id: "other", label: `Packt & Others (${counts.other})` },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                setFilter(tab.id);
                soundEngine.tick();
              }}
              className={`px-3.5 py-1.5 rounded-full text-[11px] font-mojangles uppercase transition-colors border ${
                filter === tab.id
                  ? "bg-crimson border-crimson text-porcelain"
                  : "bg-eclipse-surface border-gunmetal text-steel hover:text-porcelain"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <input
          type="search"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            if (filter === "featured" && e.target.value.trim()) setFilter("all");
          }}
          placeholder="Search credentials or ID..."
          aria-label="Search certifications"
          className="w-full lg:w-64 px-3.5 py-2 rounded-lg bg-eclipse-surface border border-gunmetal focus:border-ember focus:outline-none text-xs font-mojangles text-porcelain placeholder:text-steel/60"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {displayed.map((cert) => (
          <div
            key={cert.id}
            className="p-5 rounded-xl bg-eclipse-surface border border-gunmetal/80 hover:border-ember/50 transition-colors flex flex-col justify-between gap-3"
          >
            <div>
              <div className="flex items-center justify-between pb-2.5 mb-2.5 text-[10px] font-mojangles border-b border-gunmetal/40 gap-2">
                <span className="text-ember uppercase">{cert.issuer}</span>
                <span className="text-steel/80 truncate">ID: {cert.id}</span>
              </div>
              <h3 className="text-sm font-hywenhei text-porcelain leading-snug">
                {cert.name}
              </h3>
            </div>

            <div className="pt-3 flex items-center justify-between text-[11px] font-mojangles border-t border-gunmetal/30">
              <span className="text-steel/80">{cert.date}</span>
              {cert.link && cert.link !== "#" ? (
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-steel-light hover:text-ember transition-colors"
                >
                  <IconShield className="w-3.5 h-3.5 text-crimson" />
                  <span>VERIFY</span>
                  <IconExternalLink className="w-3 h-3" />
                </a>
              ) : (
                <span className="inline-flex items-center gap-1.5 text-steel/60">
                  <IconShield className="w-3.5 h-3.5" />
                  <span>RECORDED</span>
                </span>
              )}
            </div>
          </div>
        ))}
      </div>

      {displayed.length === 0 && (
        <p className="font-mojangles text-xs text-steel text-center py-8">
          No credentials matched &ldquo;{query}&rdquo;.
        </p>
      )}

      {filter === "featured" && !query && (
        <div className="mt-8 text-center">
          <button
            type="button"
            onClick={() => setFilter("all")}
            className="px-6 py-2.5 rounded-full text-xs font-mojangles uppercase bg-eclipse-surface hover:bg-gunmetal border border-gunmetal-border hover:border-ember text-porcelain transition-colors"
          >
            VIEW ALL {certifications.length} CREDENTIALS -&gt;
          </button>
        </div>
      )}
    </section>
  );
}
