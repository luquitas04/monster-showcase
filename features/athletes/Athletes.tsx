"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { athletes, categories, type Category } from "@/content/athletes";

export default function Athletes() {
  const [filter, setFilter] = useState<Category | "Todos">("Todos");
  const list = filter === "Todos" ? athletes : athletes.filter((a) => a.category === filter);
  const [activeId, setActiveId] = useState(list[0]?.id);
  const active = list.some((a) => a.id === activeId) ? activeId : list[0]?.id;

  return (
    <section id="atletas" aria-labelledby="atletas-titulo" className="mx-auto max-w-7xl px-6 py-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <h2 id="atletas-titulo" className="font-display text-6xl uppercase leading-none md:text-8xl">
          Team <span className="text-[var(--accent)]">Monster</span>
        </h2>
        <p className="max-w-xs text-white/60">
          Atletas y equipos que llevan la garra: de la Fórmula 1 y el MotoGP a la UFC, la nieve y la NFL.
        </p>
      </div>

      <div role="group" aria-label="Filtrar por disciplina" className="mb-10 flex flex-wrap gap-2">
        {(["Todos", ...categories] as const).map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setFilter(c)}
            aria-pressed={filter === c}
            className={`border px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
              filter === c
                ? "border-[var(--accent)] bg-[var(--accent)] text-black"
                : "border-white/20 text-white/70 hover:border-white/50 hover:text-white"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="hidden h-[68svh] min-h-[480px] gap-2 lg:flex">
        {list.map((a) => {
          const open = a.id === active;
          return (
            <li
              key={a.id}
              onMouseEnter={() => setActiveId(a.id)}
              className={`relative min-w-0 basis-0 overflow-hidden transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${
                open ? "grow-[5]" : "grow"
              }`}
            >
              <Link
                href={`/atleta/${a.slug}`}
                onFocus={() => setActiveId(a.id)}
                aria-label={`${a.name}, ${a.discipline}. Ver perfil`}
                className="group absolute inset-0 block focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--accent)]"
              >
                <Image
                  src={a.image.src}
                  placeholder={a.image.blur ? "blur" : "empty"}
                  blurDataURL={a.image.blur}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={`object-cover transition duration-700 ${open ? "scale-100 grayscale-0" : "scale-110 grayscale"}`}
                  style={{ objectPosition: a.image.position ?? "50% 50%" }}
                />
                <div
                  className={`absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent transition-opacity duration-500 ${
                    open ? "opacity-100" : "opacity-80"
                  }`}
                />

                <span
                  aria-hidden
                  className={`absolute bottom-6 left-1/2 -translate-x-1/2 rotate-180 whitespace-nowrap font-display text-2xl uppercase tracking-wide transition-opacity duration-300 [writing-mode:vertical-rl] ${
                    open ? "opacity-0" : "opacity-100"
                  }`}
                >
                  {a.name}
                </span>

                <div
                  className={`absolute inset-x-0 bottom-0 p-8 transition-all duration-500 ${
                    open ? "translate-y-0 opacity-100 delay-150" : "pointer-events-none translate-y-6 opacity-0"
                  }`}
                >
                  <span className="bg-[var(--accent)] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-black">
                    {a.category}
                  </span>
                  <p className="mt-4 text-xs uppercase tracking-[0.25em] text-white/60">
                    {a.discipline} · {a.team}
                  </p>
                  <h3 className="mt-2 whitespace-nowrap font-display text-5xl uppercase leading-none xl:text-6xl">{a.name}</h3>
                  <p className="mt-3 max-w-sm text-sm text-white/75">{a.summary}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)]">
                    Ver perfil
                  </span>
                </div>
              </Link>
            </li>
          );
        })}
      </ul>

      <ul className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 [scrollbar-width:none] lg:hidden">
        {list.map((a) => (
          <li key={a.id} className="w-[78%] shrink-0 snap-start sm:w-[45%]">
            <Link
              href={`/atleta/${a.slug}`}
              className="group relative block aspect-[3/4] overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              <Image
                src={a.image.src}
                  placeholder={a.image.blur ? "blur" : "empty"}
                  blurDataURL={a.image.blur}
                alt=""
                fill
                sizes="(min-width: 640px) 45vw, 78vw"
                className="object-cover"
                style={{ objectPosition: a.image.position ?? "50% 50%" }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <span className="bg-[var(--accent)] px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.25em] text-black">
                  {a.category}
                </span>
                <h3 className="mt-3 font-display text-4xl uppercase leading-none">{a.name}</h3>
                <p className="mt-2 text-sm text-white/75">{a.summary}</p>
              </div>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
