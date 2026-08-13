import { useEffect, useRef, useState } from "react";

/**
 * Ticks from 0 (or `from`) to `end` once `started` is true.
 * rAF-driven, easeOut. Freezes at `end` under reduced motion.
 */
export function CountUp({
  end,
  from = 0,
  started,
  duration = 900,
  className,
}: {
  end: number;
  from?: number;
  started: boolean;
  duration?: number;
  className?: string;
}) {
  const [value, setValue] = useState(from);
  const rafRef = useRef(0);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setValue(end);
      return;
    }
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, (t - t0) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setValue(Math.round(from + (end - from) * eased));
      if (p < 1) rafRef.current = requestAnimationFrame(tick);
    };
    rafRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafRef.current);
  }, [started, end, from, duration]);

  return <span className={className}>{value}</span>;
}
