import type { Athlete } from "@/content/athletes";
import { Photo } from "./shared";
import { bricolage, caveat } from "./fonts";
import type { ThemeDef } from "./types";

function HeroHall({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-36 md:pt-40">
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full text-sky-300/50">
        {Array.from({ length: 28 }, (_, k) => (
          <circle key={k} cx={`${(k * 37) % 100}%`} cy={`${(k * 61) % 100}%`} r={(k % 3) + 1.5} fill="currentColor" />
        ))}
      </svg>
      <div className="relative mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-[0.8fr_1fr]">
        <figure className="mx-auto w-full max-w-sm rotate-[-4deg] bg-white p-4 pb-14 shadow-[0_30px_60px_rgba(12,26,43,0.18)]">
          <div className="relative aspect-[3/4] overflow-hidden">
            <Photo a={a} priority sizes="(max-width: 1024px) 80vw, 380px" />
          </div>
          <figcaption className="mt-4 text-center text-2xl text-[#0c1a2b]" style={{ fontFamily: "var(--font-hand)" }}>
            Tignes, 2025
          </figcaption>
        </figure>
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--ath-accent)]">
            {a.discipline} · {a.team}
          </p>
          <h1 className="mt-4 text-7xl font-extrabold leading-[0.9] tracking-tight md:text-9xl">
            {a.name.split(" ")[0]}
            <span className="relative block w-fit">
              {a.name.split(" ").slice(1).join(" ")}
              <svg aria-hidden viewBox="0 0 300 30" preserveAspectRatio="none" className="absolute -bottom-3 left-0 h-5 w-full text-[var(--ath-accent)]">
                <path d="M4 20 C 60 4, 120 30, 180 14 S 280 8, 296 18" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
          <p className="mt-8 max-w-md text-lg text-[var(--ath-muted)]">{a.summary}</p>
          <p className="mt-6 text-3xl text-[var(--ath-accent)]" style={{ fontFamily: "var(--font-hand)" }}>
            el esquí como forma de arte
          </p>
        </div>
      </div>
    </section>
  );
}

export const hall: ThemeDef = {
  palette: { bg: "#eef5fb", fg: "#0c1a2b", muted: "rgba(12,26,43,0.62)", accent: "#0ea5e9", font: `${bricolage.className} ${caveat.variable}` },
  Hero: HeroHall,
};
