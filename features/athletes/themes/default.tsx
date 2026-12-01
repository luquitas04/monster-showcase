import type { Athlete } from "@/content/athletes";
import { Photo, WebsiteLink } from "./shared";
import type { ThemeDef } from "./types";

function HeroDefault({ a }: { a: Athlete }) {
  return (
    <section className="relative min-h-[85svh] overflow-hidden">
      <div className="absolute inset-0 md:left-[40%]">
        <Photo a={a} priority sizes="(max-width: 768px) 100vw, 60vw" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-black/10 md:bg-gradient-to-r md:from-black md:via-black/40 md:to-transparent" />
      </div>
      {a.number && (
        <span aria-hidden className="pointer-events-none absolute bottom-0 right-4 select-none font-display text-[40vw] leading-[0.8] text-white/10 md:text-[22rem]">
          {a.number}
        </span>
      )}
      <div className="relative mx-auto flex min-h-[85svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-36 md:justify-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[var(--ath-accent)]">
          {a.discipline} · {a.team}
        </p>
        <h1 className="mt-4 max-w-3xl font-display text-6xl uppercase leading-[0.9] md:text-8xl">{a.name}</h1>
        <p className="mt-6 max-w-md text-[var(--ath-muted)]">{a.summary}</p>
        <WebsiteLink
          a={a}
          className="mt-8 inline-flex w-fit items-center gap-2 bg-[var(--ath-accent)] px-6 py-3 text-xs font-bold uppercase tracking-[0.25em] text-black transition hover:bg-white"
        />
      </div>
    </section>
  );
}

export const defaultTheme: ThemeDef = {
  palette: { bg: "#050505", fg: "#ffffff", muted: "rgba(255,255,255,0.62)", accent: "var(--accent)", font: "" },
  Hero: HeroDefault,
};
