import { getMonsterNews } from "./gnews";

const dateFmt = new Intl.DateTimeFormat("es-AR", {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "America/Argentina/Buenos_Aires",
});

const formatDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? "" : dateFmt.format(d);
};

export default async function Press() {
  const news = await getMonsterNews(3);
  if (news.length === 0) return null;

  return (
    <section aria-labelledby="prensa-titulo" className="border-t border-white/10 bg-black px-6 py-14">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8 flex items-baseline justify-between gap-4">
          <h2 id="prensa-titulo" className="font-display text-3xl uppercase md:text-4xl">
            En la <span className="text-[var(--accent)]">prensa</span>
          </h2>
          <a
            href="https://gnews.io"
            target="_blank"
            rel="noopener noreferrer"
            className="text-[10px] uppercase tracking-[0.3em] text-white/40 transition hover:text-[var(--accent)]"
          >
            vía GNews
          </a>
        </div>
        <ol className="grid gap-6 md:grid-cols-3">
          {news.map((n) => (
            <li key={n.url}>
              <a
                href={n.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
              >
                <div className="aspect-[16/9] overflow-hidden bg-white/5">
                  {n.image && (
                    <img
                      src={n.image}
                      alt=""
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  )}
                </div>
                <p className="mt-4 text-[11px] uppercase tracking-[0.25em] text-white/45">
                  {n.source}
                  {formatDate(n.publishedAt) && (
                    <>
                      {" "}
                      · <time dateTime={n.publishedAt}>{formatDate(n.publishedAt)}</time>
                    </>
                  )}
                </p>
                <h3 className="mt-2 line-clamp-2 font-semibold leading-snug transition group-hover:text-[var(--accent)]">
                  {n.title}
                </h3>
                {n.description && <p className="mt-2 line-clamp-2 text-sm text-white/60">{n.description}</p>}
              </a>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
