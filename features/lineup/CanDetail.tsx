import type { Flavor } from "@/content/flavors";
import CanImage from "@/components/CanImage";
import Pattern from "./Pattern";
import type { CanDesign } from "./designs";

type Props = { f: Flavor; d: CanDesign; index: number; total: number };

const canShadow = "drop-shadow-[0_40px_50px_rgba(0,0,0,0.45)]";

function Notes({ f, d }: { f: Flavor; d: CanDesign }) {
  return (
    <ul className="mt-8 flex flex-wrap gap-2">
      {f.notes.map((n) => (
        <li
          key={n}
          className="rounded-full border px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em]"
          style={{ borderColor: d.accent, color: d.accent }}
        >
          {n}
        </li>
      ))}
    </ul>
  );
}

function Counter({ index, total, d }: { index: number; total: number; d: CanDesign }) {
  return (
    <p className="text-xs font-bold uppercase tracking-[0.35em]" style={{ color: d.muted }}>
      {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
    </p>
  );
}

function Center({ f, d, index, total }: Props) {
  return (
    <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center justify-center px-6 pb-16 pt-32 text-center">
      <p
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 select-none font-display text-[22vw] uppercase leading-none opacity-[0.08]"
      >
        {d.motto}
      </p>
      <Counter index={index} total={total} d={d} />
      <CanImage flavor={f} priority sizes="(max-width: 768px) 60vw, 320px" className={`relative mt-6 h-[52svh] w-auto -rotate-6 ${canShadow}`} />
      <h1 className="relative mt-8 font-display text-6xl uppercase leading-none md:text-8xl" style={{ color: d.accent }}>
        {f.name}
      </h1>
      <p className="relative mt-3 text-xl font-semibold">{f.tagline}</p>
      <p className="relative mx-auto mt-4 max-w-lg" style={{ color: d.muted }}>
        {f.description}
      </p>
      <div className="relative flex justify-center">
        <Notes f={f} d={d} />
      </div>
    </div>
  );
}

function Split({ f, d, index, total }: Props) {
  return (
    <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-6 pb-16 pt-32 lg:grid-cols-2">
      <div className="order-2 lg:order-1">
        <Counter index={index} total={total} d={d} />
        <p className="mt-6 text-sm font-bold uppercase tracking-[0.4em]" style={{ color: d.accent }}>
          {d.motto}
        </p>
        <h1 className="mt-3 font-display text-6xl uppercase leading-[0.9] md:text-8xl">{f.name}</h1>
        <div className="mt-6 h-1 w-20" style={{ background: d.accent }} />
        <p className="mt-6 text-xl font-semibold">{f.tagline}</p>
        <p className="mt-4 max-w-md" style={{ color: d.muted }}>
          {f.description}
        </p>
        <Notes f={f} d={d} />
      </div>
      <div className="relative order-1 flex justify-center lg:order-2">
        <div className="absolute inset-y-6 left-1/2 w-[62%] -translate-x-1/2 rounded-full opacity-60 blur-3xl" style={{ background: d.accent }} />
        <CanImage flavor={f} priority sizes="(max-width: 1024px) 60vw, 360px" className={`relative h-[58svh] w-auto rotate-[8deg] ${canShadow}`} />
      </div>
    </div>
  );
}

function Poster({ f, d, index, total }: Props) {
  return (
    <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col px-6 pb-12 pt-28">
      <div className="flex items-start justify-between gap-6">
        <h1 className="font-display text-[15vw] uppercase leading-[0.82] lg:text-[10rem]">
          {f.name.split(" ").map((w) => (
            <span key={w} className="block">
              {w}
            </span>
          ))}
        </h1>
        <Counter index={index} total={total} d={d} />
      </div>
      <div className="relative mt-auto grid items-end gap-8 md:grid-cols-[1fr_auto]">
        <div className="max-w-md">
          <p className="font-display text-4xl uppercase" style={{ color: d.accent }}>
            {d.motto}
          </p>
          <p className="mt-3 text-lg font-semibold">{f.tagline}</p>
          <p className="mt-3" style={{ color: d.muted }}>
            {f.description}
          </p>
          <Notes f={f} d={d} />
        </div>
        <CanImage
          flavor={f}
          priority
          sizes="(max-width: 768px) 50vw, 300px"
          className={`h-[46svh] w-auto justify-self-center md:-mt-40 md:h-[60svh] ${canShadow}`}
        />
      </div>
    </div>
  );
}

function Diagonal({ f, d, index, total }: Props) {
  return (
    <div className="relative min-h-[100svh] overflow-hidden">
      <div className="absolute inset-0 [clip-path:polygon(0_0,62%_0,38%_100%,0_100%)]" style={{ background: d.bg2 }} />
      <div className="relative mx-auto grid min-h-[100svh] max-w-7xl items-center gap-10 px-6 pb-16 pt-32 md:grid-cols-2">
        <div className="flex justify-center">
          <CanImage flavor={f} priority sizes="(max-width: 768px) 60vw, 340px" className={`h-[56svh] w-auto -rotate-[14deg] ${canShadow}`} />
        </div>
        <div>
          <Counter index={index} total={total} d={d} />
          <h1 className="mt-4 font-display text-6xl uppercase italic leading-[0.9] md:text-8xl">{f.name}</h1>
          <p className="mt-4 inline-block -skew-x-12 px-4 py-2 font-display text-2xl uppercase" style={{ background: d.accent, color: d.bg2 }}>
            <span className="inline-block skew-x-12">{d.motto}</span>
          </p>
          <p className="mt-6 text-xl font-semibold">{f.tagline}</p>
          <p className="mt-3 max-w-md" style={{ color: d.muted }}>
            {f.description}
          </p>
          <Notes f={f} d={d} />
        </div>
      </div>
    </div>
  );
}

function Stack({ f, d, index, total }: Props) {
  return (
    <div className="relative mx-auto flex min-h-[100svh] max-w-7xl flex-col items-center px-6 pb-16 pt-32 text-center">
      <Counter index={index} total={total} d={d} />
      <p className="mt-4 font-display text-2xl uppercase tracking-wide" style={{ color: d.accent }}>
        {d.motto}
      </p>
      <h1 className="mt-2 font-display text-5xl uppercase leading-[0.9] md:text-7xl">{f.name}</h1>
      <div className="relative my-10 grid place-items-center">
        <div className="absolute h-[44svh] w-[44svh] rounded-full" style={{ background: d.bg2 }} />
        <div className="absolute h-[34svh] w-[34svh] rounded-full border-4 border-dashed opacity-60" style={{ borderColor: d.accent }} />
        <CanImage flavor={f} priority sizes="(max-width: 768px) 50vw, 280px" className={`relative h-[46svh] w-auto rotate-3 ${canShadow}`} />
      </div>
      <p className="text-xl font-semibold">{f.tagline}</p>
      <p className="mx-auto mt-3 max-w-lg" style={{ color: d.muted }}>
        {f.description}
      </p>
      <div className="flex justify-center">
        <Notes f={f} d={d} />
      </div>
    </div>
  );
}

const layouts = { center: Center, split: Split, poster: Poster, diagonal: Diagonal, stack: Stack };

export default function CanDetail(props: Props) {
  const { d } = props;
  const Layout = layouts[d.layout];
  return (
    <section className="relative overflow-hidden" style={{ background: `radial-gradient(ellipse at 50% 35%, ${d.bg2}, ${d.bg} 70%)`, color: d.fg }}>
      <Pattern name={d.pattern} color={d.layout === "diagonal" ? d.fg : d.accent} />
      <Layout {...props} />
    </section>
  );
}
