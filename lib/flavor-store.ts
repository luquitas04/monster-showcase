"use client";

import { useSyncExternalStore } from "react";
import { flavors, type Flavor } from "@/content/flavors";

let selected = 0;
const listeners = new Set<() => void>();

export function setSelectedFlavor(index: number) {
  const next = ((index % flavors.length) + flavors.length) % flavors.length;
  if (next === selected) return;
  selected = next;
  listeners.forEach((l) => l());
}

function subscribe(l: () => void) {
  listeners.add(l);
  return () => listeners.delete(l);
}

const getIndex = () => selected;
const getServerIndex = () => 0;

export function useSelectedFlavor(): Flavor {
  return flavors[useSyncExternalStore(subscribe, getIndex, getServerIndex)];
}
