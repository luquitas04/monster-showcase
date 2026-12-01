import Image from "next/image";
import type { Flavor } from "@/content/flavors";

export default function CanImage({
  flavor,
  className,
  sizes,
  priority,
}: {
  flavor: Flavor;
  className?: string;
  sizes: string;
  priority?: boolean;
}) {
  const img = flavor.cutout ?? flavor.image;
  return (
    <Image
      src={img.src}
      width={img.width}
      height={img.height}
      alt={`Lata de Monster Energy ${flavor.name}`}
      sizes={sizes}
      priority={priority}
      draggable={false}
      className={className}
    />
  );
}
