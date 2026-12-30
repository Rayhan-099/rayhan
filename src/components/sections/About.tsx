"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { Tilt3DCard } from "../ui/Tilt3DCard";
import { SpotlightLuminance } from "../ui/SpotlightLuminance";
import { MagneticButton } from "../ui/MagneticButton";
import { RelicGlyph } from "../ui/RelicGlyph";
import { soundEngine } from "@/lib/sound";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_FRAMES = 241;
const STRIDE_DESKTOP = 1;
const STRIDE_MOBILE = 2;

const CHAPTERS = [
  {
    id: "origin",
    label: "01 Origin",
    jp: "第一",
    headline: "Grounded in computer science rigor at AKTU.",
    body: "I am a Computer Science undergraduate at Dr. A.P.J. Abdul Kalam Technical University (AKTU) in Noida, focused on the engineering discipline required to take machine learning models from mathematical prototypes into reliable, fault-tolerant software.",
    points: [
      "B.Tech CSE, Sept 2024 to Present",
      "Led 6-member teams in SIH 2025 & SIH 2026",
    ],
  },
  {
    id: "craft",
    label: "02 Craft",
    jp: "第二",
    headline: "Systems that stay fast, typed, and verifiable.",
    body: "My work spans asynchronous FastAPI backends, clinical computer vision with Meta DINOv2 self-supervised transformers, Sentinel-1 SAR & optical remote sensing pipelines, and 60 FPS browser-side Edge AI simulations.",
    points: [
      "Sound data structures & clean API contracts",
      "Automated test harnesses over hype",
    ],
  },
  {
    id: "horizon",
    label: "03 Horizon",
    jp: "第三",
    headline: "Exploring autonomous agents, RAG, and MLOps.",
    body: "Currently investigating Agentic AI orchestration with LangGraph, production-ready Retrieval-Augmented Generation (RAG) architectures with vector databases, and measurable MLOps deployment workflows.",
    points: [
      "IBM & Google verified AI specializations",
      "Open to full-time engineering & research roles",
    ],
  },
];

const INFLUENCES = [
  { name: "Genshin UI", note: "Crisp geometric legibility and relic discovery joy.", font: "font-hywenhei" },
  { name: "Minecraft", note: "Playful tactile sandboxes and Mojangles honesty.", font: "font-mojangles" },
  { name: "Silksong", note: "Mysterious elegance, crimson silk, and negative space.", font: "font-silksong" },
  { name: "Cyberpunk", note: "Sharp signal telemetry and diagnostic clarity.", font: "font-cyberpunk" },
  { name: "Evangelion", note: "Stark editorial title cards and dramatic hierarchy.", font: "font-matisse" },
  { name: "Codex", note: "Secret lore manuscripts bound in Cloister Black.", font: "font-cloister" },
];

export function About() {
  const [chapterIdx, setChapterIdx] = useState(0);
  const [selectedInfluence, setSelectedInfluence] = useState<string>(INFLUENCES[0].note);
  const [istTime, setIstTime] = useState("--:--:-- IST");

  const sectionRef = useRef<HTMLElement>(null);
  const pinWrapperRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const mediaContainerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const contentOverlayRef = useRef<HTMLDivElement>(null);
  const titleLeftRef = useRef<HTMLSpanElement>(null);
  const titleRightRef = useRef<HTMLSpanElement>(null);
  const scrollPromptRef = useRef<HTMLParagraphElement>(null);
  const mediaBlurRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedIndexRef = useRef<number>(-1);
  const targetFrameIndexRef = useRef<number>(0);
  const rafPendingRef = useRef<boolean>(false);

  // Live Noida IST clock
  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-GB", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setIstTime(`${formatted} IST`);
      } catch {
        setIstTime("NOIDA, IN");
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const renderFrameToCanvas = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const dw = canvas.clientWidth;
    const dh = canvas.clientHeight;
    if (dw === 0 || dh === 0) return;

    const tw = Math.round(dw * dpr);
    const th = Math.round(dh * dpr);
    if (canvas.width !== tw || canvas.height !== th) {
      canvas.width = tw;
      canvas.height = th;
    }

    const imgAspect = img.width / img.height;
    const canvasAspect = tw / th;
    let drawW = tw;
    let drawH = th;
    let ox = 0;
    let oy = 0;

    if (canvasAspect > imgAspect) {
      drawH = tw / imgAspect;
      oy = (th - drawH) / 2;
    } else {
      drawW = th * imgAspect;
      ox = (tw - drawW) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, ox, oy, drawW, drawH);
  }, []);

  const requestFrameDraw = useCallback(
    (targetIndex: number) => {
      targetFrameIndexRef.current = targetIndex;
      if (!rafPendingRef.current) {
        rafPendingRef.current = true;
        requestAnimationFrame(() => {
          rafPendingRef.current = false;
          const idx = targetFrameIndexRef.current;
          const images = imagesRef.current;
          if (idx >= 0 && idx < images.length && images[idx]) {
            renderFrameToCanvas(images[idx]);
            currentRenderedIndexRef.current = idx;
          }
        });
      }
    },
    [renderFrameToCanvas]
  );

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let isCancelled = false;
    const stride = window.innerWidth < 768 ? STRIDE_MOBILE : STRIDE_DESKTOP;

    const urls: string[] = [];
    for (let i = 1; i <= TOTAL_FRAMES; i += stride) {
      urls.push(`/frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`);
    }
    const finalFrameUrl = `/frames/ezgif-frame-${String(TOTAL_FRAMES).padStart(3, "0")}.jpg`;
    if (urls[urls.length - 1] !== finalFrameUrl) urls.push(finalFrameUrl);

    const loadedImages: HTMLImageElement[] = new Array(urls.length);
    let completed = 0;

    const onLoaded = (idx: number, img: HTMLImageElement) => {
      if (isCancelled) return;
      loadedImages[idx] = img;
      completed++;
      if (idx === 0 && canvasRef.current) {
        renderFrameToCanvas(img);
        currentRenderedIndexRef.current = 0;
      }
      if (completed === urls.length) {
        imagesRef.current = loadedImages;
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    };

    urls.forEach((url, idx) => {
      const img = new window.Image();
      img.src = url;
      img.onload = () => onLoaded(idx, img);
      img.onerror = () => {
        if (isCancelled) return;
        completed++;
        loadedImages[idx] = new window.Image();
        if (completed === urls.length) {
          imagesRef.current = loadedImages;
          ScrollTrigger.refresh();
        }
      };
    });

    return () => {
      isCancelled = true;
    };
  }, [renderFrameToCanvas]);

  useEffect(() => {
    const onResize = () => {
      const idx = currentRenderedIndexRef.current >= 0 ? currentRenderedIndexRef.current : 0;
      if (imagesRef.current[idx]) renderFrameToCanvas(imagesRef.current[idx]);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [renderFrameToCanvas]);

  useGSAP(
    () => {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (!sectionRef.current || !stageRef.current || !pinWrapperRef.current) return;

      const mediaContainer = mediaContainerRef.current;
      const contentOverlay = contentOverlayRef.current;
      const titleLeft = titleLeftRef.current;
      const titleRight = titleRightRef.current;
      const scrollPrompt = scrollPromptRef.current;
      const mediaBlur = mediaBlurRef.current;

      const isMobile = window.innerWidth < 768;
      const ASPECT_RATIO = 16 / 10;
      const startW = isMobile ? 270 : 320;
      const startH = isMobile ? 340 : 410;

      const applyFrame = (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const endW = Math.min(window.innerWidth * 0.94, window.innerHeight * 0.84 * ASPECT_RATIO);
        const endH = endW / ASPECT_RATIO;

        if (mediaContainer) {
          mediaContainer.style.width = `${(startW + clamped * (endW - startW)).toFixed(1)}px`;
          mediaContainer.style.height = `${(startH + clamped * (endH - startH)).toFixed(1)}px`;
        }
        const total = imagesRef.current.length;
        if (total > 0) {
          requestFrameDraw(Math.round(clamped * (total - 1)));
        }
        const tx = clamped * (isMobile ? 160 : 120);
        const tOp = Math.max(0, 1 - clamped * 1.6).toFixed(3);
        if (titleLeft) {
          titleLeft.style.transform = `translateX(-${tx.toFixed(1)}vw)`;
          titleLeft.style.opacity = tOp;
        }
        if (titleRight) {
          titleRight.style.transform = `translateX(${tx.toFixed(1)}vw)`;
          titleRight.style.opacity = tOp;
        }
        if (mediaBlur) {
          mediaBlur.style.opacity = `${Math.max(0, 1 - clamped * 2.3).toFixed(3)}`;
        }
        if (scrollPrompt) {
          scrollPrompt.style.opacity = `${Math.max(0, 1 - clamped * 2.8).toFixed(3)}`;
        }
        if (contentOverlay) {
          if (clamped >= 0.8) {
            const f = Math.min(1, (clamped - 0.8) / 0.2);
            contentOverlay.style.opacity = `${f.toFixed(3)}`;
            contentOverlay.style.pointerEvents = f > 0.5 ? "auto" : "none";
            contentOverlay.style.transform = `translateY(${((1 - f) * 14).toFixed(1)}px)`;
          } else {
            contentOverlay.style.opacity = "0";
            contentOverlay.style.pointerEvents = "none";
            contentOverlay.style.transform = "translateY(18px)";
          }
        }
      };

      if (reduced) {
        applyFrame(1);
        return;
      }

      applyFrame(0);

      const st = ScrollTrigger.create({
        trigger: pinWrapperRef.current,
        start: "top top",
        end: "bottom bottom",
        pin: stageRef.current,
        pinSpacing: true,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => applyFrame(self.progress),
        onRefresh: (self) => applyFrame(self ? self.progress : 0),
      });

      gsap.from(".identity-element", {
        scrollTrigger: {
          trigger: ".identity-showcase",
          start: "top 78%",
        },
        y: 30,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: "power2.out",
      });

      return () => st.kill();
    },
    { scope: sectionRef }
  );

  const activeChapter = CHAPTERS[chapterIdx];

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative w-full bg-eclipse-black text-porcelain"
      aria-label="About Rayhan Khan"
    >
      {/* STAGE 1: Pinned Canvas Frame Expansion */}
      <div ref={pinWrapperRef} className="relative w-full" style={{ height: "195vh" }}>
        <div
          ref={stageRef}
          className="w-full h-screen overflow-hidden flex flex-col items-center justify-center z-10 px-4 will-change-transform"
        >
          <div className="absolute inset-0 z-0 pointer-events-none bg-gradient-to-b from-eclipse-black via-burgundy-muted/25 to-eclipse-black opacity-70" />

          <div
            ref={mediaContainerRef}
            className="relative z-10 rounded-xl overflow-hidden border border-gunmetal-border bg-eclipse-surface shadow-2xl flex items-center justify-center will-change-[width,height]"
            style={{ width: "320px", height: "410px", maxWidth: "96vw", maxHeight: "86vh" }}
          >
            <canvas
              ref={canvasRef}
              className="absolute inset-0 w-full h-full object-cover block select-none pointer-events-none"
            />
            <div
              ref={mediaBlurRef}
              className="absolute inset-0 z-10 pointer-events-none backdrop-blur-md bg-eclipse-surface/30"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-eclipse-black/82 via-eclipse-black/38 to-eclipse-black/92 pointer-events-none z-10" />

            {/* Split Atmospheric Title */}
            <div className="absolute inset-0 z-20 flex flex-col items-center justify-center pointer-events-none select-none px-4 text-center">
              <span
                ref={titleLeftRef}
                className="font-silksong text-2xl sm:text-3xl md:text-4xl uppercase tracking-[0.14em] text-porcelain leading-none block will-change-transform"
              >
                Systematic
              </span>
              <span
                ref={titleRightRef}
                className="font-matisse-condensed text-3xl sm:text-4xl md:text-5xl uppercase tracking-tight text-ember leading-none block mt-2 will-change-transform"
              >
                Architecture
              </span>
              <p
                ref={scrollPromptRef}
                className="font-mojangles text-[10px] uppercase tracking-widest text-steel mt-4"
              >
                SCROLL TO UNSEAL
              </p>
            </div>

            {/* Revealed Perimeter Content */}
            <div
              ref={contentOverlayRef}
              className="absolute inset-0 z-30 flex flex-col justify-between p-5 md:p-9 opacity-0 pointer-events-none"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gunmetal/80 pb-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full overflow-hidden border border-ember/60 shrink-0">
                    <img
                      src="/rayhan-headshot.jpg"
                      alt="Rayhan Khan"
                      className="w-full h-full object-cover object-[center_20%]"
                    />
                  </div>
                  <div>
                    <h3 className="font-silksong text-xs sm:text-sm uppercase tracking-wider text-porcelain">
                      Turning Research Into Resilient Software
                    </h3>
                    <p className="font-mojangles text-[10px] text-steel">
                      RAYHAN KHAN / NOIDA, INDIA
                    </p>
                  </div>
                </div>
                <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember shrink-0">
                  ARCHITECT
                </span>
              </div>

              <div className="flex-1 pointer-events-none" />

              <div className="p-4 md:p-6 rounded-xl bg-eclipse-surface/92 border border-gunmetal/80 flex flex-col md:flex-row md:items-end justify-between gap-5">
                <div className="max-w-2xl space-y-3">
                  <p className="text-xs sm:text-sm text-porcelain/90 leading-relaxed font-hywenhei">
                    {profile.summary}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                    <div>
                      <span className="font-cyberpunk text-[9px] text-ember block mb-0.5">
                        SYSTEMS
                      </span>
                      <p className="font-hywenhei text-xs text-porcelain">Full-Stack Backends</p>
                      <p className="font-mojangles text-[10px] text-steel">FastAPI / Next.js</p>
                    </div>
                    <div>
                      <span className="font-cyberpunk text-[9px] text-ember block mb-0.5">
                        VISION
                      </span>
                      <p className="font-hywenhei text-xs text-porcelain">Applied Computer Vision</p>
                      <p className="font-mojangles text-[10px] text-steel">DINOv2 / MediaPipe</p>
                    </div>
                    <div>
                      <span className="font-cyberpunk text-[9px] text-ember block mb-0.5">
                        AGENTS
                      </span>
                      <p className="font-hywenhei text-xs text-porcelain">Autonomous RAG</p>
                      <p className="font-mojangles text-[10px] text-steel">LangGraph / Vectors</p>
                    </div>
                  </div>
                </div>

                <MagneticButton strength={0.32} radius={85}>
                  <a
                    href="#projects"
                    className="pointer-events-auto shrink-0 px-5 py-2.5 bg-crimson hover:bg-crimson-hover text-porcelain font-hywenhei text-xs uppercase tracking-wider rounded-full transition-colors inline-flex items-center gap-2"
                  >
                    <span>View Systems</span>
                    <span className="font-mojangles">-&gt;</span>
                  </a>
                </MagneticButton>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* STAGE 2: Interactive Personal Dossier */}
      <div className="identity-showcase relative z-20 py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-gunmetal/60">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Artbook Portrait Plate */}
          <div className="identity-element lg:col-span-5 relative">
            <Tilt3DCard maxTilt={5} perspective={1100} glareOpacity={0.14} className="w-full">
              <div className="film-bracket relative w-full aspect-[4/5] rounded-xl overflow-hidden bg-eclipse-surface border border-gunmetal-border shadow-2xl group">
                <img
                  src="/rayhan-headshot.jpg"
                  alt="Rayhan Khan, Software Engineer and AI Systems Architect"
                  className="w-full h-full object-cover object-[center_20%] transition-transform duration-700 group-hover:scale-[1.03]"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/90 via-transparent to-transparent pointer-events-none" />

                {/* Top Corner Relic */}
                <div className="absolute top-3 right-3 z-20">
                  <RelicGlyph id="needle" />
                </div>

                {/* Bottom Dossier Stamp */}
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mojangles bg-eclipse-surface/92 px-3.5 py-2.5 rounded-lg border border-gunmetal">
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-ember" />
                    <span className="text-porcelain">AKTU CSE</span>
                  </div>
                  <span className="text-ember tabular-nums">{istTime}</span>
                </div>
              </div>
            </Tilt3DCard>

            <div className="mt-4 flex items-center justify-between text-xs border-b border-gunmetal/50 pb-2.5">
              <span className="font-silksong uppercase tracking-wider text-porcelain">
                Rayhan Khan
              </span>
              <span className="font-cyberpunk text-[10px] tracking-[0.18em] text-ember">
                AVAILABLE
              </span>
            </div>
          </div>

          {/* Right: Interactive Chapter Storytelling */}
          <div className="identity-element lg:col-span-7 space-y-8">
            <div>
              <div className="flex items-center gap-3 mb-2">
                <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-ember">
                  DOSSIER
                </span>
                <span className="font-matisse text-xs text-steel/70">記録</span>
              </div>
              <h2 className="font-matisse text-3xl sm:text-4xl md:text-5xl text-porcelain leading-[1.06] tracking-tight">
                Architecting software where systems discipline meets applied AI.
              </h2>
            </div>

            {/* Chapter Tabs */}
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="About chapters">
              {CHAPTERS.map((c, idx) => {
                const isSel = chapterIdx === idx;
                return (
                  <button
                    key={c.id}
                    type="button"
                    role="tab"
                    aria-selected={isSel}
                    onClick={() => {
                      setChapterIdx(idx);
                      soundEngine.tick();
                    }}
                    className={`px-4 py-2 rounded-full text-xs font-hywenhei transition-all border ${
                      isSel
                        ? "bg-crimson border-crimson text-porcelain"
                        : "bg-eclipse-surface border-gunmetal text-steel hover:text-porcelain hover:border-steel"
                    }`}
                  >
                    <span className="font-matisse mr-1.5 opacity-80">{c.jp}</span>
                    {c.label}
                  </button>
                );
              })}
            </div>

            {/* Active Chapter Panel */}
            <SpotlightLuminance
              spotlightColor="rgba(165, 31, 48, 0.16)"
              borderHighlightColor="rgba(255, 73, 61, 0.45)"
              spotlightRadius={280}
              className="rounded-xl"
            >
              <div className="p-6 md:p-8 rounded-xl bg-eclipse-surface border border-gunmetal space-y-4">
                <span className="font-silksong text-xs uppercase tracking-[0.16em] text-ember block">
                  {activeChapter.headline}
                </span>
                <p className="font-hywenhei text-sm md:text-base text-steel-light leading-relaxed">
                  {activeChapter.body}
                </p>
                <div className="pt-3 border-t border-gunmetal/60 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {activeChapter.points.map((pt) => (
                    <div
                      key={pt}
                      className="flex items-center gap-2 font-mojangles text-[11px] text-porcelain/90"
                    >
                      <span className="text-ember">+</span>
                      <span>{pt}</span>
                    </div>
                  ))}
                </div>
              </div>
            </SpotlightLuminance>

            {/* Interactive Creative Influences Strip */}
            <div className="pt-4 border-t border-gunmetal/60 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-silksong text-[11px] uppercase tracking-[0.18em] text-steel">
                  Design &amp; Type Influences
                </span>
                <span className="font-mojangles text-[10px] text-ember">TAP TO INSPECT</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {INFLUENCES.map((inf) => (
                  <button
                    key={inf.name}
                    type="button"
                    onClick={() => {
                      setSelectedInfluence(`${inf.name}: ${inf.note}`);
                      soundEngine.tick();
                    }}
                    className={`px-3 py-1.5 rounded border border-gunmetal bg-eclipse-black hover:border-ember/70 text-porcelain text-xs transition-colors ${inf.font}`}
                  >
                    {inf.name}
                  </button>
                ))}
              </div>
              <p className="font-hywenhei text-xs text-steel-light min-h-[1.5em]">
                {selectedInfluence}
              </p>
            </div>

            {/* CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <MagneticButton strength={0.3} radius={80}>
                <a
                  href="#projects"
                  className="px-6 py-3 bg-crimson hover:bg-crimson-hover text-porcelain font-hywenhei text-xs uppercase tracking-wider rounded-full transition-colors inline-flex items-center gap-2"
                >
                  <span>Explore Systems</span>
                  <span className="font-mojangles">-&gt;</span>
                </a>
              </MagneticButton>
              <MagneticButton strength={0.3} radius={80}>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3 bg-eclipse-surface hover:bg-gunmetal border border-gunmetal-border text-porcelain font-hywenhei text-xs uppercase tracking-wider rounded-full transition-colors"
                >
                  Download Resume
                </a>
              </MagneticButton>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
