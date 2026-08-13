import { useEffect, useRef, useState } from "react";
import clsx from "clsx";
import { Section } from "./ui/Section";
import { Reveal } from "./ui/Reveal";
import { useReveal } from "../hooks/useReveal";
import { fragileConditions, simulation } from "../data/case";

const pct = (v: number) =>
  ((v - simulation.min) / (simulation.max - simulation.min)) * 100;

export function Simulation() {
  const { ref, revealed } = useReveal<HTMLDivElement>(0.4);
  const [value, setValue] = useState(simulation.current);
  const [cycleDone, setCycleDone] = useState(false);
  const timers = useRef<number[]>([]);

  const flipped = value >= simulation.flipPoint;

  useEffect(() => {
    if (!revealed) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCycleDone(true);
      return;
    }
    let raf = 0;
    const animate = (from: number, to: number, duration: number, onDone: () => void) => {
      const t0 = performance.now();
      const tick = (t: number) => {
        const p = Math.min(1, (t - t0) / duration);
        const eased = 1 - Math.pow(1 - p, 2);
        setValue(Math.round(from + (to - from) * eased));
        if (p < 1) raf = requestAnimationFrame(tick);
        else onDone();
      };
      raf = requestAnimationFrame(tick);
    };
    // one demonstrative cycle: 90 → 117 (flip), hold, return to 90, stop
    animate(simulation.current, simulation.flipPoint, 2200, () => {
      const hold = window.setTimeout(() => {
        animate(simulation.flipPoint, simulation.current, 600, () => setCycleDone(true));
      }, 2400);
      timers.current.push(hold);
    });
    return () => {
      cancelAnimationFrame(raf);
      timers.current.forEach(clearTimeout);
    };
  }, [revealed]);

  return (
    <Section
      id="simulation"
      eyebrow="Causal Simulation"
      stage="04"
      title="Every recommendation is conditional."
      lede="Recommendations carry the conditions they depend on. Cross a threshold, and the answer changes."
    >
      <div>
        {/* fragile conditions — GUI StressTest rows */}
        <Reveal>
          <div className="eyebrow">Fragile Conditions</div>
          <div className="mt-3">
            {fragileConditions.map((f) => (
              <div
                key={f.label}
                className="flex items-baseline justify-between gap-4 border-t border-[var(--ludus-border)] py-5 text-[16px]"
              >
                <span className="text-[var(--ludus-ink-2)]">{f.label}</span>
                <span className="font-mono-ludus text-[12px]">
                  {f.current}{" "}
                  <span className="text-[var(--ludus-ink-3)]">→ FLIP AT</span>{" "}
                  <b>{f.flip}</b>
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        {/* flip-point visualization */}
        <div ref={ref} className="mt-14">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <span className="font-title text-[96px] leading-none tracking-[-0.03em] md:text-[128px]">
                117
              </span>
              <div className="pb-3 text-right">
                <div className="eyebrow">Recommendation Flip Point</div>
                <div className="mt-1 font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                  {simulation.variable.toUpperCase()} · {simulation.unit.toUpperCase()}
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="relative mt-10">
              {/* track */}
              <div className="h-px w-full bg-[var(--ludus-ink-3)]" />
              {/* flip tick */}
              <div
                className="absolute -top-1.5 h-4 w-px bg-[var(--ludus-danger)]"
                style={{ left: `${pct(simulation.flipPoint)}%` }}
                aria-hidden
              />
              {/* playhead */}
              <div
                className="absolute -top-[3px] h-[7px] w-[7px] bg-[var(--ludus-ink)]"
                style={{ left: `calc(${pct(value)}% - 3px)` }}
                aria-hidden
              />
              {/* scale labels */}
              <div className="mt-2 flex justify-between font-mono-ludus text-[11px] text-[var(--ludus-ink-3)]">
                <span>{simulation.min}</span>
                <span className="text-[var(--ludus-danger)]">
                  DECISION FLIPS AT ≈ {simulation.flipPoint} DAYS
                </span>
                <span>{simulation.max}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="mt-8 flex flex-wrap items-baseline justify-between gap-4 border-t border-[var(--ludus-border)] pt-6">
              <p className="font-mono-ludus text-[12px] text-[var(--ludus-ink-2)]">
                {simulation.variable.toUpperCase()}{" "}
                <span className="text-[var(--ludus-ink)]">{value}d</span>
                <span className="text-[var(--ludus-ink-3)]">
                  {cycleDone ? " · CURRENT" : ""}
                </span>
              </p>
              <p className="text-[17px]">
                Recommendation:{" "}
                <b
                  className={clsx(
                    "transition-colors duration-300",
                    flipped ? "text-[var(--ludus-danger)]" : "text-[var(--ludus-accent-ink)]",
                  )}
                >
                  {flipped ? simulation.flippedVerdict : simulation.baseVerdict}
                </b>
              </p>
              <p
                className={clsx(
                  "font-mono-ludus text-[11px] text-[var(--ludus-danger)] transition-opacity duration-300",
                  flipped ? "opacity-100" : "opacity-0",
                )}
                aria-hidden={!flipped}
              >
                CONDITION {simulation.conditionId} CROSSED
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
