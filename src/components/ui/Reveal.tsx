import type { ReactNode } from "react";
import clsx from "clsx";
import { useReveal } from "../../hooks/useReveal";

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  /** stagger in ms, applied as animation-delay */
  delay?: number;
}) {
  const { ref, revealed } = useReveal<HTMLDivElement>();
  return (
    <div
      ref={ref}
      className={clsx("reveal", revealed && "is-revealed", className)}
      style={delay ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
