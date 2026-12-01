"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Athlete } from "@/content/athletes";

const INTERVAL = 6000;

export default function HeroBanner({ slides }: { slides: Athlete[] }) {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const [hover, setHover] = useState(false);
  const [reduced, setReduced] = useState(false);
  const regionRef = useRef<HTMLElement>(null);
  const n = slides.length;
  const [loaded, setLoaded] = useState<Set<number>>(() => new Set([0, 1 % Math.max(1, n)]));

  useEffect(() => {
    setLoaded((prev) => {
      const nextIdx = (index + 1) % n;
      if (prev.has(index) && prev.has(nextIdx)) return prev;
      return new Set([...prev, index, nextIdx]);
    });
  }, [index, n]);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const on = () => setReduced(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);

  const go = useCallback((i: number) => setIndex(((i % n) + n) % n), [n]);
  const running = !paused && !hover && !reduced && n > 1;

  useEffect(() => {
    if (!running) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [running, index, go]);

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowLeft") go(index - 1);
    else if (e.key === "ArrowRight") go(index + 1);
  };

  return (
    <section
      ref={regionRef}
      aria-roledescription="carrusel"
      aria-label="Atletas Monster destacados"
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onFocus={() => setHover(true)}
      onBlur={(e) => {
        if (!regionRef.current?.contains(e.relatedTarget as Node)) setHover(false);
      }}
      onKeyDown={onKeyDown}
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black"
    >
      {slides.map((s, i) => {
        const active = i === index;
        return (
          <article
            key={s.id}
            aria-roledescription="diapositiva"
            aria-label={`${i + 1} de ${n}: ${s.name}`}
            aria-hidden={!active}
            inert={!active}
            className={`absolute inset-0 ${reduced ? "" : "transition-opacity duration-700 ease-out"} ${
              active ? "z-10 opacity-100" : "z-0 opacity-0"
            }`}
          >
            <div className="absolute inset-0 md:left-[38%]">
              {loaded.has(i) && (
                <Image
                  src={s.image.src}
                  placeholder={s.image.blur ? "blur" : "empty"}
                  blurDataURL={s.image.blur}
                  alt=""
                  fill
                  priority={i === 0}
                  sizes="(max-width: 768px) 100vw, 62vw"
                  className="object-cover"
                  style={{ objectPosition: s.image.position ?? "50% 50%" }}
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/10 md:bg-gradient-to-r md:from-black md:via-black/30 md:to-transparent" />
            </div>

            <div className="relative mx-auto flex h-full max-w-7xl flex-col justify-end px-6 pb-36 md:justify-center md:pb-0">
              <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--accent)]">
                {s.discipline} - {s.team}
              </p>
              <h2 className="mt-4 max-w-3xl font-display text-6xl uppercase leading-[0.9] md:text-7xl lg:text-8xl">
                {s.name}
              </h2>
              <p className="mt-5 max-w-md text-white/75">{s.summary}</p>
              <a
                href={`/atleta/${s.slug}`}
                className="mt-8 inline-flex w-fit items-center gap-3 bg-[var(--accent)] px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-black transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Ver atleta
              </a>
            </div>
          </article>
        );
      })}

      <button
        type="button"
        onClick={() => go(index - 1)}
        aria-label="Atleta anterior"
        className="banner-arrow left-3 md:left-6"
      >
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 5l-7 7 7 7" /></svg>
      </button>
      <button
        type="button"
        onClick={() => go(index + 1)}
        aria-label="Atleta siguiente"
        className="banner-arrow right-3 md:right-6"
      >
        <svg aria-hidden width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 5l7 7-7 7" /></svg>
      </button>

      <div className="absolute inset-x-0 bottom-0 z-20 px-6 pb-8">
        <div className="mx-auto flex max-w-7xl items-center gap-4">
          <div className="flex flex-1 gap-2">
            {slides.map((s, i) => (
              <button
                key={s.id}
                type="button"
                onClick={() => go(i)}
                aria-label={`Ver ${s.name}`}
                aria-current={i === index}
                className="group flex flex-1 flex-col gap-2 py-2 text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <span className="relative block h-0.5 w-full overflow-hidden bg-white/20">
                  {i === index && (
                    <span
                      key={`${index}-${running}`}
                      className="absolute inset-0 origin-left bg-[var(--accent)]"
                      style={running ? { animation: `banner-progress ${INTERVAL}ms linear both` } : undefined}
                    />
                  )}
                </span>
                <span
                  className={`hidden truncate text-[10px] uppercase tracking-[0.25em] transition md:block ${
                    i === index ? "text-white" : "text-white/40 group-hover:text-white/70"
                  }`}
                >
                  {s.name}
                </span>
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Reanudar banners" : "Pausar banners"}
              aria-pressed={paused}
              className="banner-btn"
            >
              {paused ? (
                <svg aria-hidden width="12" height="12" viewBox="0 0 14 14"><path d="M3 1.5v11l9-5.5z" fill="currentColor" /></svg>
              ) : (
                <svg aria-hidden width="12" height="12" viewBox="0 0 14 14"><path d="M3 1.5h3v11H3zM8 1.5h3v11H8z" fill="currentColor" /></svg>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
