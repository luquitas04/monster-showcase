import type { Athlete } from "@/content/athletes";
import { Photo, WebsiteLink } from "./shared";
import { archivo } from "./fonts";
import type { ThemeDef } from "./types";

function HeroPiastri({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden px-6 pb-16 pt-36 md:pt-40">
      <span
        aria-hidden
        className="pointer-events-none absolute -right-6 top-20 select-none text-[48vw] font-black leading-none tracking-tighter text-transparent [-webkit-text-stroke:2px_rgba(17,17,17,0.12)] lg:text-[30rem]"
      >
        {a.number}
      </span>
      <div className="relative mx-auto grid max-w-7xl gap-12 lg:grid-cols-[1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ath-muted)]">
            {a.team} · {a.discipline}
          </p>
          <h1 className="mt-4 text-6xl font-black uppercase leading-[0.9] tracking-tight md:text-8xl">
            {a.name.split(" ")[0]}
            <span className="block text-[var(--ath-accent)]">{a.name.split(" ").slice(1).join(" ")}</span>
          </h1>
          <div className="mt-8 h-1 w-24 bg-[var(--ath-accent)]" />
          <p className="mt-8 max-w-md text-lg leading-relaxed text-[var(--ath-muted)]">{a.summary}</p>
          <WebsiteLink
            a={a}
            className="mt-8 inline-flex items-center gap-2 bg-[#111] px-6 py-3 text-xs font-extrabold uppercase tracking-[0.2em] text-white transition hover:bg-[var(--ath-accent)]"
          />
        </div>
        <div className="relative aspect-[4/5] w-full overflow-hidden bg-black/5">
          <Photo a={a} priority sizes="(max-width: 1024px) 100vw, 45vw" />
          <span className="absolute bottom-0 left-0 bg-[var(--ath-accent)] px-4 py-2 text-3xl font-black text-white">{a.number}</span>
        </div>
      </div>
    </section>
  );
}

export const piastri: ThemeDef = {
  palette: { bg: "#f2efe9", fg: "#111111", muted: "rgba(17,17,17,0.62)", accent: "#ff8000", font: archivo.className },
  Hero: HeroPiastri,
};
