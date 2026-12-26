"use client";

import { useCallback, useSyncExternalStore } from "react";

const EVENT = "best-score-change";

function subscribe(callback) {
  window.addEventListener(EVENT, callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener(EVENT, callback);
    window.removeEventListener("storage", callback);
  };
}

function read(key) {
  try {
    const value = localStorage.getItem(key);
    return value === null ? null : Number(value);
  } catch {
    return null;
  }
}

// En iyi skoru tarayıcıda saklar. lowerIsBetter: hamle sayılan oyunlar için.
export function useBestScore(game, { lowerIsBetter = false } = {}) {
  const key = `best:${game}`;
  const best = useSyncExternalStore(subscribe, () => read(key), () => null);

  const submit = useCallback(
    (score) => {
      const current = read(key);
      if (current !== null && (lowerIsBetter ? score >= current : score <= current)) return;
      try {
        localStorage.setItem(key, String(score));
        window.dispatchEvent(new Event(EVENT));
      } catch {
        // Depolama kapalıysa skor saklanmaz, oyun yine çalışır
      }
    },
    [key, lowerIsBetter],
  );

  return [best, submit];
}
