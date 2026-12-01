import type { Athlete } from "@/content/athletes";
import { Photo } from "./shared";
import { oswald } from "./fonts";
import type { ThemeDef } from "./types";

function HeroPereira({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-32 md:pt-36">
      <p aria-hidden className="pointer-events-none absolute inset-x-0 top-24 select-none text-center text-[26vw] font-bold uppercase leading-none tracking-tight text-[#d4a017]/10">
        Poatan
      </p>
      <div className="relative mx-auto grid max-w-7xl items-end gap-12 lg:grid-cols-[1fr_0.8fr]">
        <div className="lg:pb-10">
          <div className="flex items-center gap-4">
            <span className="h-px w-12 bg-[var(--ath-accent)]" />
            <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--ath-accent)]">Poatan · Mano de piedra</p>
          </div>
          <h1 className="mt-5 text-7xl font-bold uppercase leading-[0.85] md:text-9xl">
            {a.name.split(" ")[0]}
            <span className="block bg-gradient-to-b from-[#f3d27a] to-[#a8780c] bg-clip-text text-transparent">
              {a.name.split(" ").slice(1).join(" ")}
            </span>
          </h1>
          <p className="mt-6 max-w-md text-[var(--ath-muted)]">{a.summary}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            {["Mediano 2022", "Semipesado 2023"].map((b) => (
              <span key={b} className="border border-[var(--ath-accent)] px-4 py-2 text-xs font-semibold uppercase tracking-[0.25em] text-[var(--ath-accent)]">
                Campeón · {b}
              </span>
            ))}
          </div>
        </div>
        <div className="relative mx-auto aspect-[3/5] w-full max-w-md overflow-hidden border border-[#d4a017]/40">
          <Photo a={a} priority sizes="(max-width: 1024px) 90vw, 420px" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0b0a08] via-transparent to-transparent" />
        </div>
      </div>
    </section>
  );
}

export const pereira: ThemeDef = {
  palette: { bg: "#0b0a08", fg: "#f5efe0", muted: "rgba(245,239,224,0.6)", accent: "#d4a017", font: oswald.className },
  Hero: HeroPereira,
};
