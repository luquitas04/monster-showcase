import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LineupCard from "@/features/lineup/LineupCard";
import { flavors } from "@/content/flavors";

export const metadata: Metadata = {
  title: "Lineup — Monster Energy",
  description: "Todas las latas de Monster Energy. Elegí una para conocerla.",
};

export default function LineupPage() {
  return (
    <main className="bg-black">
      <Navbar />
      <section className="mx-auto max-w-7xl px-6 pb-32 pt-40">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">{flavors.length} latas</p>
            <h1 className="mt-3 font-display text-7xl uppercase leading-none md:text-9xl">
              El <span className="text-[var(--accent)]">lineup</span>
            </h1>
          </div>
          <p className="max-w-xs text-white/60">Todas las Monster en un solo lugar. Hacé clic en una lata para ver su ficha.</p>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-5">
          {flavors.map((f) => (
            <LineupCard key={f.id} f={f} />
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}
