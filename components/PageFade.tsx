"use client";

import { useEffect, useRef, useState } from "react";
import { isClientNavigation } from "@/lib/navigation";

export default function PageFade({
  children,
  className = "",
  style,
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [fade] = useState(isClientNavigation);
  const [visible, setVisible] = useState(!fade);

  useEffect(() => {
    if (!fade) return;
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setVisible(true);
      return;
    }
    let cancelled = false;
    const images = [...el.querySelectorAll("img")].slice(0, 3);
    const decoded = Promise.all(images.map((img) => img.decode().catch(() => undefined)));
    const timeout = new Promise((r) => setTimeout(r, 350));
    Promise.race([decoded, timeout]).then(() => {
      requestAnimationFrame(() =>
        requestAnimationFrame(() => {
          if (!cancelled) setVisible(true);
        }),
      );
    });
    return () => {
      cancelled = true;
    };
  }, [fade]);

  return (
    <div ref={ref} data-visible={visible} className={`page-fade ${className}`} style={style}>
      {children}
    </div>
  );
}
