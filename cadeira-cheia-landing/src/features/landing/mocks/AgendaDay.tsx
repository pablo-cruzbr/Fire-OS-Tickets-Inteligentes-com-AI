import { TbArrowsHorizontal, TbCalendarEvent } from "react-icons/tb";
import { Badge, statusTone } from "@/components/ui";
import type { AgendaBooking, AgendaContent, BookingStatus } from "@/features/landing/content";
import { cn } from "@/lib/cn";

const SLOT_MIN = 30;
const ROW_PX = 48;
const GUTTER_PX = 56;
const TOP_PAD = 10; // room for the first time label

const STATUS_ORDER: BookingStatus[] = ["agendado", "confirmado", "na-cadeira", "finalizado", "faltou"];

const cardTone: Record<BookingStatus, string> = {
  agendado: "bg-card border-line-strong border-l-muted",
  confirmado: "bg-poste-50 border-poste/25 border-l-poste",
  "na-cadeira": "bg-couro-50 border-couro/25 border-l-couro",
  finalizado: "bg-ok-50 border-ok/20 border-l-ok",
  faltou: "bg-alerta-50 border-alerta/20 border-l-alerta",
};

const dotTone: Record<BookingStatus, string> = {
  agendado: "bg-muted",
  confirmado: "bg-poste",
  "na-cadeira": "bg-couro",
  finalizado: "bg-ok",
  faltou: "bg-alerta",
};

const AVATAR_TONES = ["bg-couro text-card", "bg-poste text-card", "bg-ok text-card"] as const;

function toMin(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
}

function toHHMM(min: number): string {
  return `${String(Math.floor(min / 60)).padStart(2, "0")}:${String(min % 60).padStart(2, "0")}`;
}

type Item =
  | { kind: "booking"; start: number; end: number; booking: AgendaBooking }
  | { kind: "free"; start: number; end: number };

/** Bookings plus merged runs of empty 30-min slots, sorted by time. */
function columnItems(bookings: AgendaBooking[], dayStart: number, dayEnd: number): Item[] {
  const items: Item[] = bookings.map((b) => {
    const start = toMin(b.start);
    return { kind: "booking", start, end: start + b.durationMin, booking: b };
  });
  let runStart: number | null = null;
  for (let t = dayStart; t <= dayEnd; t += SLOT_MIN) {
    const free =
      t < dayEnd && !items.some((it) => it.kind === "booking" && it.start < t + SLOT_MIN && it.end > t);
    if (free && runStart === null) runStart = t;
    if (!free && runStart !== null) {
      items.push({ kind: "free", start: runStart, end: t });
      runStart = null;
    }
  }
  return items.sort((a, b) => a.start - b.start);
}

type AgendaDayProps = { demo: AgendaContent["demo"]; className?: string };

/** Static day view of a barbershop schedule, one column per barber. */
export function AgendaDay({ demo, className }: AgendaDayProps) {
  const dayStart = toMin(demo.dayStart);
  const dayEnd = toMin(demo.dayEnd);
  const rows = Math.max(1, Math.ceil((dayEnd - dayStart) / SLOT_MIN));
  const bodyHeight = rows * ROW_PX;
  const now = toMin(demo.nowAt);
  const showNow = now >= dayStart && now <= dayEnd;
  const nowTop = TOP_PAD + ((now - dayStart) / SLOT_MIN) * ROW_PX;
  const px = (min: number) => ((min - dayStart) / SLOT_MIN) * ROW_PX;
  const gridTemplateColumns = `${GUTTER_PX}px repeat(${demo.barbers.length}, minmax(140px, 1fr))`;

  return (
    <figure aria-label="Exemplo da agenda do dia por barbeiro" className={cn("w-full", className)}>
      <div className="overflow-hidden rounded-card border border-line bg-papel shadow-card">
        {/* Toolbar */}
        <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2.5 border-b border-line bg-card px-4 py-3 sm:px-5">
          <p className="flex items-center gap-2 font-bold text-ink">
            <TbCalendarEvent aria-hidden className="h-5 w-5 text-couro" />
            {demo.dateLabel}
          </p>
          <ul className="flex flex-wrap gap-1.5" aria-label="Legenda de status">
            {STATUS_ORDER.map((s) => (
              <li key={s}>
                <Badge tone={statusTone[s]}>{demo.statusLabels[s]}</Badge>
              </li>
            ))}
          </ul>
        </div>

        <div className="overflow-x-auto">
          <div className="min-w-[520px]">
            {/* Barber header row */}
            <div className="grid border-b border-line bg-card/70" style={{ gridTemplateColumns }}>
              <span aria-hidden />
              {demo.barbers.map((b, i) => (
                <div key={b.name} className="flex items-center gap-2 border-l border-line px-3 py-2.5">
                  <span
                    aria-hidden
                    className={cn(
                      "grid h-8 w-8 shrink-0 place-items-center rounded-full text-[12px] font-extrabold",
                      AVATAR_TONES[i % AVATAR_TONES.length],
                    )}
                  >
                    {b.initials}
                  </span>
                  <span className="truncate text-sm font-bold text-ink">{b.name}</span>
                </div>
              ))}
            </div>

            {/* Body */}
            <div className="relative grid pb-3" style={{ gridTemplateColumns }}>
              {/* time gutter */}
              <div aria-hidden className="relative" style={{ height: bodyHeight + TOP_PAD }}>
                {Array.from({ length: rows + 1 }, (_, i) => {
                  const t = dayStart + i * SLOT_MIN;
                  return (
                    <span
                      key={t}
                      className={cn(
                        "absolute right-2 -translate-y-1/2 text-[11px] tabular-nums",
                        t % 60 === 0 ? "font-semibold text-body" : "text-muted/80",
                      )}
                      style={{ top: TOP_PAD + i * ROW_PX }}
                    >
                      {toHHMM(t)}
                    </span>
                  );
                })}
              </div>

              {/* grid lines (span the barber columns) */}
              <div
                aria-hidden
                className="pointer-events-none absolute right-0"
                style={{ left: GUTTER_PX, top: TOP_PAD, height: bodyHeight }}
              >
                {Array.from({ length: rows + 1 }, (_, i) => (
                  <span
                    key={i}
                    className={cn(
                      "absolute inset-x-0 border-t",
                      (dayStart + i * SLOT_MIN) % 60 === 0 ? "border-line" : "border-dashed border-line/70",
                    )}
                    style={{ top: i * ROW_PX }}
                  />
                ))}
              </div>

              {demo.barbers.map((b) => (
                <ul
                  key={b.name}
                  aria-label={b.name}
                  className="relative border-l border-line"
                  style={{ height: bodyHeight + TOP_PAD }}
                >
                  {columnItems(b.bookings, dayStart, dayEnd).map((item) => {
                    const top = TOP_PAD + px(item.start) + 2;
                    const height = ((item.end - item.start) / SLOT_MIN) * ROW_PX - 4;

                    if (item.kind === "free") {
                      return (
                        <li
                          key={`free-${item.start}`}
                          className="absolute inset-x-1.5 flex items-center justify-center rounded-lg border border-dashed border-line-strong/80 text-[11.5px] font-semibold text-muted"
                          style={{ top, height }}
                        >
                          <span className="sr-only">
                            {toHHMM(item.start)} às {toHHMM(item.end)}:{" "}
                          </span>
                          {demo.freeLabel}
                        </li>
                      );
                    }

                    const { booking } = item;
                    const compact = booking.durationMin <= 30;
                    const faltou = booking.status === "faltou";
                    const naCadeira = booking.status === "na-cadeira";
                    return (
                      <li
                        key={`${booking.start}-${booking.client}`}
                        className={cn(
                          "absolute inset-x-1.5 overflow-hidden rounded-lg border border-l-[3px] px-2 shadow-[0_1px_2px_rgb(29_23_22/0.06)]",
                          compact ? "py-1" : "py-1.5",
                          cardTone[booking.status],
                          booking.status === "finalizado" && "opacity-85",
                        )}
                        style={{ top, height }}
                      >
                        <p className="flex items-center gap-1.5 text-[12.5px] leading-tight">
                          {naCadeira && (
                            <span aria-hidden className="relative flex h-2 w-2 shrink-0">
                              <span className="absolute inset-0 rounded-full bg-couro/50 motion-safe:animate-ping" />
                              <span className="relative h-2 w-2 rounded-full bg-couro motion-safe:animate-pulse" />
                            </span>
                          )}
                          <span
                            className={cn(
                              "min-w-0 flex-1 truncate font-bold",
                              faltou ? "text-alerta line-through" : "text-ink",
                            )}
                          >
                            {booking.client}
                          </span>
                          <span className="shrink-0 text-[10.5px] font-semibold tabular-nums text-muted">
                            {booking.start}
                          </span>
                        </p>
                        <p className="mt-0.5 flex items-center gap-1.5 truncate text-[11.5px] leading-tight text-body">
                          {compact && (
                            <span aria-hidden className={cn("h-1.5 w-1.5 shrink-0 rounded-full", dotTone[booking.status])} />
                          )}
                          <span className="truncate">{booking.service}</span>
                          {compact && <span className="sr-only"> · {demo.statusLabels[booking.status]}</span>}
                        </p>
                        {!compact && (
                          <Badge tone={statusTone[booking.status]} className="mt-1.5">
                            {demo.statusLabels[booking.status]}
                          </Badge>
                        )}
                      </li>
                    );
                  })}
                </ul>
              ))}

              {/* "now" indicator */}
              {showNow && (
                <div aria-hidden className="pointer-events-none absolute inset-x-0 z-10" style={{ top: nowTop }}>
                  <span
                    className="absolute -translate-y-1/2 rounded-chip bg-faixa px-1.5 py-0.5 text-[10px] font-bold leading-none text-card"
                    style={{ left: 4 }}
                  >
                    {demo.nowLabel}
                  </span>
                  <span
                    className="absolute right-0 h-0.5 -translate-y-1/2 bg-faixa"
                    style={{ left: GUTTER_PX }}
                  />
                  <span
                    className="absolute h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-faixa ring-2 ring-papel"
                    style={{ left: GUTTER_PX }}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <p className="mt-2 flex items-center justify-center gap-1.5 text-sm text-muted sm:hidden">
        <TbArrowsHorizontal aria-hidden className="h-4 w-4" />
        Arraste para o lado
      </p>
    </figure>
  );
}
