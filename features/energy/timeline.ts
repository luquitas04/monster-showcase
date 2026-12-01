export const TRIGGER_ID = "historia";
export const RUNWAY = 2200;

export const WORDS = ["DESATÁ", "TU", "ENERGÍA"];

export const ENTRY_END = 0.4;
export const WORD_START = 0.2;
export const WORD_STAGGER = 0.6;
export const WORD_DURATION = 1;
export const WORD_HOLD: [number, number] = [0.4, 0.6];
export const EXIT_DURATION = 0.5;
export const CLOSING_DURATION = 0.6;

export function timeline(n: number) {
  const lastWordEnd = WORD_START + (n - 1) * WORD_STAGGER + WORD_DURATION;
  const exitStart = lastWordEnd - 0.2;
  const exitEnd = exitStart + EXIT_DURATION;
  const total = exitEnd + CLOSING_DURATION;
  return { exitStart, exitEnd, total, handoffStart: exitEnd / total };
}

export const TL = timeline(WORDS.length);

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

export function progressFor(el: HTMLElement) {
  const vh = window.innerHeight;
  const top = el.getBoundingClientRect().top;
  return clamp01((vh - top) / Math.max(1, el.offsetHeight));
}
