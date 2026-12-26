import { Fragment, useEffect, useMemo, useRef, useState } from "react";

const CHAR_DELAY = 24;

/**
 * Typewriter heading: characters pop in sequentially (~22ms apart) once
 * the element scrolls into view. `\n` renders as a line break. Freezes
 * to fully-typed under prefers-reduced-motion.
 */
export function Typewriter({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [started, setStarted] = useState(false);
  const [reduced] = useState(
    () =>
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches,
  );

  useEffect(() => {
    if (reduced) {
      setStarted(true);
      return;
    }
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) {
            setStarted(true);
            io.disconnect();
          }
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [reduced]);

  const lines = useMemo(() => {
    let gi = 0;
    return text.split("\n").map((line) => ({
      words: line.split(" ").map((word) => ({
        chars: [...word].map((ch) => ({ ch, delay: gi++ * CHAR_DELAY })),
      })),
    }));
  }, [text]);

  const shown = started || reduced;

  return (
    <span ref={ref} className={className}>
      {lines.map((line, li) => (
        <span key={li} className="block">
          {line.words.map((w, wi) => (
            <Fragment key={wi}>
              {wi > 0 && " "}
              <span className="inline-block whitespace-nowrap">
                {w.chars.map((c, ci) => (
                  <span
                    key={ci}
                    className="inline-block"
                    style={{
                      opacity: shown ? 1 : 0,
                      transition: `opacity 0ms linear ${shown ? c.delay : 0}ms`,
                    }}
                  >
                    {c.ch}
                  </span>
                ))}
              </span>
            </Fragment>
          ))}
        </span>
      ))}
    </span>
  );
}
