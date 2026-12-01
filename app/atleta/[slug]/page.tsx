import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageFade from "@/components/PageFade";
import AthleteBody from "@/features/athletes/AthleteBody";
import NextAthlete from "@/features/athletes/NextAthlete";
import { themeFor } from "@/features/athletes/themes";
import { athleteBySlug, athletes } from "@/content/athletes";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return athletes.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = athleteBySlug((await params).slug);
  if (!a) return {};
  return { title: `${a.name} — Team Monster`, description: a.summary };
}

export default async function AthletePage({ params }: Props) {
  const a = athleteBySlug((await params).slug);
  if (!a) notFound();

  const { palette: t, Hero } = themeFor(a.theme);
  const next = athletes[(athletes.indexOf(a) + 1) % athletes.length];

  return (
    <main className="bg-black">
      <Navbar />
      <PageFade
        className={t.font}
        style={
          {
            "--ath-bg": t.bg,
            "--ath-fg": t.fg,
            "--ath-muted": t.muted,
            "--ath-accent": t.accent,
            background: "var(--ath-bg)",
            color: "var(--ath-fg)",
          } as React.CSSProperties
        }
      >
        <Hero a={a} />
        <AthleteBody a={a} />
        <NextAthlete next={next} />
      </PageFade>
      <Footer />
    </main>
  );
}
