"use client";

import { useSyncExternalStore } from "react";

const subscribe = (tick: () => void) => {
  const id = setInterval(tick, 1000);
  return () => clearInterval(id);
};

// Whole seconds, so the snapshot stays stable within a second.
const nowSeconds = () => Math.floor(Date.now() / 1000);

/** Current time in seconds, updated every second; null during server render. */
export function useNowSeconds() {
  return useSyncExternalStore(subscribe, nowSeconds, () => null);
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Time left until the end of today (local time). Deals and the flash sale reset
 * at midnight until real sale windows come from the backend.
 */
export function useCountdownToMidnight() {
  const now = useNowSeconds();
  if (now === null) return { h: "--", m: "--", s: "--", text: "--:--:--" };
  const end = new Date(now * 1000);
  end.setHours(24, 0, 0, 0);
  const left = Math.max(0, Math.floor(end.getTime() / 1000) - now);
  const h = pad(Math.floor(left / 3600));
  const m = pad(Math.floor(left / 60) % 60);
  const s = pad(left % 60);
  return { h, m, s, text: `${h}:${m}:${s}` };
}
