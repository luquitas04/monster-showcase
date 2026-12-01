"use client";

import { useEffect, useRef, useState } from "react";
import Can from "@/components/Can";
import CanImage from "@/components/CanImage";
import type { Flavor } from "@/content/flavors";
import { useSelectedFlavor } from "@/lib/flavor-store";
import { getLenis } from "@/lib/lenis";
import type { CanLook, EnergyScene } from "./scene";
import { clamp01, progressFor, RUNWAY, TL, TRIGGER_ID, WORDS } from "./timeline";

const BG_TO = [0x05, 0x05, 0x05];
const SPIN_SPEED = 0.75;
const HANDOFF_START = TL.handoffStart;
const COLOR_EASE = 5;

const cubicOut = (u: number) => 1 - Math.pow(1 - u, 3);

type RGB = [number, number, number];
const hexToRgb = (hex: string): RGB => {
  const n = parseInt(hex.replace("#", ""), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255];
};

const lookFor = (f: Flavor): CanLook =>
  f.id === "original"
    ? { id: f.id, labelSrc: "/energy/can-photo.jpg", photo: true, body: f.body, accent: f.accent }
    : { id: f.id, labelSrc: f.label ?? f.image.src, body: f.body, accent: f.accent };

export default function EnergyDive() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const closingRef = useRef<HTMLDivElement>(null);

  const [reduced, setReduced] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [ready, setReady] = useState(false);
  const [paused, setPaused] = useState(false);
  const pausedRef = useRef(false);
  const spinRef = useRef(0);
  const replayRef = useRef<() => void>(() => {});
  const flavor = useSelectedFlavor();
  const flavorRef = useRef(flavor);
  const applyLookRef = useRef<() => void>(() => {});

  useEffect(() => {
    flavorRef.current = flavor;
    applyLookRef.current();
  }, [flavor]);

  useEffect(() => {
    pausedRef.current = paused;
  }, [paused]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const canvas = canvasRef.current;
    const closing = closingRef.current;
    if (!section || !stage || !canvas || !closing) return;

    let disposed = false;
    let scene: EnergyScene | null = null;
    let raf = 0;
    let inView = false;
    let last = 0;

    let current = 0;
    const target = { bg: hexToRgb(flavorRef.current.bg), accent: hexToRgb(flavorRef.current.accent) };
    const col = { bg: [...target.bg] as RGB, accent: [...target.accent] as RGB };
    const snapColors = () => {
      col.bg = [...target.bg];
      col.accent = [...target.accent];
    };
    const easeColors = (dt: number) => {
      const k = 1 - Math.exp(-COLOR_EASE * dt);
      for (let i = 0; i < 3; i++) {
        col.bg[i] += (target.bg[i] - col.bg[i]) * k;
        col.accent[i] += (target.accent[i] - col.accent[i]) * k;
      }
    };
    const applyColors = () => {
      const [r, g, b] = col.accent;
      stage.style.setProperty("--glow", `${Math.round(r)},${Math.round(g)},${Math.round(b)}`);
      scene?.setRim(r / 255, g / 255, b / 255);
    };
    const trigger = document.getElementById(TRIGGER_ID) ?? section;

    const readTarget = () => (reduced ? 1 : progressFor(trigger));
    const readShift = () => (reduced ? 0 : Math.max(0, trigger.getBoundingClientRect().top));

    const applyDom = (p: number) => {
      const e = cubicOut(clamp01((p - HANDOFF_START) / (1 - HANDOFF_START)));
      const c = col.bg.map((v, i) => Math.round(v + (BG_TO[i] - v) * e));
      stage.style.backgroundColor = `rgb(${c[0]},${c[1]},${c[2]})`;
      closing.style.opacity = String(e);
      closing.style.transform = `translate3d(0, ${45 * (1 - e)}px, 0)`;
      closing.style.visibility = e > 0.001 ? "visible" : "hidden";
      const aspect = stage.clientWidth / Math.max(1, stage.clientHeight);
      const gx = aspect < 0.65 ? 56 : aspect < 1.25 ? 64 : 70;
      const gy = aspect < 0.65 ? 68 : 50;
      stage.style.setProperty("--gx", `${50 + (gx - 50) * e}%`);
      stage.style.setProperty("--gy", `${50 + (gy - 50) * e}%`);
    };

    const frame = (now: number) => {
      raf = 0;
      if (disposed) return;
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;

      current = readTarget();

      if (!pausedRef.current && !reduced) spinRef.current += SPIN_SPEED * dt;

      easeColors(dt);
      applyColors();
      applyDom(current);
      scene?.update(current, spinRef.current, readShift());
      schedule();
    };

    const schedule = () => {
      if (!raf && inView && !document.hidden && !disposed && !reduced) {
        raf = requestAnimationFrame(frame);
      }
    };
    const stop = () => {
      if (raf) cancelAnimationFrame(raf);
      raf = 0;
      last = 0;
    };

    const renderStatic = () => {
      current = 1;
      snapColors();
      applyColors();
      applyDom(1);
      scene?.update(1, -0.35);
    };

    const ro = new ResizeObserver(([entry]) => {
      const { width, height } = entry.contentRect;
      scene?.resize(width, height);
      if (reduced) renderStatic();
      else scene?.update(current, spinRef.current, readShift());
    });
    ro.observe(stage);

    const viewIO = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      if (inView) schedule();
      else stop();
    });
    viewIO.observe(section);

    const onVisibility = () => (document.hidden ? stop() : schedule());
    document.addEventListener("visibilitychange", onVisibility);

    const mountIO = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting || scene) return;
        mountIO.disconnect();
        try {
          const { createEnergyScene } = await import("./scene");
          const s = await createEnergyScene({
            canvas,
            hdrSrc: "/energy/studio.hdr",
            words: WORDS,
            look: lookFor(flavorRef.current),
          });
          if (disposed) {
            s.dispose();
            return;
          }
          scene = s;
          applyLook();
          const r = stage.getBoundingClientRect();
          scene.resize(r.width, r.height);
          if (reduced) renderStatic();
          else {
            current = readTarget();
            scene.update(current, spinRef.current, readShift());
            schedule();
          }
          canvas.style.opacity = "1";
          setReady(true);
        } catch (err) {
          console.warn("[EnergyDive] WebGL no disponible, se muestra la vista estática.", err);
          if (!disposed) setFallback(true);
        }
      },
      { rootMargin: "800px 0px" },
    );
    mountIO.observe(section);

    const applyLook = () => {
      const f = flavorRef.current;
      target.bg = hexToRgb(f.bg);
      target.accent = hexToRgb(f.accent);
      if (reduced || !inView) {
        snapColors();
        applyColors();
        applyDom(reduced ? 1 : current);
      }
      scene
        ?.setLook(lookFor(f))
        .then(() => {
          if (disposed) return;
          if (reduced) renderStatic();
          else if (!raf) scene?.update(current, spinRef.current, readShift());
        })
        .catch((err) => console.warn("[EnergyDive] No se pudo cambiar la lata.", err));
    };
    applyLookRef.current = applyLook;

    replayRef.current = () => {
      spinRef.current = 0;
      const top = trigger.getBoundingClientRect().top + window.scrollY - window.innerHeight;
      const lenis = getLenis();
      if (lenis) lenis.scrollTo(top, { immediate: true, force: true });
      else window.scrollTo({ top, behavior: "auto" });
      current = 0;
      applyDom(0);
      scene?.update(0, 0, readShift());
      schedule();
    };

    applyColors();
    if (reduced) applyDom(1);
    else applyDom(readTarget());

    return () => {
      disposed = true;
      applyLookRef.current = () => {};
      stop();
      ro.disconnect();
      viewIO.disconnect();
      mountIO.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      scene?.dispose();
      scene = null;
    };
  }, [reduced]);

  const replay = () => {
    setPaused(false);
    replayRef.current();
  };

  return (
    <>
      <section
        id={TRIGGER_ID}
        ref={sectionRef}
        aria-labelledby="energia-titulo"
        className="relative"
        style={{ height: reduced ? "100svh" : `calc(100svh + ${RUNWAY}px)` }}
      >
        <a
          href="#energia-controles"
          className="sr-only focus:not-sr-only focus:absolute focus:left-6 focus:top-6 focus:z-30 focus:rounded-full focus:bg-[var(--accent)] focus:px-5 focus:py-2 focus:text-sm focus:font-semibold focus:text-black"
        >
          Saltar a los controles de la animación
        </a>

        <div
          ref={stageRef}
          className="sticky top-0 h-[100svh] overflow-hidden bg-[#0d1a05]"
        >
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                "radial-gradient(circle at var(--gx, 50%) var(--gy, 50%), rgba(var(--glow, 124,255,0),0.16), rgba(var(--glow, 124,255,0),0.04) 30%, transparent 58%)",
            }}
          />
          {!fallback && (
            <canvas
              ref={canvasRef}
              aria-hidden="true"
              className="absolute inset-0 h-full w-full opacity-0 transition-opacity duration-500"
            />
          )}

          {!fallback && (
            <div
              aria-hidden
              className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
                ready ? "opacity-0" : "opacity-100"
              }`}
            >
              <CanImage
                flavor={flavor}
                sizes="(max-width: 768px) 40vw, 240px"
                className={`h-[42vh] w-auto rotate-[12deg] drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] ${ready ? "" : "animate-pulse"}`}
              />
            </div>
          )}

          {fallback && (
            <div className="absolute inset-y-0 right-[8%] flex items-center max-md:inset-x-0 max-md:top-auto max-md:bottom-[6%] max-md:justify-center">
              <Can flavor={flavor} className="h-[45vh] w-auto -rotate-6 drop-shadow-[0_40px_60px_rgba(0,0,0,0.7)] md:h-[70vh]" />
            </div>
          )}

          <div className="pointer-events-none absolute inset-x-6 top-[12%] z-10 md:inset-x-auto md:left-[6vw] md:top-1/2 md:max-w-[44vw] md:-translate-y-1/2">
            <div ref={closingRef} style={{ opacity: 0, visibility: "hidden" }}>
              <h2
                id="energia-titulo"
                className="font-display text-6xl uppercase leading-[0.9] text-[rgb(var(--glow,124,255,0))] sm:text-7xl lg:text-[8.5rem]"
              >
                Energía al instante.
              </h2>
              <p className="mt-6 max-w-md text-lg text-white/70">
                Una fórmula pensada para arrancar el día, el entrenamiento o la noche. Una lata
                liviana y sabores sin límite, del clásico a lo tropical.
              </p>
              {fallback && (
                <p className="mt-4 text-xs uppercase tracking-[0.2em] text-white/40">
                  Vista estática: este navegador no soporta WebGL.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
