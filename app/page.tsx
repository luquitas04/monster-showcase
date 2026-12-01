import Navbar from "@/components/Navbar";
import Hero from "@/features/home/Hero";
import Flavors from "@/features/flavors/Flavors";
import EnergyDive from "@/features/energy/EnergyDive";
import Lineup from "@/features/lineup/Lineup";
import Athletes from "@/features/athletes/Athletes";
import Footer from "@/components/Footer";

const sections = [
  { key: "hero", Component: Hero },
  { key: "sabores", Component: Flavors },
  { key: "lineup", Component: Lineup },
  { key: "energia", Component: EnergyDive },
  { key: "atletas", Component: Athletes },
  { key: "footer", Component: Footer },
];

export default function Home() {
  return (
    <main>
      <Navbar />
      {sections.map(({ key, Component }) => (
        <Component key={key} />
      ))}
    </main>
  );
}
