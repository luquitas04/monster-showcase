import { norris } from "./norris";
import { piastri } from "./piastri";
import { rossi } from "./rossi";
import { quartararo } from "./quartararo";
import { hall } from "./hall";
import { crosby } from "./crosby";
import { pereira } from "./pereira";
import { defaultTheme } from "./default";
import type { AthleteTheme } from "@/content/athletes";
import type { ThemeDef } from "./types";

const themes: Record<AthleteTheme, ThemeDef> = { norris, piastri, rossi, quartararo, hall, crosby, pereira, default: defaultTheme };

export const themeFor = (theme: AthleteTheme): ThemeDef => themes[theme] ?? themes.default;
