import HeroBanner from "@/features/athletes/HeroBanner";
import Press from "@/features/news/Press";
import { athletes } from "@/content/athletes";

export default function Hero() {
  return (
    <>
      <HeroBanner slides={athletes.filter((a) => a.featured)} />
      <Press />
    </>
  );
}
