"use client";

import Image from "next/image";
import type { Flavor } from "@/content/flavors";

type Props = {
  flavor: Flavor;
  className?: string;
  priority?: boolean;
};

export default function Can({ flavor, className, priority }: Props) {
  const { src, width, height } = flavor.image;
  return (
    <Image
      src={src}
      width={width}
      height={height}
      alt={`Lata de Monster Energy ${flavor.name}`}
      className={className}
      priority={priority}
      draggable={false}
      sizes="(max-width: 768px) 50vw, 30vw"
    />
  );
}
