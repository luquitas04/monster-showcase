import Link from "next/link";
import type { Athlete } from "@/content/athletes";

export default function NextAthlete({ next }: { next: Athlete }) {
  return (
    <section className="border-t border-current/10 px-6 py-16">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-6">
        <Link href="/#atletas" className="text-xs font-bold uppercase tracking-[0.25em] text-[var(--ath-muted)] transition hover:text-[var(--ath-accent)]">
          ← Team Monster
        </Link>
        <Link href={`/atleta/${next.slug}`} className="group text-right">
          <span className="block text-xs uppercase tracking-[0.25em] text-[var(--ath-muted)]">Siguiente atleta</span>
          <span className="mt-1 block font-display text-4xl uppercase transition group-hover:text-[var(--ath-accent)] md:text-5xl">
            {next.name} →
          </span>
        </Link>
      </div>
    </section>
  );
}
