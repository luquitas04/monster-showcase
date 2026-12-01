import type { Athlete } from "@/content/athletes";
import { Photo, WebsiteLink } from "./shared";
import { bricolage } from "./fonts";
import type { ThemeDef } from "./types";

function HeroNorris({ a }: { a: Athlete }) {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-36 md:pt-40">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-[1.1fr_1fr]">
        <div>
          <p className="inline-block rounded-full bg-[var(--ath-accent)] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.15em] text-black">
            {a.discipline} · {a.team}
          </p>
          <h1 className="mt-6 text-[17vw] font-extrabold lowercase leading-[0.85] tracking-[-0.04em] lg:text-[9rem]">
            {a.name.split(" ").map((w) => (
              <span key={w} className="block">
                {w}
              </span>
            ))}
          </h1>
          <p className="mt-6 max-w-md text-lg text-[var(--ath-muted)]">{a.summary}</p>
          <WebsiteLink
            a={a}
            className="mt-8 inline-flex items-center gap-2 rounded-full border-2 border-[var(--ath-accent)] px-6 py-3 font-bold lowercase text-[var(--ath-accent)] transition hover:bg-[var(--ath-accent)] hover:text-black"
          />
        </div>
        <div className="relative mx-auto aspect-square w-full max-w-[520px]">
          <svg aria-hidden viewBox="0 0 200 200" className="absolute -inset-6 h-[calc(100%+3rem)] w-[calc(100%+3rem)] text-[var(--ath-accent)]">
            <path
              fill="currentColor"
              d="M45.6,-58.1C58.2,-47.4,66.9,-31.9,70.6,-15.1C74.2,1.7,72.8,19.9,64.4,34.1C56,48.3,40.6,58.6,23.8,64.9C7,71.2,-11.2,73.6,-27.4,67.9C-43.6,62.2,-57.8,48.4,-65.7,31.8C-73.6,15.2,-75.2,-4.2,-69.1,-20.7C-63,-37.2,-49.2,-50.8,-34.2,-60.9C-19.2,-71,-3,-77.6,11.6,-75.4C26.2,-73.2,33,-68.8,45.6,-58.1Z"
              transform="translate(108 104) scale(1.32)"
            />
          </svg>
          <div className="absolute inset-8 overflow-hidden rounded-[42%_58%_55%_45%/48%_42%_58%_52%]">
            <Photo a={a} priority sizes="(max-width: 1024px) 90vw, 520px" />
          </div>
        </div>
      </div>
      <div className="mx-auto mt-16 grid max-w-7xl gap-4 sm:grid-cols-2">
        {[
          ["on", "track", `${a.discipline} con ${a.team}`],
          ["off", "track", "Streaming, gaming y una lata edición limitada con Monster"],
        ].map(([x, y, d]) => (
          <div key={x} className="group rounded-[2rem] bg-white/[0.06] p-8 transition hover:bg-[var(--ath-accent)] hover:text-black">
            <p className="text-5xl font-extrabold lowercase leading-none tracking-tight">
              {x} <span className="text-[var(--ath-accent)] group-hover:text-black">/ {y}</span>
            </p>
            <p className="mt-3 opacity-70">{d}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export const norris: ThemeDef = {
  palette: { bg: "#0f1110", fg: "#f4f6f2", muted: "rgba(244,246,242,0.62)", accent: "#d2ff00", font: bricolage.className },
  Hero: HeroNorris,
};
