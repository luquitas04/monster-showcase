import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PageFade from "@/components/PageFade";
import CanDetail from "@/features/lineup/CanDetail";
import CanImage from "@/features/lineup/CanImage";
import { designFor } from "@/features/lineup/designs";
import { flavorById, flavors } from "@/content/flavors";

type Props = { params: Promise<{ id: string }> };

export function generateStaticParams() {
  return flavors.map((f) => ({ id: f.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const f = flavorById((await params).id);
  if (!f) return {};
  return { title: `${f.name} — Lineup Monster`, description: f.tagline };
}

export default async function CanPage({ params }: Props) {
  const f = flavorById((await params).id);
  if (!f) notFound();

  const d = designFor(f.id);
  const index = flavors.indexOf(f);
  const prev = flavors[(index - 1 + flavors.length) % flavors.length];
  const next = flavors[(index + 1) % flavors.length];

  return (
    <main className="bg-black">
      <Navbar />
      <PageFade>
        <CanDetail f={f} d={d} index={index} total={flavors.length} />
      </PageFade>

      <nav aria-label="Otras latas" className="border-t border-white/10 bg-black px-6 py-14">
        <div className="mx-auto grid max-w-7xl items-center gap-8 md:grid-cols-3">
          <Link href={`/lineup/${prev.id}`} className="group flex items-center gap-4">
            <CanImage flavor={prev} sizes="60px" className="h-24 w-auto transition-transform group-hover:-rotate-6" />
            <span>
              <span className="block text-xs uppercase tracking-[0.25em] text-white/50">Anterior</span>
              <span className="font-display text-2xl uppercase transition group-hover:text-[var(--accent)]">{prev.name}</span>
            </span>
          </Link>
          <Link
            href="/lineup"
            className="justify-self-center text-xs font-bold uppercase tracking-[0.25em] text-white/60 transition hover:text-[var(--accent)]"
          >
            Ver todo el lineup
          </Link>
          <Link href={`/lineup/${next.id}`} className="group flex items-center justify-end gap-4 text-right">
            <span>
              <span className="block text-xs uppercase tracking-[0.25em] text-white/50">Siguiente</span>
              <span className="font-display text-2xl uppercase transition group-hover:text-[var(--accent)]">{next.name}</span>
            </span>
            <CanImage flavor={next} sizes="60px" className="h-24 w-auto transition-transform group-hover:rotate-6" />
          </Link>
        </div>
      </nav>
      <Footer />
    </main>
  );
}
