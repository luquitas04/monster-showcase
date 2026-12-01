import Link from "next/link";
import { flavors } from "@/content/flavors";
import LineupCard from "./LineupCard";

export default function Lineup() {
  return (
    <section id="lineup" className="mx-auto max-w-7xl px-6 py-32">
      <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
        <h2 className="font-display text-6xl uppercase leading-none md:text-8xl">
          El <span className="text-[var(--accent)]">lineup</span>
        </h2>
        <div className="max-w-xs">
          <p className="text-white/60">Cada lata tiene su propia personalidad. Elegí una para conocerla.</p>
          <Link
            href="/lineup"
            className="mt-4 inline-block text-xs font-bold uppercase tracking-[0.25em] text-[var(--accent)] transition hover:text-white"
          >
            Ver todo el lineup
          </Link>
        </div>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {flavors.map((f) => (
          <LineupCard key={f.id} f={f} />
        ))}
      </div>
    </section>
  );
}
