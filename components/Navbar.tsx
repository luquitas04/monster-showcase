"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const links = [
  { id: "sabores", label: "Sabores" },
  { id: "lineup", label: "Lineup" },
  { id: "atletas", label: "Atletas" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const barRef = useRef<HTMLDivElement>(null);
  const linkRefs = useRef<(HTMLAnchorElement | null)[]>([]);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = barRef.current?.getBoundingClientRect().bottom ?? 0;
      links.forEach((l, i) => {
        const el = document.getElementById(l.id);
        const a = linkRefs.current[i];
        if (!el || !a) return;
        const r = el.getBoundingClientRect();
        const p = (line - r.top) / Math.max(1, r.height);
        const inside = p > 0 && p < 1;
        a.style.setProperty("--p", inside ? p.toFixed(4) : "0");
        if (inside) a.setAttribute("aria-current", "location");
        else a.removeAttribute("aria-current");
      });
    };
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const mq = window.matchMedia("(min-width: 768px)");
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener("keydown", onKey);
    mq.addEventListener("change", onMq);
    return () => {
      window.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onMq);
    };
  }, [open]);

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <a
        href="/"
        aria-label="Monster Energy, inicio"
        className="logo-box group absolute left-0 top-0 z-10 flex h-20 items-center pl-5 pr-14 drop-shadow-[0_10px_18px_rgba(0,0,0,0.55)] focus-visible:outline-none md:h-28 md:pl-8 md:pr-20"
      >
        <span aria-hidden className="logo-shape absolute inset-0 bg-[var(--accent)]" />
        <span aria-hidden className="logo-shape absolute inset-y-0 left-0 right-[5px] bg-gradient-to-br from-[#262626] to-[#141414]" />
        <Image
          src="/assets/brand/monster-energy-logo.png"
          alt=""
          width={802}
          height={363}
          priority
          className="relative h-12 w-auto transition-transform duration-300 group-hover:scale-[1.04] group-focus-visible:scale-[1.04] md:h-[4.5rem]"
        />
      </a>

      <div ref={barRef} className="border-b border-white/10 bg-black">
        <nav aria-label="Principal" className="relative flex h-16 items-center justify-end pl-48 pr-4 md:h-20 md:pl-80 md:pr-6">
          <ul className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-10 md:flex">
            {links.map((l, i) => (
              <li key={l.id}>
                <a
                  ref={(el) => {
                    linkRefs.current[i] = el;
                  }}
                  href={`/#${l.id}`}
                  className="nav-link group relative block py-2 text-sm font-bold uppercase tracking-[0.18em] text-white/85 transition-colors hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                >
                  {l.label}
                  <span aria-hidden className="nav-fill absolute -bottom-0.5 left-0 h-0.5 w-full bg-[var(--accent)]" />
                </a>
              </li>
            ))}
          </ul>

          <Link
            href="/lineup"
            className="hidden bg-[var(--accent)] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-black transition hover:bg-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white md:inline-block"
          >
            Explorar
          </Link>

          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="menu-movil"
            aria-label={open ? "Cerrar menú" : "Abrir menú"}
            className="grid h-11 w-11 place-items-center focus-visible:outline-2 focus-visible:outline-[var(--accent)] md:hidden"
          >
            <svg aria-hidden width="22" height="22" viewBox="0 0 22 22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              {open ? <path d="M5 5l12 12M17 5L5 17" /> : <path d="M3 6h16M3 11h16M3 16h16" />}
            </svg>
          </button>
        </nav>
      </div>

      {open && (
        <ul id="menu-movil" className="border-b border-white/10 bg-black px-6 pb-6 pt-4 md:hidden">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`/#${l.id}`}
                onClick={() => setOpen(false)}
                className="block border-b border-white/10 py-4 font-display text-3xl uppercase tracking-wide transition hover:text-[var(--accent)]"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
