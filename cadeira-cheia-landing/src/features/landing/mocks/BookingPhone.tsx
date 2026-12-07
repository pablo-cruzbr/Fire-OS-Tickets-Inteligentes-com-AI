"use client";

import { useEffect, useId, useRef, useState } from "react";
import {
  TbArrowLeft,
  TbCalendarEvent,
  TbCheck,
  TbChevronLeft,
  TbChevronRight,
  TbClock,
  TbDotsVertical,
  TbMicrophone,
  TbMoodSmile,
  TbPaperclip,
  TbPhone,
  TbRefresh,
  TbScissors,
  TbVideo,
} from "react-icons/tb";
import type { BookingDemoContent } from "@/features/landing/content";
import { cn } from "@/lib/cn";
import { fill, formatBRL } from "@/lib/format";
import { WaMessage, waWallpaper } from "./WhatsAppBubble";

type Step = 0 | 1 | 2 | 3 | 4;
const STEP_KEYS = ["service", "barber", "time", "details", "done"] as const;
const TOTAL_STEPS = 4;

const AVATAR_TONES = [
  "bg-couro-50 text-couro",
  "bg-poste-50 text-poste",
  "bg-ok-50 text-ok",
] as const;

function formatDuration(min: number): string {
  if (min < 60) return `${min} min`;
  const h = Math.floor(min / 60);
  const m = min % 60;
  return m ? `${h}h ${m}min` : `${h}h`;
}

function shiftTime(hhmm: string, deltaMin: number): string {
  const [h, m] = hhmm.split(":").map(Number);
  if (Number.isNaN(h) || Number.isNaN(m)) return hhmm;
  const total = (((h * 60 + m + deltaMin) % 1440) + 1440) % 1440;
  return `${String(Math.floor(total / 60)).padStart(2, "0")}:${String(total % 60).padStart(2, "0")}`;
}

function initialsOf(name: string): string {
  return name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0]?.toUpperCase() ?? "")
    .join("");
}

type BookingPhoneProps = { content: BookingDemoContent; className?: string };

/** Interactive mobile booking web-app mock: service → barber → time → details → WhatsApp confirmation. */
export function BookingPhone({ content, className }: BookingPhoneProps) {
  const [step, setStep] = useState<Step>(0);
  const [serviceId, setServiceId] = useState<string | null>(null);
  const [barberId, setBarberId] = useState<string | null>(null);
  const [time, setTime] = useState<string | null>(null);

  const headingRef = useRef<HTMLHeadingElement>(null);
  const interacted = useRef(false);
  const nameId = useId();
  const phoneId = useId();

  useEffect(() => {
    if (!interacted.current) return;
    headingRef.current?.focus({ preventScroll: true });
  }, [step]);

  const go = (next: Step) => {
    interacted.current = true;
    setStep(next);
  };

  const restart = () => {
    setServiceId(null);
    setBarberId(null);
    setTime(null);
    go(0);
  };

  const service = content.services.find((s) => s.id === serviceId) ?? null;
  const barber = content.barbers.find((b) => b.id === barberId) ?? null;
  const label = content.stepLabels[STEP_KEYS[step]];
  const liveText = step < TOTAL_STEPS ? `Passo ${step + 1} de ${TOTAL_STEPS}: ${label}` : label;

  const vars = {
    servico: service?.name ?? "",
    barbeiro: barber?.name ?? "",
    horario: time ?? "",
    nome: content.form.sampleName,
    preco: service ? formatBRL(service.price) : "",
  };

  const summary = [
    service && step > 0 ? service.name : null,
    barber && step > 1 ? barber.name : null,
    time && step > 2 ? time : null,
  ].filter((x): x is string => Boolean(x));

  return (
    <div className={cn("flex h-full min-h-0 flex-col text-ink", className)}>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {liveText}
      </p>

      {step < 4 ? (
        <>
          {/* App header */}
          <header className="shrink-0 border-b border-line bg-card px-3 pb-2.5 pt-1">
            <div className="flex items-center gap-2">
              {step > 0 ? (
                <button
                  type="button"
                  onClick={() => go((step - 1) as Step)}
                  aria-label={content.backLabel}
                  className="-ml-1.5 grid h-11 w-11 shrink-0 place-items-center rounded-full text-ink transition-colors hover:bg-ink/5"
                >
                  <TbChevronLeft aria-hidden className="h-5 w-5" />
                </button>
              ) : (
                <span
                  aria-hidden
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-couro text-card"
                >
                  <TbScissors className="h-5 w-5" />
                </span>
              )}
              <div className="min-w-0 flex-1 leading-tight">
                <p className="truncate text-[14px] font-extrabold">{content.shopName}</p>
                <p className="truncate text-[11.5px] text-muted">{content.headerNote}</p>
              </div>
            </div>

            {/* progress */}
            <div className="mt-2.5 flex gap-1" aria-hidden>
              {Array.from({ length: TOTAL_STEPS }, (_, i) => (
                <span key={i} className="h-1 flex-1 overflow-hidden rounded-full bg-line">
                  <span
                    className={cn(
                      "block h-full rounded-full bg-couro motion-safe:transition-[width] motion-safe:duration-500",
                      i <= step ? "w-full" : "w-0",
                    )}
                  />
                </span>
              ))}
            </div>
          </header>

          {/* Step body (keyed so it remounts, resets scroll and replays the entrance) */}
          <div key={step} className="min-h-0 flex-1 overflow-y-auto overscroll-contain bg-papel/60 pb-6">
            <div className="motion-safe:animate-fade-up px-3 pt-3">
              <p className="text-[11px] font-bold uppercase tracking-[0.1em] text-muted">
                Passo {step + 1} de {TOTAL_STEPS}
              </p>
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="mt-0.5 font-sans text-[17px] font-extrabold leading-snug text-ink"
              >
                {label}
              </h3>

              {summary.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-1.5" aria-label="Sua escolha até aqui">
                  {summary.map((s) => (
                    <li
                      key={s}
                      className="inline-flex items-center gap-1 rounded-chip border border-line bg-card px-2 py-0.5 text-[11.5px] font-semibold text-body"
                    >
                      <TbCheck aria-hidden className="h-3 w-3 text-ok" />
                      {s}
                    </li>
                  ))}
                </ul>
              )}

              <div className="mt-3">
                {step === 0 && (
                  <ul className="overflow-hidden rounded-tile border border-line bg-card">
                    {content.services.map((s) => {
                      const selected = s.id === serviceId;
                      return (
                        <li key={s.id} className="border-b border-line last:border-b-0">
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setServiceId(s.id);
                              go(1);
                            }}
                            className={cn(
                              "flex min-h-11 w-full items-center gap-3 px-3 py-2.5 text-left transition-colors hover:bg-papel",
                              selected && "bg-couro-50/70",
                            )}
                          >
                            <span className="min-w-0 flex-1">
                              <span className="block text-[14px] font-bold leading-tight">{s.name}</span>
                              <span className="mt-0.5 flex items-center gap-1 text-[12px] text-muted">
                                <TbClock aria-hidden className="h-3.5 w-3.5" />
                                {formatDuration(s.durationMin)}
                              </span>
                            </span>
                            <span className="text-[14px] font-bold tabular-nums">{formatBRL(s.price)}</span>
                            <TbChevronRight aria-hidden className="h-4 w-4 shrink-0 text-muted" />
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {step === 1 && (
                  <ul className="space-y-2">
                    {content.barbers.map((b, i) => {
                      const selected = b.id === barberId;
                      return (
                        <li key={b.id}>
                          <button
                            type="button"
                            aria-pressed={selected}
                            onClick={() => {
                              setBarberId(b.id);
                              go(2);
                            }}
                            className={cn(
                              "flex min-h-11 w-full items-center gap-3 rounded-tile border bg-card px-3 py-2.5 text-left transition-colors hover:border-ink/40",
                              selected ? "border-couro ring-1 ring-couro" : "border-line",
                            )}
                          >
                            <span
                              aria-hidden
                              className={cn(
                                "grid h-10 w-10 shrink-0 place-items-center rounded-full text-[13px] font-extrabold",
                                AVATAR_TONES[i % AVATAR_TONES.length],
                              )}
                            >
                              {b.initials || initialsOf(b.name)}
                            </span>
                            <span className="min-w-0 flex-1 text-[14px] font-bold">{b.name}</span>
                            {selected ? (
                              <TbCheck aria-hidden className="h-4 w-4 shrink-0 text-couro" />
                            ) : (
                              <TbChevronRight aria-hidden className="h-4 w-4 shrink-0 text-muted" />
                            )}
                          </button>
                        </li>
                      );
                    })}
                  </ul>
                )}

                {step === 2 && (
                  <div className="rounded-tile border border-line bg-card p-3">
                    <p className="mb-2.5 flex items-center gap-1.5 text-[12px] font-semibold text-muted">
                      <TbCalendarEvent aria-hidden className="h-4 w-4" />
                      Hoje
                    </p>
                    <ul className="grid grid-cols-3 gap-2">
                      {content.times.map((t) => {
                        const selected = t.time === time;
                        return (
                          <li key={t.time}>
                            <button
                              type="button"
                              disabled={!t.available}
                              aria-pressed={selected}
                              onClick={() => {
                                setTime(t.time);
                                go(3);
                              }}
                              className={cn(
                                "h-11 w-full rounded-btn border text-[13.5px] font-bold tabular-nums transition-colors",
                                t.available
                                  ? selected
                                    ? "border-couro bg-couro text-card"
                                    : "border-line-strong bg-card text-ink hover:border-couro hover:text-couro"
                                  : "cursor-not-allowed border-dashed border-line bg-papel text-muted/70 line-through",
                              )}
                            >
                              {t.time}
                              {!t.available && <span className="sr-only"> (indisponível)</span>}
                            </button>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                )}

                {step === 3 && (
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      go(4);
                    }}
                    className="space-y-3"
                  >
                    {service && (
                      <div className="rounded-tile border border-line bg-card p-3 text-[13px]">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <p className="font-bold text-ink">{service.name}</p>
                            <p className="text-muted">
                              {barber?.name} · {formatDuration(service.durationMin)}
                            </p>
                          </div>
                          <p className="font-bold tabular-nums">{formatBRL(service.price)}</p>
                        </div>
                        {time && (
                          <p className="mt-2 inline-flex items-center gap-1.5 rounded-chip bg-poste-50 px-2 py-0.5 text-[12px] font-bold text-poste">
                            <TbClock aria-hidden className="h-3.5 w-3.5" />
                            Hoje, {time}
                          </p>
                        )}
                      </div>
                    )}

                    <div>
                      <label htmlFor={nameId} className="mb-1 block text-[12px] font-bold text-body">
                        {content.form.nameLabel}
                      </label>
                      <input
                        id={nameId}
                        type="text"
                        readOnly
                        value={content.form.sampleName}
                        autoComplete="off"
                        className="h-11 w-full rounded-btn border border-line-strong bg-card px-3 text-[14px] text-ink"
                      />
                    </div>
                    <div>
                      <label htmlFor={phoneId} className="mb-1 block text-[12px] font-bold text-body">
                        {content.form.phoneLabel}
                      </label>
                      <input
                        id={phoneId}
                        type="tel"
                        readOnly
                        value={content.form.samplePhone}
                        autoComplete="off"
                        className="h-11 w-full rounded-btn border border-line-strong bg-card px-3 text-[14px] tabular-nums text-ink"
                      />
                    </div>
                    <button
                      type="submit"
                      className="flex h-12 w-full items-center justify-center gap-2 rounded-btn bg-couro text-[14.5px] font-bold text-card transition-colors hover:bg-couro-claro"
                    >
                      {content.form.submit}
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </>
      ) : (
        /* Done: the client's WhatsApp */
        <div className="flex min-h-0 flex-1 flex-col">
          <div className="flex shrink-0 items-center gap-2 bg-wa-head px-2 py-2 text-card">
            <TbArrowLeft aria-hidden className="h-5 w-5 shrink-0" />
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-card text-couro"
            >
              <TbScissors className="h-4 w-4" />
            </span>
            <span className="min-w-0 flex-1 leading-tight">
              <span className="block truncate text-[13.5px] font-bold">{content.whatsapp.contactName}</span>
              <span className="block text-[11px] text-card/75">online</span>
            </span>
            <span aria-hidden className="flex items-center gap-3 pr-1">
              <TbVideo className="h-[18px] w-[18px]" />
              <TbPhone className="h-[17px] w-[17px]" />
              <TbDotsVertical className="h-[18px] w-[18px]" />
            </span>
          </div>

          <div className={cn("min-h-0 flex-1 overflow-y-auto overscroll-contain px-2.5 pb-3 pt-2.5", waWallpaper)}>
            <div className="motion-safe:animate-fade-up space-y-2.5">
              <h3
                ref={headingRef}
                tabIndex={-1}
                className="mx-auto flex w-fit max-w-[92%] items-center gap-1.5 rounded-md bg-[#fff3c4] px-2.5 py-1 text-center font-sans text-[11.5px] font-bold leading-snug text-[#54480f] shadow-[0_1px_0.5px_rgb(11_20_26/0.1)]"
              >
                <TbCheck aria-hidden className="h-3.5 w-3.5 shrink-0" />
                {label}
              </h3>

              <p className="mx-auto w-fit rounded-md bg-card px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-muted shadow-[0_1px_0.5px_rgb(11_20_26/0.1)]">
                Hoje
              </p>

              <WaMessage
                direction="in"
                lines={content.whatsapp.confirmTemplate.map((l) => fill(l, vars))}
                time={content.whatsapp.time}
                quickReplies={content.whatsapp.quickReplies}
                quickRepliesAs="buttons"
                className="pl-2"
              />

              <WaMessage
                direction="in"
                compact
                lines={[fill(content.whatsapp.reminder, vars)]}
                time={time ? shiftTime(time, -120) : content.whatsapp.time}
                className="pl-2"
              />

              <div className="flex justify-center pt-1">
                <button
                  type="button"
                  onClick={restart}
                  className="inline-flex min-h-11 items-center gap-2 rounded-chip bg-ink px-4 text-[13px] font-bold text-papel shadow-card transition-colors hover:bg-ink/85"
                >
                  <TbRefresh aria-hidden className="h-4 w-4" />
                  {content.restartLabel}
                </button>
              </div>
            </div>
          </div>

          {/* composer (decorative) */}
          <div aria-hidden className="flex shrink-0 items-center gap-1.5 bg-wa-bg px-2 pb-4 pt-1.5">
            <span className="flex h-9 flex-1 items-center gap-2 rounded-full bg-white px-3 text-[12.5px] text-muted">
              <TbMoodSmile className="h-[18px] w-[18px]" />
              <span className="flex-1">Mensagem</span>
              <TbPaperclip className="h-4 w-4" />
            </span>
            <span className="grid h-9 w-9 place-items-center rounded-full bg-[#00a884] text-white">
              <TbMicrophone className="h-[18px] w-[18px]" />
            </span>
          </div>
        </div>
      )}
    </div>
  );
}
