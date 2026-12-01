import type { Athlete } from "@/content/athletes";
import { Photo } from "./shared";
import { oswald } from "./fonts";
import type { ThemeDef } from "./types";

function HeroCrosby({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-0 opacity-[0.07] [background:repeating-linear-gradient(-45deg,#a5acaf_0_2px,transparent_2px_22px)]" />
      <div className="relative mx-auto grid max-w-7xl md:grid-cols-2 md:pt-20">
        <div className="relative z-10 flex flex-col justify-center px-6 pb-10 pt-32 md:py-14">
          <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--ath-accent)]">
            {a.team} · {a.discipline}
          </p>
          <h1 className="mt-4 text-7xl font-bold uppercase leading-[0.85] md:text-9xl">
            {a.name.split(" ")[0]}
            <span className="block text-[var(--ath-accent)]">{a.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-6 max-w-md text-[var(--ath-muted)]">{a.summary}</p>
          <p className="mt-8 w-fit border-l-4 border-[var(--ath-accent)] pl-4 text-xl font-semibold uppercase tracking-wide">
            #{a.number} · Defensive end
          </p>
        </div>
        <div className="relative min-h-[60svh] md:min-h-[80svh]">
          <span aria-hidden className="absolute -right-4 top-0 select-none text-[45vw] font-bold leading-none text-[#a5acaf]/15 md:text-[26rem]">
            {a.number}
          </span>
          <div className="absolute inset-0 [clip-path:polygon(18%_0,100%_0,100%_100%,0_100%)]">
            <Photo a={a} priority sizes="(max-width: 768px) 100vw, 50vw" className="grayscale" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
          </div>
        </div>
      </div>
    </section>
  );
}

export const crosby: ThemeDef = {
  palette: { bg: "#000000", fg: "#ffffff", muted: "rgba(255,255,255,0.6)", accent: "#a5acaf", font: oswald.className },
  Hero: HeroCrosby,
};
