import type { JSX } from "react";
import { TbClock, TbLock, TbScissors } from "react-icons/tb";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import { clientScreen as s } from "../content";

/** Static client booking page (opened from the shop's link). Children of PhoneFrame. No hooks. */
export function ClientBookingScreen(): JSX.Element {
  return (
    <div className="flex h-full flex-col bg-card text-body">
      <div className="bg-madeira px-4 pb-3 pt-2 text-papel">
        <p className="font-display text-[19px] leading-tight">{s.shopName}</p>
        <p className="text-[11px] font-semibold text-ambar">{s.note}</p>
        <div aria-hidden className="mt-2.5 grid grid-cols-4 gap-1">
          {[0, 1, 2, 3].map((i) => (
            <span key={i} className={cn("h-1 rounded-full", i < 3 ? "bg-ambar" : "bg-papel/20")} />
          ))}
        </div>
      </div>

      <div className="flex min-h-0 flex-1 flex-col gap-3 overflow-hidden px-4 pb-6 pt-3">
        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">{s.serviceLabel}</p>
          <div className="mt-1 flex items-center gap-2.5 rounded-[12px] bg-papel px-2.5 py-2 ring-1 ring-couro/30">
            <TbScissors aria-hidden className="h-4 w-4 text-couro" />
            <span className="flex-1 text-[13px] font-bold text-ink">{s.service.name}</span>
            <span className="flex items-center gap-1 text-[11px] text-muted">
              <TbClock aria-hidden className="h-3 w-3" />
              {s.service.duration}
            </span>
            <span className="text-[12px] font-bold text-ink">{formatBRL(s.service.price)}</span>
          </div>
        </div>

        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">{s.barberLabel}</p>
          <ul className="mt-1 grid grid-cols-3 gap-1.5">
            {s.barbers.map((b) => (
              <li
                key={b.initials}
                className={cn(
                  "flex flex-col items-center gap-1 rounded-[12px] py-2 text-[11px] font-bold",
                  b.selected ? "bg-ink text-papel" : "bg-papel text-body ring-1 ring-line",
                )}
              >
                <span
                  aria-hidden
                  className={cn(
                    "grid h-7 w-7 place-items-center rounded-full text-[10px]",
                    b.selected ? "bg-ambar text-ink" : "bg-couro-50 text-couro",
                  )}
                >
                  {b.initials}
                </span>
                {b.name}
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10.5px] font-bold uppercase tracking-[0.1em] text-muted">{s.timeLabel}</p>
          <ul className="mt-1 grid grid-cols-3 gap-1.5">
            {s.times.map((t) => (
              <li
                key={t.time}
                className={cn(
                  "rounded-[9px] py-1.5 text-center text-[12px] font-bold tabular-nums",
                  "selected" in t && t.selected
                    ? "bg-couro text-card"
                    : t.available
                      ? "bg-papel text-ink ring-1 ring-line"
                      : "text-muted/70 line-through",
                )}
              >
                {t.time}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col gap-1.5">
          {[
            [s.nameLabel, s.name],
            [s.phoneLabel, s.phone],
          ].map(([label, value]) => (
            <div key={label} className="rounded-[10px] bg-papel px-2.5 py-1.5 ring-1 ring-line">
              <p className="text-[10px] font-semibold text-muted">{label}</p>
              <p className="text-[12.5px] font-bold text-ink">{value}</p>
            </div>
          ))}
        </div>

        <span className="flex h-10 items-center justify-center rounded-btn bg-couro text-[13px] font-bold text-card">
          {s.submit}
        </span>
        <p className="-mt-1 flex items-center justify-center gap-1 text-[10.5px] font-semibold text-muted">
          <TbLock aria-hidden className="h-3 w-3" />
          {s.footnote}
        </p>
      </div>
    </div>
  );
}
