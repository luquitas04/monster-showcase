"use client";

import { useEffect, useRef, useState } from "react";
import CanImage from "@/components/CanImage";
import { flavors } from "@/content/flavors";
import { setSelectedFlavor } from "@/lib/flavor-store";
import type { FlavorCarousel } from "./carousel";

const HDR_SRC = "/energy/studio.hdr";

const btn =
  "grid h-11 w-11 place-items-center md:h-12 md:w-12 rounded-full border border-white/20 transition hover:scale-110 hover:border-[var(--accent)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export default function Flavors() {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const carouselRef = useRef<FlavorCarousel | null>(null);

  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [failed, setFailed] = useState(false);
  const [ready, setReady] = useState(false);
  const f = flavors[index];

  useEffect(() => {
    const t = window.setTimeout(() => {
      document.documentElement.style.setProperty("--accent", f.accent);
      setSelectedFlavor(index);
    }, 320);
    return () => window.clearTimeout(t);
  }, [f.accent, index]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => {
      setReduced(mq.matches);
      carouselRef.current?.setReduced(mq.matches);
    };
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    const canvas = canvasRef.current;
    if (!section || !canvas) return;
    let disposed = false;
    let inView = false;
    let loading = false;

    const io = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
        carouselRef.current?.setActive(inView);
        if (inView && !loading && !carouselRef.current) {
          loading = true;
          import("./carousel")
            .then(({ createFlavorCarousel }) =>
              createFlavorCarousel({
                canvas,
                section,
                hdrSrc: HDR_SRC,
                flavors: flavors.map((fl) => {
                  const src = fl.label ?? fl.image.src;
                  return { name: fl.name, front: src, back: src };
                }),
                reduced: window.matchMedia("(prefers-reduced-motion: reduce)").matches,
                onIndex: setIndex,
              }),
            )
            .then((c) => {
              if (disposed) return c.dispose();
              carouselRef.current = c;
              c.setActive(inView);
              setReady(true);
            })
            .catch((err) => {
              console.error(err);
              if (!disposed) setFailed(true);
            });
        }
      },
      { rootMargin: "200px 0px" },
    );
    io.observe(section);

    return () => {
      disposed = true;
      io.disconnect();
      carouselRef.current?.dispose();
      carouselRef.current = null;
    };
  }, []);

  useEffect(() => {
    carouselRef.current?.setPaused(paused);
  }, [paused]);

  const step = (d: number) =>
    carouselRef.current ? carouselRef.current.step(d) : setIndex((i) => (i + d + flavors.length) % flavors.length);
  const goTo = (i: number) => (carouselRef.current ? carouselRef.current.goTo(i) : setIndex(i));
  const replay = () => {
    setPaused(false);
    carouselRef.current?.setPaused(false);
    carouselRef.current?.replay();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    }
  };

  return (
    <section
      ref={sectionRef}
      id="sabores"
      aria-roledescription="carrusel"
      aria-label="Sabores"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black"
    >
      {flavors.map((fl, i) => (
        <div
          key={fl.id}
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: i === index ? 1 : 0,
            transition: reduced ? "none" : "opacity 0.8s ease",
            background: fl.bg,
          }}
        />
      ))}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 70% 60% at 50% 52%, rgba(58,58,58,0.55) 0%, rgba(24,24,24,0.55) 45%, rgba(0,0,0,0.75) 100%)",
        }}
      />

      {flavors.map((fl, i) => (
        <div
          key={fl.id + "-halo"}
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            opacity: i === index ? 0.3 : 0,
            transition: reduced ? "none" : "opacity 0.8s ease",
            background: `radial-gradient(circle at 50% 50%, ${fl.accent} 0, transparent 45vmin)`,
          }}
        />
      ))}

      <span
        key={f.id + "-num"}
        aria-hidden
        className="flavor-num pointer-events-none absolute -right-6 top-10 font-display text-[40vw] leading-none opacity-[0.06]"
      >
        0{index + 1}
      </span>



      <div
        tabIndex={0}
        role="group"
        aria-label="Latas de sabores. Usá las flechas izquierda y derecha para cambiar de sabor."
        onKeyDown={onKeyDown}
        className="absolute inset-0 outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
      >
        <canvas
          ref={canvasRef}
          aria-hidden
          className={`block h-full w-full cursor-grab select-none transition-opacity duration-500 active:cursor-grabbing ${
            ready ? "opacity-100" : "opacity-0"
          }`}
          style={{ touchAction: "pan-y pinch-zoom" }}
        />
        <div
          aria-hidden={!failed}
          className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-opacity duration-500 ${
            ready && !failed ? "opacity-0" : "opacity-100"
          }`}
        >
          <CanImage
            flavor={f}
            priority={!ready}
            sizes="(max-width: 768px) 40vw, 220px"
            className={`h-[46svh] w-auto -rotate-[8deg] drop-shadow-[0_40px_50px_rgba(0,0,0,0.7)] ${ready || failed ? "" : "animate-pulse"}`}
          />
        </div>
      </div>

      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {`Sabor ${index + 1} de ${flavors.length}: ${f.name}`}
      </p>

      <div className="pointer-events-none absolute inset-x-0 top-0 px-6 pt-24 md:pt-28">
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-xs uppercase tracking-[0.4em] text-white/50">Elegí tu sabor</p>
          <div key={f.id} className="flavor-in">
              <h2 className="font-display text-5xl uppercase leading-none md:text-7xl" style={{ color: f.accent }}>
                {f.name}
              </h2>
              <p className="mt-2 text-lg font-semibold md:text-xl">{f.tagline}</p>
          </div>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0 px-6 pb-8 md:pb-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div key={f.id + "-d"} className="flavor-in">
              <p className="hidden max-w-md text-white/70 sm:block">{f.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {f.notes.map((n) => (
                  <span
                    key={n}
                    className="rounded-full border px-4 py-1.5 text-xs uppercase tracking-widest"
                    style={{ borderColor: f.accent, color: f.accent }}
                  >
                    {n}
                  </span>
                ))}
              </div>
          </div>

          <div className="pointer-events-auto flex flex-col gap-3 md:items-end">
            <div className="flex flex-wrap gap-0.5 md:flex-nowrap">
              {flavors.map((fl, i) => (
                <button
                  key={fl.id}
                  type="button"
                  onClick={() => goTo(i)}
                  aria-label={fl.name}
                  aria-pressed={i === index}
                  className="grid h-8 place-items-center px-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <span className="relative block h-1.5 w-5 overflow-hidden rounded-full bg-white/15 md:w-7">
                    <span
                      className={`absolute inset-0 origin-left rounded-full transition-transform duration-500 ${i === index ? "scale-x-100" : "scale-x-0"}`}
                      style={{ background: f.accent }}
                    />
                  </span>
                </button>
              ))}
            </div>
            <div className="flex items-center gap-3">
              <button type="button" onClick={() => step(-1)} aria-label="Sabor anterior" className={btn}>←</button>
              <button type="button" onClick={() => step(1)} aria-label="Sabor siguiente" className={btn}>→</button>
              <span aria-hidden className="mx-1 h-6 w-px bg-white/15" />
              <button
                type="button"
                onClick={() => setPaused((p) => !p)}
                aria-label={paused ? "Reanudar animación" : "Pausar animación"}
                aria-pressed={paused}
                className={btn}
              >
                {paused ? (
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
                ) : (
                  <svg aria-hidden width="14" height="14" viewBox="0 0 14 14"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
                )}
              </button>
              <button type="button" onClick={replay} aria-label="Repetir animación" className={btn}>
                <svg aria-hidden width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
                  <path d="M2.5 8a5.5 5.5 0 1 0 1.8-4.1" />
                  <path d="M2.5 2.5v3h3" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
