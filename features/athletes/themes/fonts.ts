import { Archivo, Bricolage_Grotesque, Caveat, Oswald } from "next/font/google";

export const bricolage = Bricolage_Grotesque({ subsets: ["latin"], weight: ["400", "700", "800"], display: "swap", preload: false });
export const archivo = Archivo({ subsets: ["latin"], weight: ["400", "600", "800", "900"], display: "swap", preload: false });
export const oswald = Oswald({ subsets: ["latin"], weight: ["400", "600", "700"], display: "swap", preload: false });
export const caveat = Caveat({ subsets: ["latin"], weight: ["700"], display: "swap", variable: "--font-hand", preload: false });
