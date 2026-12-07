import type { ReactNode } from "react";
import { TbAntennaBars5, TbBattery3, TbWifi } from "react-icons/tb";
import { cn } from "@/lib/cn";

type PhoneFrameProps = { children: ReactNode; label: string; className?: string };

/** Fixed-size phone shell. The screen area is a flex column; children fill the space below the status bar. */
export function PhoneFrame({ children, label, className }: PhoneFrameProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className={cn(
        "relative w-[300px] max-w-full aspect-[9/19] rounded-phone bg-ink p-2.5 shadow-phone",
        className,
      )}
    >
      {/* side buttons */}
      <span aria-hidden className="absolute -left-[3px] top-[18%] h-8 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute -left-[3px] top-[27%] h-12 w-[3px] rounded-l bg-ink" />
      <span aria-hidden className="absolute -right-[3px] top-[24%] h-16 w-[3px] rounded-r bg-ink" />

      <div className="relative flex h-full flex-col overflow-hidden rounded-[32px] bg-card">
        {/* status bar + dynamic island */}
        <div
          aria-hidden
          className="relative flex h-9 shrink-0 items-center justify-between px-6 text-[11px] font-bold text-ink"
        >
          <span className="tabular-nums">9:41</span>
          <span className="absolute left-1/2 top-2 h-[22px] w-[84px] -translate-x-1/2 rounded-full bg-ink" />
          <span className="flex items-center gap-1">
            <TbAntennaBars5 className="h-3.5 w-3.5" />
            <TbWifi className="h-3.5 w-3.5" />
            <TbBattery3 className="h-4 w-4" />
          </span>
        </div>
        <div className="relative flex min-h-0 flex-1 flex-col">{children}</div>
        {/* home indicator */}
        <span
          aria-hidden
          className="pointer-events-none absolute bottom-1.5 left-1/2 z-10 h-1 w-24 -translate-x-1/2 rounded-full bg-ink/80"
        />
      </div>
    </div>
  );
}
