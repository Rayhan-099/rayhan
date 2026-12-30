"use client";

import React, { useState, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import {
  IconGitHub,
  IconLinkedIn,
  IconLeetCode,
  IconExternalLink,
  IconTerminal,
} from "../ui/CustomIcons";
import { MagneticButton } from "../ui/MagneticButton";
import { SpotlightLuminance } from "../ui/SpotlightLuminance";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { soundEngine } from "@/lib/sound";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export function Contact() {
  const [copied, setCopied] = useState(false);
  const { pushToast, setTerminalOpen } = useUniverse();
  const containerRef = useRef<HTMLElement>(null);

  const copyEmail = () => {
    navigator.clipboard.writeText(profile.email).catch(() => {});
    setCopied(true);
    soundEngine.success();
    pushToast({
      kind: "info",
      title: "COPIED TO CLIPBOARD",
      subtitle: profile.email,
    });
    setTimeout(() => setCopied(false), 2600);
  };

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      gsap.from(".contact-fade", {
        scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
        y: 28,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: "power2.out",
      });
    },
    { scope: containerRef }
  );

  return (
    <section
      id="contact"
      ref={containerRef}
      className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 space-y-6 contact-fade">
          <div className="flex items-center gap-3">
            <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
              SIGNAL
            </span>
            <span className="font-matisse text-xs text-steel/70">最終章</span>
          </div>

          <h2 className="text-4xl sm:text-6xl lg:text-7xl font-matisse-condensed uppercase tracking-tight leading-[0.88] select-none">
            <span className="block text-porcelain">Final Transmission</span>
            <span className="block metallic-title mt-2">
              Let<span className="font-hywenhei inline-block -mx-0.5">&rsquo;</span>s Build
            </span>
          </h2>

          <p className="font-hywenhei text-base md:text-lg text-steel-light max-w-xl leading-relaxed">
            Open to software engineering roles, applied AI research collaborations, and ambitious full-stack builds.
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <MagneticButton strength={0.3} radius={80}>
              <button
                type="button"
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-crimson hover:bg-crimson-hover text-porcelain font-hywenhei text-xs uppercase tracking-wider transition-colors"
              >
                <IconTerminal className="w-4 h-4" />
                <span>{copied ? "Email Copied" : "Copy Email"}</span>
              </button>
            </MagneticButton>

            <MagneticButton strength={0.3} radius={80}>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gunmetal hover:bg-gunmetal-border text-porcelain font-hywenhei text-xs uppercase tracking-wider transition-colors"
              >
                <span>Open Mail</span>
                <IconExternalLink className="w-3.5 h-3.5 text-steel" />
              </a>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="px-4 py-3 rounded-full border border-gunmetal hover:border-ember text-steel-light hover:text-ember font-mojangles text-[11px] transition-colors"
            >
              OPEN SHELL
            </button>
          </div>
        </div>

        <div className="lg:col-span-5 contact-fade">
          <SpotlightLuminance
            spotlightColor="rgba(165, 31, 48, 0.16)"
            borderHighlightColor="rgba(255, 73, 61, 0.45)"
            spotlightRadius={280}
            className="rounded-xl"
          >
            <div className="p-6 md:p-8 rounded-xl bg-eclipse-surface border border-gunmetal-border space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-gunmetal/60">
                <h3 className="font-silksong text-xs uppercase tracking-[0.16em] text-porcelain">
                  Direct Coordinates
                </h3>
                <span className="font-cyberpunk text-[9px] tracking-[0.2em] text-ember">
                  OPEN
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <span className="font-mojangles text-[10px] text-steel uppercase block mb-1">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${profile.email}`}
                    className="font-hywenhei text-sm text-porcelain hover:text-ember transition-colors break-all"
                  >
                    {profile.email}
                  </a>
                </div>
                <div>
                  <span className="font-mojangles text-[10px] text-steel uppercase block mb-1">
                    BASE
                  </span>
                  <p className="font-hywenhei text-sm text-porcelain">{profile.location}</p>
                </div>
                <div>
                  <span className="font-mojangles text-[10px] text-steel uppercase block mb-1">
                    AVAILABILITY
                  </span>
                  <p className="font-hywenhei text-xs text-steel-light">
                    Full-time engineering roles, internships, and remote collaborations.
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gunmetal/60 space-y-2">
                {[
                  { label: "GitHub", href: profile.social.github, Icon: IconGitHub },
                  { label: "LinkedIn", href: profile.social.linkedin, Icon: IconLinkedIn },
                  { label: "LeetCode", href: profile.social.leetcode, Icon: IconLeetCode },
                ].map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-between p-3 rounded-lg bg-eclipse-elevated border border-gunmetal/60 hover:border-ember/60 text-steel-light hover:text-porcelain font-hywenhei text-xs transition-colors"
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 text-ember" />
                      {label}
                    </span>
                    <IconExternalLink className="w-3.5 h-3.5 text-steel/70" />
                  </a>
                ))}
              </div>
            </div>
          </SpotlightLuminance>
        </div>
      </div>
    </section>
  );
}
