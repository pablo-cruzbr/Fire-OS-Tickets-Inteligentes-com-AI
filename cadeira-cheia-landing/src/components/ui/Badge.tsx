import type { JSX, ReactNode } from "react";
import type { BookingStatus } from "@/features/landing/content";
import { cn } from "@/lib/cn";

export type BadgeTone = "neutral" | "couro" | "poste" | "ok" | "alerta";

const badgeTones: Record<BadgeTone, string> = {
  neutral: "bg-papel text-body ring-line-strong",
  couro: "bg-couro-50 text-couro ring-couro/15",
  poste: "bg-poste-50 text-poste ring-poste/15",
  ok: "bg-ok-50 text-ok ring-ok/15",
  alerta: "bg-alerta-50 text-alerta ring-alerta/15",
};

export function Badge({
  tone = "neutral",
  children,
  className,
}: {
  tone?: BadgeTone;
  children: ReactNode;
  className?: string;
}): JSX.Element {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 whitespace-nowrap rounded-chip px-2.5 py-0.5 text-xs font-bold leading-5 ring-1 ring-inset",
        badgeTones[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Small uppercase kicker above headings, led by a mini barber-pole tick. */
export function Eyebrow({ children, tone = "light" }: { children: ReactNode; tone?: "light" | "dark" }): JSX.Element {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-2.5 font-sans text-eyebrow font-bold uppercase",
        tone === "dark" ? "text-papel/85" : "text-couro",
      )}
    >
      <span aria-hidden="true" className="bg-pole h-3 w-6 shrink-0 rounded-chip ring-1 ring-ink/10" />
      {children}
    </p>
  );
}

export const statusTone: Record<BookingStatus, BadgeTone> = {
  agendado: "neutral",
  confirmado: "poste",
  "na-cadeira": "couro",
  finalizado: "ok",
  faltou: "alerta",
};
