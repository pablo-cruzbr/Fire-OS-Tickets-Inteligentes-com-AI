import { useId, type JSX } from "react";
import { cn } from "@/lib/cn";

/** Stripe rows (y offsets) for the barber-pole mark: 3px bands at a 7px pitch. */
const STRIPES = Array.from({ length: 9 }, (_, i) => -11 + i * 7);

export function Logo({
  className,
  withWordmark = true,
  tone = "ink",
}: {
  className?: string;
  withWordmark?: boolean;
  tone?: "ink" | "papel";
}): JSX.Element {
  const clipId = `pole-${useId().replace(/[^a-zA-Z0-9_-]/g, "")}`;
  return (
    <span className={cn("inline-flex items-center gap-2.5", tone === "papel" ? "text-papel" : "text-ink", className)}>
      <svg viewBox="0 0 34 34" className="h-8 w-8 shrink-0" aria-hidden="true" focusable="false">
        <defs>
          <clipPath id={clipId}>
            <rect x="11" y="3" width="12" height="28" rx="6" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect x="11" y="3" width="12" height="28" fill="#fffdf9" />
          <g transform="rotate(-35 17 17)">
            {STRIPES.map((y, i) => (
              <rect key={y} x="-8" y={y} width="50" height="3" fill={i % 2 === 0 ? "#d62828" : "#1f6f8b"} />
            ))}
          </g>
        </g>
        <rect x="11" y="3" width="12" height="28" rx="6" fill="none" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {withWordmark ? <span className="font-display text-[1.375rem] leading-none">Cortaí</span> : null}
    </span>
  );
}
