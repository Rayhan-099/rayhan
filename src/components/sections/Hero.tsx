"use client";

import React, { useRef, useEffect, useCallback, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { profile } from "@/content/profile";
import { IconArrowRight } from "../ui/CustomIcons";
import { Tilt3DCard } from "../ui/Tilt3DCard";
import { MagneticButton } from "../ui/MagneticButton";
import { RelicGlyph } from "../ui/RelicGlyph";
import { useUniverse } from "@/components/providers/UniverseProvider";
import { soundEngine } from "@/lib/sound";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

const TOTAL_HERO_FRAMES = 300;
const STRIDE_DESKTOP = 1;
const STRIDE_MOBILE = 2;

const DISCIPLINES = [
  {
    id: "systems",
    label: "Systems",
    line: "Asynchronous FastAPI services, Next.js architectures, and transactional PostgreSQL backbones.",
    tags: ["FastAPI", "Next.js", "PostgreSQL", "Docker"],
  },
  {
    id: "vision",
    label: "Vision",
    line: "Clinical computer vision with Meta DINOv2 ViT, Sentinel SAR rasters, and 60 FPS Edge AI.",
    tags: ["PyTorch", "DINOv2", "Rasterio", "MediaPipe"],
  },
  {
    id: "agents",
    label: "Agents",
    line: "Structured RAG pipelines, multimodal orchestration, and LangGraph agentic workflows.",
    tags: ["LangGraph", "Gemini", "RAG", "Pytest"],
  },
];

export function Hero() {
  const { setTerminalOpen } = useUniverse();
  const [discipline, setDiscipline] = useState(DISCIPLINES[0]);

  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particleCanvasRef = useRef<HTMLCanvasElement>(null);
  const contentWrapRef = useRef<HTMLDivElement>(null);
  const tickerTopRef = useRef<HTMLDivElement>(null);
  const tickerBottomRef = useRef<HTMLDivElement>(null);

  const imagesRef = useRef<HTMLImageElement[]>([]);
  const currentRenderedIndexRef = useRef<number>(-1);
  const targetFrameIndexRef = useRef<number>(0);
  const rafPendingRef = useRef<boolean>(false);

  const renderFrameToCanvas = useCallback((img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas || !img || !img.complete) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const dpr = Math.min(typeof window !== "undefined" ? window.devicePixelRatio || 1 : 1, 2);
    const displayWidth = canvas.clientWidth;
    const displayHeight = canvas.clientHeight;
    if (displayWidth === 0 || displayHeight === 0) return;

    const targetWidth = Math.round(displayWidth * dpr);
    const targetHeight = Math.round(displayHeight * dpr);

    if (canvas.width !== targetWidth || canvas.height !== targetHeight) {
      canvas.width = targetWidth;
      canvas.height = targetHeight;
    }

    const imgAspect = img.width / img.height;
    const canvasAspect = targetWidth / targetHeight;

    let drawWidth = targetWidth;
    let drawHeight = targetHeight;
    let offsetX = 0;
    let offsetY = 0;

    if (canvasAspect > imgAspect) {
      drawWidth = targetWidth;
      drawHeight = targetWidth / imgAspect;
      offsetY = (targetHeight - drawHeight) / 2;
    } else {
      drawHeight = targetHeight;
      drawWidth = targetHeight * imgAspect;
      offsetX = (targetWidth - drawWidth) / 2;
    }

    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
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

  // Preload hero image sequence frames
  useEffect(() => {
    if (typeof window === "undefined") return;
    let isCancelled = false;
    const isMobile = window.innerWidth < 768;
    const stride = isMobile ? STRIDE_MOBILE : STRIDE_DESKTOP;

    const urls: string[] = [];
    for (let i = 1; i <= TOTAL_HERO_FRAMES; i += stride) {
      urls.push(`/hero-frames/ezgif-frame-${String(i).padStart(3, "0")}.jpg`);
    }
    const finalFrameUrl = `/hero-frames/ezgif-frame-${String(TOTAL_HERO_FRAMES).padStart(3, "0")}.jpg`;
    if (urls[urls.length - 1] !== finalFrameUrl) {
      urls.push(finalFrameUrl);
    }

    const loadedImages: HTMLImageElement[] = new Array(urls.length);
    let completedCount = 0;

    const onImageLoaded = (index: number, img: HTMLImageElement) => {
      if (isCancelled) return;
      loadedImages[index] = img;
      completedCount++;
      if (index === 0 && canvasRef.current) {
        renderFrameToCanvas(img);
        currentRenderedIndexRef.current = 0;
      }
      if (completedCount === urls.length) {
        imagesRef.current = loadedImages;
        requestAnimationFrame(() => ScrollTrigger.refresh());
      }
    };

    const PRIORITY_BATCH = Math.min(25, urls.length);
    const loadRemaining = () => {
      if (isCancelled) return;
      for (let idx = PRIORITY_BATCH; idx < urls.length; idx++) {
        const img = new window.Image();
        img.src = urls[idx];
        img.onload = () => onImageLoaded(idx, img);
        img.onerror = () => {
          if (isCancelled) return;
          completedCount++;
          loadedImages[idx] = new window.Image();
          if (completedCount === urls.length) {
            imagesRef.current = loadedImages;
            ScrollTrigger.refresh();
          }
        };
      }
    };

    for (let idx = 0; idx < PRIORITY_BATCH; idx++) {
      const img = new window.Image();
      img.src = urls[idx];
      img.onload = () => {
        onImageLoaded(idx, img);
        if (idx === PRIORITY_BATCH - 1) {
          if ("requestIdleCallback" in window) {
            (window as unknown as { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(
              loadRemaining
            );
          } else {
            setTimeout(loadRemaining, 100);
          }
        }
      };
      img.onerror = () => {
        if (isCancelled) return;
        completedCount++;
        loadedImages[idx] = new window.Image();
      };
    }

    return () => {
      isCancelled = true;
    };
  }, [renderFrameToCanvas]);

  // Subtle interactive particle constellation overlay
  useEffect(() => {
    const canvas = particleCanvasRef.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const nodes = Array.from({ length: window.innerWidth < 768 ? 22 : 42 }, () => ({
      x: Math.random(),
      y: Math.random(),
      vx: (Math.random() - 0.5) * 0.00028,
      vy: (Math.random() - 0.5) * 0.00028,
      r: 1 + Math.random() * 1.4,
    }));

    const pointer = { x: -1, y: -1 };
    let raf = 0;
    let active = true;

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = canvas.clientWidth * dpr;
      canvas.height = canvas.clientHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (e.clientX - rect.left) / rect.width;
      pointer.y = (e.clientY - rect.top) / rect.height;
    };

    const draw = () => {
      if (!active) return;
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.clearRect(0, 0, w, h);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > 1) n.vx *= -1;
        if (n.y < 0 || n.y > 1) n.vy *= -1;

        const dx = n.x - pointer.x;
        const dy = n.y - pointer.y;
        const dist = Math.hypot(dx, dy);
        if (pointer.x >= 0 && dist < 0.16 && dist > 0.001) {
          n.x += (dx / dist) * 0.0007;
          n.y += (dy / dist) * 0.0007;
        }

        const px = n.x * w;
        const py = n.y * h;
        ctx.beginPath();
        ctx.arc(px, py, n.r, 0, Math.PI * 2);
        ctx.fillStyle = i % 5 === 0 ? "rgba(255, 73, 61, 0.55)" : "rgba(245, 232, 232, 0.25)";
        ctx.fill();

        for (let j = i + 1; j < nodes.length; j++) {
          const m = nodes[j];
          const lx = (n.x - m.x) * w;
          const ly = (n.y - m.y) * h;
          const d = Math.hypot(lx, ly);
          if (d < 130) {
            ctx.beginPath();
            ctx.moveTo(px, py);
            ctx.lineTo(m.x * w, m.y * h);
            ctx.strokeStyle = `rgba(245, 232, 232, ${(1 - d / 130) * 0.09})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      raf = requestAnimationFrame(draw);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (!active) {
            active = true;
            raf = requestAnimationFrame(draw);
          }
        } else {
          active = false;
          cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    raf = requestAnimationFrame(draw);

    return () => {
      active = false;
      cancelAnimationFrame(raf);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      const idx = currentRenderedIndexRef.current >= 0 ? currentRenderedIndexRef.current : 0;
      const images = imagesRef.current;
      if (images[idx]) renderFrameToCanvas(images[idx]);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [renderFrameToCanvas]);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      if (!sectionRef.current || !stageRef.current) return;

      const section = sectionRef.current;
      const stage = stageRef.current;
      const contentWrap = contentWrapRef.current;
      const tickerTop = tickerTopRef.current;
      const tickerBottom = tickerBottomRef.current;

      const applyScrollState = (progress: number) => {
        const clamped = Math.max(0, Math.min(1, progress));
        const total = imagesRef.current.length;
        if (total > 0) {
          requestFrameDraw(Math.round(clamped * (total - 1)));
        }
        if (tickerTop) {
          tickerTop.style.transform = `translate3d(${(-clamped * 320).toFixed(1)}px, 0, 0)`;
        }
        if (tickerBottom) {
          tickerBottom.style.transform = `translate3d(${(clamped * 280).toFixed(1)}px, 0, 0)`;
        }
        const wordFirst = contentWrap?.querySelector<HTMLElement>(".hero-word-first");
        const wordSecond = contentWrap?.querySelector<HTMLElement>(".hero-word-second");
        const portraitStage = contentWrap?.querySelector<HTMLElement>(".hero-portrait-stage");
        if (wordFirst) {
          wordFirst.style.transform = `translate3d(0, ${(-clamped * 42).toFixed(1)}px, 0)`;
        }
        if (portraitStage) {
          portraitStage.style.transform = `translate3d(0, ${(-clamped * 22).toFixed(1)}px, 0)`;
        }
        if (wordSecond) {
          wordSecond.style.transform = `translate3d(0, ${(-clamped * 10).toFixed(1)}px, 0)`;
        }
        if (contentWrap) {
          if (clamped >= 0.72) {
            const exit = (clamped - 0.72) / 0.28;
            contentWrap.style.opacity = `${Math.max(0, 1 - exit * 1.45).toFixed(3)}`;
            contentWrap.style.transform = `translate3d(0, ${(-exit * 55).toFixed(1)}px, 0)`;
          } else {
            contentWrap.style.opacity = "1";
            contentWrap.style.transform = "translate3d(0, 0, 0)";
          }
        }
      };

      applyScrollState(0);

      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.from(".hero-telemetry-tag", { opacity: 0, y: -14, duration: 0.7 })
        .from(".hero-word-first", { yPercent: 85, opacity: 0, duration: 0.95 }, "-=0.35")
        .from(".hero-word-second", { yPercent: 85, opacity: 0, duration: 0.95 }, "-=0.72")
        .from(".hero-footer-bar", { opacity: 0, y: 18, duration: 0.8 }, "-=0.5");

      const st = ScrollTrigger.create({
        trigger: section,
        start: "top top",
        end: "bottom bottom",
        pin: stage,
        pinSpacing: false,
        anticipatePin: 1,
        scrub: 0.5,
        onUpdate: (self) => applyScrollState(self.progress),
        onRefresh: (self) => applyScrollState(self ? self.progress : 0),
      });

      return () => st.kill();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative w-full bg-eclipse-black text-porcelain"
      style={{ height: "215vh" }}
      aria-label="Rayhan Khan: Portfolio Introduction"
    >
      <div
        ref={stageRef}
        className="w-full h-screen overflow-hidden flex flex-col justify-between relative z-10 px-5 sm:px-8 md:px-14 pt-16 pb-5 md:pt-20 md:pb-6 will-change-transform"
      >
        {/* Scroll-scrubbed background frame sequence */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full object-cover block select-none pointer-events-none z-0"
        />

        {/* Atmospheric gradients */}
        <div className="absolute inset-0 bg-gradient-to-b from-eclipse-black/92 via-eclipse-black/68 to-eclipse-black/95 pointer-events-none z-0" />
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{
            background:
              "radial-gradient(circle at 50% 42%, transparent 18%, rgb(var(--rgb-eclipse-black) / 0.78) 100%)",
          }}
        />
        <div className="absolute inset-0 archive-grid-bg pointer-events-none z-0 opacity-50" />

        {/* Subtle interactive particle constellation */}
        <canvas
          ref={particleCanvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-[2]"
        />

        {/* Counter-drifting Matisse EB watermark tickers */}
        <div className="absolute inset-0 flex flex-col justify-around pointer-events-none overflow-hidden z-[1] opacity-[0.055] select-none">
          <div
            ref={tickerTopRef}
            className="whitespace-nowrap font-matisse-condensed uppercase text-[12vw] tracking-tight will-change-transform leading-none text-porcelain"
          >
            AUTONOMOUS AI / COMPUTER VISION / DISTRIBUTED BACKENDS / EDGE INFERENCE /
          </div>
          <div
            ref={tickerBottomRef}
            className="whitespace-nowrap font-matisse-condensed uppercase text-[12vw] tracking-tight will-change-transform leading-none text-ember"
          >
            FASTAPI / PYTORCH / NEXT.JS / DINOV2 / POSTGRESQL / RASTERIO / LANGGRAPH /
          </div>
        </div>

        {/* Main Content */}
        <div
          ref={contentWrapRef}
          className="relative z-10 w-full max-w-[1400px] mx-auto h-full flex flex-col justify-between will-change-[opacity,transform]"
        >
          {/* Top Telemetry Strip */}
          <div className="hero-telemetry-tag flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-gunmetal/80 text-xs">
            <div className="flex items-center gap-3">
              <span className="font-matisse text-sm text-ember select-none">零</span>
              <span className="font-hywenhei text-porcelain tracking-wide">
                NOIDA, UTTAR PRADESH, INDIA
              </span>
            </div>

            <div className="flex items-center gap-3">
              <RelicGlyph id="primogem" />
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-eclipse-black/90 border border-ember/55 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-ember animate-pulse" />
                <span className="font-cyberpunk text-[10px] tracking-[0.2em] text-porcelain">
                  ONLINE
                </span>
              </div>
            </div>
          </div>

          {/* Center Monumental Composition */}
          <div className="my-auto py-2 flex flex-col items-center text-center justify-center relative z-10 w-full">
            <div className="flex items-center gap-3 mb-2">
              <span className="hidden sm:inline-block h-px w-10 bg-ember/50" />
              <span className="font-silksong text-[10px] sm:text-xs uppercase tracking-[0.22em] text-porcelain/90 px-2.5 py-0.5 rounded bg-eclipse-black/55">
                Software Engineer · AI Systems Architect
              </span>
              <span className="hidden sm:inline-block h-px w-10 bg-ember/50" />
            </div>

            <h1 className="font-matisse-condensed text-[clamp(3.1rem,9.2vw,9.2rem)] uppercase leading-[0.86] tracking-tight text-porcelain select-none">
              <span className="hero-word-first block">RAYHAN</span>
            </h1>

            {/* Centered Portrait with Filigree Frame & 3D Tilt */}
            <div className="hero-portrait-stage relative flex justify-center items-center my-1.5 sm:my-1 z-20">
              <div className="absolute w-64 h-64 rounded-full bg-crimson/22 blur-3xl pointer-events-none" />
              <Tilt3DCard maxTilt={5} scale={1.02} glare={true} className="relative z-10">
                <div className="film-bracket relative w-[165px] h-[200px] sm:w-[205px] sm:h-[245px] md:w-[220px] md:h-[265px] hero-portrait-mask flex items-end justify-center border border-gunmetal/70 bg-eclipse-black/50 shadow-2xl">
                  <img
                    src="/rayhan-headshot.jpg"
                    alt="Rayhan Khan"
                    className="w-full h-full object-cover object-top select-none pointer-events-none contrast-105 brightness-95"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-eclipse-black/90 via-transparent to-transparent pointer-events-none" />
                </div>
              </Tilt3DCard>
            </div>

            <p className="font-matisse-condensed text-[clamp(3.1rem,9.2vw,9.2rem)] uppercase leading-[0.86] tracking-tight select-none z-10 -mt-1">
              <span className="hero-word-second block metallic-title">KHAN</span>
            </p>

            {/* Interactive Discipline Lens Switcher */}
            <div className="mt-3 flex flex-col items-center gap-2 max-w-xl">
              <div className="inline-flex items-center gap-1 p-1 rounded-full bg-eclipse-black/90 border border-gunmetal-border shadow-lg">
                {DISCIPLINES.map((d) => {
                  const active = discipline.id === d.id;
                  return (
                    <button
                      key={d.id}
                      type="button"
                      onClick={() => {
                        setDiscipline(d);
                        soundEngine.tick();
                      }}
                      className={`px-3.5 py-1 rounded-full text-[11px] font-hywenhei transition-colors ${
                        active
                          ? "bg-crimson text-porcelain"
                          : "text-steel hover:text-porcelain"
                      }`}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
              <p className="font-hywenhei text-xs sm:text-sm text-porcelain/90 leading-relaxed min-h-[2.4em] px-3 py-1 rounded-lg bg-eclipse-black/65">
                {discipline.line}
              </p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {discipline.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-0.5 rounded bg-eclipse-surface/80 border border-gunmetal font-mojangles text-[10px] text-steel-light"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Action Dock */}
          <div className="hero-footer-bar pt-4 border-t border-gunmetal/80 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2.5">
              <MagneticButton pullStrength={10}>
                <a
                  href="#projects"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-crimson hover:bg-crimson-hover text-porcelain font-hywenhei text-xs uppercase tracking-wider transition-colors"
                >
                  <span>Explore Archive</span>
                  <IconArrowRight className="w-3.5 h-3.5 rotate-90" />
                </a>
              </MagneticButton>

              <MagneticButton pullStrength={8}>
                <a
                  href="#arcade"
                  data-cursor="play"
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full border border-ember/50 hover:border-ember bg-eclipse-surface/90 text-ember font-mojangles text-[11px] transition-colors"
                >
                  <span>PLAY ARCADE</span>
                </a>
              </MagneticButton>

              <button
                type="button"
                onClick={() => setTerminalOpen(true)}
                className="hidden sm:inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full border border-gunmetal hover:border-steel bg-eclipse-black/70 text-steel hover:text-porcelain font-mojangles text-[10px] transition-colors"
              >
                <span>PRESS ~ FOR TERMINAL</span>
              </button>
            </div>

            <div className="flex items-center gap-2 text-xs font-hywenhei text-steel-light bg-eclipse-black/80 px-3.5 py-1.5 rounded-full border border-gunmetal/80">
              <a
                href={profile.social.github}
                target="_blank"
                rel="noopener noreferrer"
                className="px-1.5 hover:text-porcelain transition-colors"
              >
                GitHub
              </a>
              <span className="text-gunmetal-border">/</span>
              <a
                href={profile.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="px-1.5 hover:text-porcelain transition-colors"
              >
                LinkedIn
              </a>
              <span className="text-gunmetal-border">/</span>
              <a
                href={profile.social.leetcode}
                target="_blank"
                rel="noopener noreferrer"
                className="px-1.5 hover:text-porcelain transition-colors"
              >
                LeetCode
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Horizon Blend */}
      <div
        className="absolute inset-x-0 bottom-0 h-28 pointer-events-none z-30"
        style={{
          background:
            "linear-gradient(to bottom, transparent 0%, rgb(var(--rgb-eclipse-black) / 0.72) 45%, rgb(var(--rgb-eclipse-black)) 100%)",
        }}
        aria-hidden="true"
      />
    </section>
  );
}
