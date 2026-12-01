import Link from "next/link";
import type { Flavor } from "@/content/flavors";
import CanImage from "@/components/CanImage";
import Pattern from "./Pattern";
import { designFor } from "./designs";

export default function LineupCard({ f }: { f: Flavor }) {
  const d = designFor(f.id);
  return (
    <Link
      href={`/lineup/${f.id}`}
      className="group relative flex h-[440px] flex-col items-center justify-between gap-4 overflow-hidden rounded-3xl p-6 outline-none transition-transform duration-500 hover:-translate-y-2 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
      style={{ background: `radial-gradient(ellipse at 50% 30%, ${d.bg2}, ${d.bg} 75%)`, color: d.fg }}
    >
      <Pattern name={d.pattern} color={d.accent} opacity={0.1} />
      <CanImage
        flavor={f}
        sizes="180px"
        className="relative min-h-0 flex-1 w-auto object-contain drop-shadow-[0_25px_30px_rgba(0,0,0,0.45)] transition-transform duration-500 group-hover:-translate-y-3 group-hover:-rotate-6 group-hover:scale-105"
      />
      <div className="relative z-10 w-full text-center">
        <h3 className="font-display text-2xl uppercase">{f.name}</h3>
        <p className="text-xs uppercase tracking-[0.25em]" style={{ color: d.muted }}>
          {f.notes.join(" - ")}
        </p>
        <span
          className="mt-3 inline-block translate-y-2 text-[10px] font-bold uppercase tracking-[0.3em] opacity-0 transition duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100"
          style={{ color: d.accent }}
        >
          Ver lata
        </span>
      </div>
    </Link>
  );
}
