import Image from "next/image";
import type { Athlete } from "@/content/athletes";

export function Photo({ a, className, sizes, priority }: { a: Athlete; className?: string; sizes: string; priority?: boolean }) {
  return (
    <Image
      src={a.image.src}
                  placeholder={a.image.blur ? "blur" : "empty"}
                  blurDataURL={a.image.blur}
      alt={`${a.name}, ${a.discipline}`}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className ?? ""}`}
      style={{ objectPosition: a.image.position ?? "50% 50%" }}
    />
  );
}

export function WebsiteLink({ a, className }: { a: Athlete; className: string }) {
  if (!a.website) return null;
  return (
    <a href={a.website} target="_blank" rel="noopener noreferrer" className={className}>
      Web oficial <span aria-hidden>↗</span>
      <span className="sr-only"> de {a.name} (se abre en otra pestaña)</span>
    </a>
  );
}
