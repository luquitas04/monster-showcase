export type Layout = "center" | "split" | "poster" | "diagonal" | "stack";
export type Pattern = "claws" | "filigree" | "picado" | "waves" | "diamonds" | "dots" | "bubbles" | "rays" | "sparks" | "checker";

export type CanDesign = {
  layout: Layout;
  pattern: Pattern;
  bg: string;
  bg2: string;
  fg: string;
  muted: string;
  accent: string;
  motto: string;
};

export const designs: Record<string, CanDesign> = {
  original: {
    layout: "center",
    pattern: "claws",
    bg: "#050805",
    bg2: "#0f2a06",
    fg: "#ffffff",
    muted: "rgba(255,255,255,0.65)",
    accent: "#7CFF00",
    motto: "Unleash the beast",
  },
  ultra: {
    layout: "split",
    pattern: "filigree",
    bg: "#f4f6f8",
    bg2: "#dfe9ef",
    fg: "#121417",
    muted: "rgba(18,20,23,0.6)",
    accent: "#3bb8e6",
    motto: "Zero sugar. Pure white.",
  },
  mango: {
    layout: "poster",
    pattern: "picado",
    bg: "#0a8fa0",
    bg2: "#06525d",
    fg: "#ffffff",
    muted: "rgba(255,255,255,0.78)",
    accent: "#ffb703",
    motto: "Viva la fiesta",
  },
  pipeline: {
    layout: "diagonal",
    pattern: "waves",
    bg: "#ff4fa3",
    bg2: "#c2186b",
    fg: "#ffffff",
    muted: "rgba(255,255,255,0.8)",
    accent: "#ffd166",
    motto: "Surf the punch",
  },
  pineapple: {
    layout: "split",
    pattern: "diamonds",
    bg: "#0a0a08",
    bg2: "#1d1803",
    fg: "#f5f0dc",
    muted: "rgba(245,240,220,0.62)",
    accent: "#ffd60a",
    motto: "Reserve",
  },
  peachy: {
    layout: "center",
    pattern: "dots",
    bg: "#fbe3d4",
    bg2: "#f6c3a8",
    fg: "#3a1a0e",
    muted: "rgba(58,26,14,0.65)",
    accent: "#e2703a",
    motto: "Peachy keen",
  },
  strawberry: {
    layout: "stack",
    pattern: "bubbles",
    bg: "#fde6f0",
    bg2: "#f2a7c3",
    fg: "#4a0f29",
    muted: "rgba(74,15,41,0.65)",
    accent: "#e83e8c",
    motto: "Sweet dreams",
  },
  sunrise: {
    layout: "poster",
    pattern: "rays",
    bg: "#ff8a1f",
    bg2: "#e8430c",
    fg: "#1f0b00",
    muted: "rgba(31,11,0,0.7)",
    accent: "#fff1c2",
    motto: "Rise and shine",
  },
  watermelon: {
    layout: "diagonal",
    pattern: "sparks",
    bg: "#d7263d",
    bg2: "#7a0d1e",
    fg: "#ffffff",
    muted: "rgba(255,255,255,0.78)",
    accent: "#7ee081",
    motto: "Summer fireworks",
  },
  vr46: {
    layout: "split",
    pattern: "checker",
    bg: "#f2e600",
    bg2: "#d9cc00",
    fg: "#0a0a0a",
    muted: "rgba(10,10,10,0.68)",
    accent: "#0a0a0a",
    motto: "The Doctor",
  },
};

export const designFor = (id: string): CanDesign => designs[id] ?? designs.original;
