import type { Athlete } from "@/content/athletes";
import { Photo } from "./shared";
import { archivo } from "./fonts";
import type { ThemeDef } from "./types";

function HeroRossi({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-36 md:pt-40">
      <span aria-hidden className="pointer-events-none absolute -bottom-10 -left-4 select-none text-[52vw] font-black italic leading-none tracking-tighter text-black/[0.07] lg:text-[34rem]">
        {a.number}
      </span>
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1fr_0.9fr]">
        <div>
          <svg aria-hidden viewBox="0 0 120 60" className="h-12 w-24">
            {Array.from({ length: 12 }, (_, k) => (
              <line
                key={k}
                x1="30"
                y1="30"
                x2={30 + 27 * Math.cos((k * Math.PI) / 6)}
                y2={30 + 27 * Math.sin((k * Math.PI) / 6)}
                stroke="#111"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <circle cx="30" cy="30" r="17" fill="#111" />
            <path d="M92 10a20 20 0 1 0 0 40a28 28 0 0 1 0-40z" fill="#111" />
          </svg>
          <p className="mt-6 text-xs font-extrabold uppercase tracking-[0.3em]">The Doctor · {a.discipline}</p>
          <h1 className="mt-3 text-6xl font-black uppercase italic leading-[0.88] tracking-tight md:text-8xl">
            {a.name.split(" ")[0]}
            <span className="block">{a.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <p className="mt-6 max-w-md text-lg font-semibold text-[var(--ath-muted)]">{a.summary}</p>
          <p className="mt-8 inline-block -skew-x-12 bg-black px-6 py-3 text-xs font-extrabold uppercase tracking-[0.25em] text-[#f7e600]">
            <span className="inline-block skew-x-12">{a.team}</span>
          </p>
        </div>
        <div className="relative aspect-[4/5] w-full -rotate-2 overflow-hidden border-[10px] border-black bg-black">
          <Photo a={a} priority sizes="(max-width: 1024px) 100vw, 45vw" />
          <span className="absolute right-3 top-2 text-6xl font-black italic text-[#f7e600] drop-shadow-[0_3px_0_#000]">{a.number}</span>
        </div>
      </div>
    </section>
  );
}

export const rossi: ThemeDef = {
  palette: { bg: "#f7e600", fg: "#111111", muted: "rgba(17,17,17,0.68)", accent: "#111111", font: archivo.className },
  Hero: HeroRossi,
};
