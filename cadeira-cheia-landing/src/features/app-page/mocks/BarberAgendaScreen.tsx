import type { JSX } from "react";
import { TbBell, TbCash, TbCheck, TbCreditCard, TbQrcode } from "react-icons/tb";
import { Badge, statusTone } from "@/components/ui";
import { agenda } from "@/features/landing/content";
import { cn } from "@/lib/cn";
import { formatBRL } from "@/lib/format";
import { barberScreen as s } from "../content";

const payIcons = [TbQrcode, TbCash, TbCreditCard];

/** Static barber app screen (agenda do dia). Children of PhoneFrame. No hooks. */
export function BarberAgendaScreen(): JSX.Element {
  return (
    <div className="flex h-full flex-col bg-papel text-body">
      {/* push notification */}
      <div className="mx-2.5 mt-1 flex items-start gap-2.5 rounded-tile bg-card/95 p-2.5 shadow-card ring-1 ring-line">
        <span aria-hidden className="grid h-8 w-8 shrink-0 place-items-center rounded-[9px] bg-couro text-card">
          <TbBell className="h-4 w-4" />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="flex items-center justify-between gap-2 text-[11px] font-bold text-ink">
            {s.notification.title}
            <span className="font-semibold text-muted">agora</span>
          </span>
          <span className="block truncate text-[12px] text-body">{s.notification.text}</span>
        </span>
      </div>

      <div className="px-4 pb-2 pt-3">
        <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">{s.dateLabel}</p>
        <p className="font-display text-[22px] leading-tight text-ink">{s.greeting}</p>
      </div>

      <div className="grid grid-cols-2 gap-2 px-4">
        <div className="rounded-tile bg-card p-2.5 ring-1 ring-line">
          <p className="text-[10.5px] font-semibold text-muted">{s.clientsLabel}</p>
          <p className="font-display text-xl leading-tight text-ink">{s.bookings.length}</p>
        </div>
        <div className="rounded-tile bg-ink p-2.5 text-papel">
          <p className="flex items-center justify-between text-[10.5px] font-semibold text-papel/75">
            {s.commissionLabel}
            <span className="rounded-chip bg-ambar px-1.5 text-[9.5px] font-bold leading-4 text-ink">{s.commissionPlan}</span>
          </p>
          <p className="font-display text-xl leading-tight">{formatBRL(s.commissionValue)}</p>
        </div>
      </div>

      <ul className="mt-3 flex min-h-0 flex-1 flex-col gap-1.5 overflow-hidden px-4 pb-6">
        {s.bookings.map((b) => {
          const now = b.status === "na-cadeira";
          const done = b.status === "finalizado";
          return (
            <li
              key={b.time}
              className={cn(
                "rounded-[12px] border-l-[3px] px-2.5 py-2",
                now ? "border-couro bg-card shadow-card ring-1 ring-couro/20" : "bg-card/70 ring-1 ring-line",
                done ? "border-ok" : !now && (b.status === "confirmado" ? "border-poste" : "border-muted"),
              )}
            >
              <div className="flex items-center gap-2.5">
                <span className={cn("w-10 text-[13px] font-bold tabular-nums", done ? "text-muted" : "text-ink")}>
                  {b.time}
                </span>
                <span className="min-w-0 flex-1 leading-tight">
                  <span className={cn("block truncate text-[13px] font-bold", done ? "text-muted" : "text-ink")}>
                    {b.client}
                  </span>
                  <span className="block truncate text-[11px] text-muted">{b.service}</span>
                </span>
                <Badge tone={statusTone[b.status]} className="px-2 text-[10.5px]">
                  {now ? (
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-couro motion-safe:animate-pulse" />
                  ) : null}
                  {agenda.demo.statusLabels[b.status]}
                </Badge>
              </div>
              {now ? (
                <div className="mt-2 border-t border-line pt-2">
                  <div className="flex gap-1">
                    {s.payMethods.map((m, i) => {
                      const PayIcon = payIcons[i] ?? TbCash;
                      return (
                        <span
                          key={m}
                          className={cn(
                            "inline-flex flex-1 items-center justify-center gap-1 rounded-[8px] py-1 text-[10.5px] font-bold",
                            i === 0 ? "bg-ink text-papel" : "bg-papel text-body ring-1 ring-line",
                          )}
                        >
                          <PayIcon aria-hidden className="h-3 w-3" />
                          {m}
                        </span>
                      );
                    })}
                  </div>
                  <span className="mt-1.5 flex h-8 items-center justify-center gap-1.5 rounded-[9px] bg-couro text-[12px] font-bold text-card">
                    <TbCheck aria-hidden className="h-3.5 w-3.5" strokeWidth={3} />
                    {s.payLabel} e {s.finishLabel.toLowerCase()}
                  </span>
                </div>
              ) : null}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
