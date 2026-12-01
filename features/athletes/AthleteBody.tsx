import type { Athlete } from "@/content/athletes";

export default function AthleteBody({ a }: { a: Athlete }) {
  return (
    <section className="px-6 py-20">
      <div className="mx-auto grid max-w-7xl gap-14 lg:grid-cols-[1.3fr_1fr]">
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--ath-accent)]">Sobre {a.name.split(" ")[0]}</h2>
          <div className="mt-6 space-y-5 text-lg leading-relaxed">
            {a.bio.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.3em] text-[var(--ath-accent)]">Datos</h2>
          <dl className="mt-6 divide-y divide-current/10 border-y border-current/10">
            {a.stats.map((s) => (
              <div key={s.label} className="flex items-baseline justify-between gap-6 py-4">
                <dt className="text-xs uppercase tracking-[0.2em] text-[var(--ath-muted)]">{s.label}</dt>
                <dd className="text-right font-semibold">{s.value}</dd>
              </div>
            ))}
          </dl>
          {a.credit && (
            <p className="mt-6 text-[10px] uppercase tracking-[0.2em] text-[var(--ath-muted)]">
              Foto:{" "}
              <a href={a.credit.source} target="_blank" rel="noopener noreferrer" className="underline">
                {a.credit.author}
              </a>{" "}
              ·{" "}
              <a href={a.credit.licenseUrl} target="_blank" rel="noopener noreferrer" className="underline">
                {a.credit.license}
              </a>
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
