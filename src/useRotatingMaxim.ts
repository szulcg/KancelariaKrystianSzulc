import { useEffect, useState } from "react";
import { MAXIMS } from "./content";

/**
 * Returns the current legal maxim and advances through the list.
 * The interval is cleared when the component unmounts.
 */
export function useRotatingMaxim(intervalMs: number): string {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (MAXIMS.length < 2 || intervalMs < 1000) {
      return;
    }
    const timerId = window.setInterval(() => {
      setIndex((current) => {
        const next = current + 1;
        return next >= MAXIMS.length ? 0 : next;
      });
    }, intervalMs);
    return () => {
      window.clearInterval(timerId);
    };
  }, [intervalMs]);

  const current = MAXIMS[index];
  return current ?? "";
}
