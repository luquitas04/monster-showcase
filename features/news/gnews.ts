export type NewsItem = {
  title: string;
  description: string;
  url: string;
  image: string | null;
  publishedAt: string;
  source: string;
};

type GNewsArticle = {
  title?: string;
  description?: string;
  url?: string;
  image?: string | null;
  publishedAt?: string;
  source?: { name?: string };
};

const REVALIDATE_SECONDS = 60 * 60 * 3;
const isHttps = (u: unknown): u is string => typeof u === "string" && /^https:\/\//i.test(u);

export async function getMonsterNews(max = 5): Promise<NewsItem[]> {
  const key = process.env.GNEWS_API_KEY;
  if (!key) return [];

  const params = new URLSearchParams({
    q: '"Monster Energy"',
    lang: "es",
    sortby: "publishedAt",
    max: String(Math.min(10, max)),
    apikey: key,
  });

  try {
    const res = await fetch(`https://gnews.io/api/v4/search?${params}`, {
      next: { revalidate: REVALIDATE_SECONDS },
      signal: AbortSignal.timeout(6000),
    });
    if (!res.ok) {
      console.error(`GNews respondió ${res.status}`);
      return [];
    }
    const data = (await res.json()) as { articles?: GNewsArticle[] };
    return (data.articles ?? [])
      .filter((a) => a.title && isHttps(a.url))
      .slice(0, max)
      .map((a) => ({
        title: a.title!.trim(),
        description: (a.description ?? "").trim(),
        url: a.url!,
        image: isHttps(a.image) ? a.image : null,
        publishedAt: a.publishedAt ?? "",
        source: a.source?.name?.trim() || "Fuente",
      }));
  } catch (err) {
    console.error("No se pudieron leer las noticias de GNews", err);
    return [];
  }
}
