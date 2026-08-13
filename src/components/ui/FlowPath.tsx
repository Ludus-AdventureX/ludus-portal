import clsx from "clsx";

/**
 * The site's core visual asset: a 1px gray dashed edge that flows slowly.
 * `dot` adds one tiny solid particle traveling the path (evidence propagation).
 * `staticEdge` = never animated (used only at the human-signoff terminal).
 */
export function FlowPath({
  d,
  slow = false,
  dot = false,
  dotDuration = 9,
  dotBegin = 0,
  staticEdge = false,
  className,
}: {
  d: string;
  slow?: boolean;
  dot?: boolean;
  dotDuration?: number;
  dotBegin?: number;
  staticEdge?: boolean;
  className?: string;
}) {
  return (
    <>
      <path
        d={d}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.1}
        className={clsx(!staticEdge && "flow-edge", slow && "flow-edge--slow", className)}
        strokeDasharray={staticEdge ? "5 7" : undefined}
      />
      {dot && (
        <circle r={2.2} fill="currentColor" className="motion-safe:opacity-90">
          <animateMotion
            dur={`${dotDuration}s`}
            begin={`${dotBegin}s`}
            repeatCount="indefinite"
            path={d}
          />
        </circle>
      )}
    </>
  );
}
