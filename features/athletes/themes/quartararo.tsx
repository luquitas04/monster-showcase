import type { Athlete } from "@/content/athletes";
import { Photo, WebsiteLink } from "./shared";
import { oswald } from "./fonts";
import type { ThemeDef } from "./types";

function HeroQuartararo({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Photo a={a} priority sizes="100vw" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#08122b] via-[#08122b]/80 to-[#08122b]/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#08122b] to-transparent" />
      </div>
      <div aria-hidden className="absolute bottom-0 left-0 top-16 flex w-2 flex-col md:top-20">
        <span className="flex-1 bg-[#0055a4]" />
        <span className="flex-1 bg-white" />
        <span className="flex-1 bg-[#ef4135]" />
      </div>
      <div className="relative mx-auto flex min-h-[90svh] max-w-7xl flex-col justify-end px-6 pb-16 pt-36 md:justify-center">
        <p className="text-sm font-semibold uppercase tracking-[0.35em] text-[var(--ath-accent)]">El Diablo</p>
        <h1 className="mt-2 text-7xl font-bold uppercase leading-[0.85] md:text-[9rem]">
          {a.name.split(" ")[0]}
          <span className="block text-transparent [-webkit-text-stroke:2px_#fff]">{a.name.split(" ").slice(1).join(" ")}</span>
        </h1>
        <div className="mt-8 flex flex-wrap items-center gap-6">
          <span className="grid h-20 w-20 place-items-center rounded-full bg-[var(--ath-accent)] text-4xl font-bold">{a.number}</span>
          <p className="max-w-sm text-[var(--ath-muted)]">{a.summary}</p>
        </div>
        <WebsiteLink
          a={a}
          className="mt-8 inline-flex w-fit items-center gap-2 border-2 border-white px-6 py-3 text-xs font-semibold uppercase tracking-[0.25em] transition hover:border-[var(--ath-accent)] hover:bg-[var(--ath-accent)]"
        />
      </div>
    </section>
  );
}

export const quartararo: ThemeDef = {
  palette: { bg: "#08122b", fg: "#ffffff", muted: "rgba(255,255,255,0.62)", accent: "#e4002b", font: oswald.className },
  Hero: HeroQuartararo,
};
