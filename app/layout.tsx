import type { Metadata } from "next";
import "@fontsource/anton";
import "@fontsource-variable/inter";
import "./globals.css";
import SmoothScroll from "@/components/SmoothScroll";

export const metadata: Metadata = {
  title: "Monster Energy — Fan Concept",
  description: "Concepto de landing para latas de energía. Proyecto de portfolio, no afiliado a la marca.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="noise antialiased">
        <SmoothScroll>{children}</SmoothScroll>
      </body>
    </html>
  );
}
