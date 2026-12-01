import type { Athlete } from "@/content/athletes";

export type ThemePalette = { bg: string; fg: string; muted: string; accent: string; font: string };

export type ThemeDef = { palette: ThemePalette; Hero: (props: { a: Athlete }) => React.JSX.Element };
