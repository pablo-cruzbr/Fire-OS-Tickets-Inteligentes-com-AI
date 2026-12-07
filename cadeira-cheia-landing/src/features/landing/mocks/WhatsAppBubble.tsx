import type { ReactNode } from "react";
import { TbBrandWhatsapp, TbChecks } from "react-icons/tb";
import type { WhatsAppMessage } from "@/features/landing/content";
import { cn } from "@/lib/cn";

/** Renders WhatsApp-style `*bold*` markers as <strong>; plain text otherwise. */
function richText(line: string): ReactNode {
  const parts = line.split(/(\*[^*\n]+\*)/g);
  if (parts.length === 1) return line;
  return parts.map((part, i) =>
    part.length > 2 && part.startsWith("*") && part.endsWith("*") ? (
      <strong key={i} className="font-bold">
        {part.slice(1, -1)}
      </strong>
    ) : (
      part
    ),
  );
}

type WaMessageProps = {
  lines: string[];
  time: string;
  /** "out" = sent (green, right, read ticks). "in" = received (white, left). */
  direction?: "out" | "in";
  quickReplies?: string[];
  /** "pills": inline chips under the text. "buttons": WhatsApp Business reply buttons attached under the bubble. */
  quickRepliesAs?: "pills" | "buttons";
  compact?: boolean;
  className?: string;
};

/** A single chat bubble with tail, timestamp and (for sent messages) blue read ticks. No hooks. */
export function WaMessage({
  lines,
  time,
  direction = "out",
  quickReplies,
  quickRepliesAs = "pills",
  compact = false,
  className,
}: WaMessageProps) {
  const out = direction === "out";
  const replies = quickReplies && quickReplies.length > 0 ? quickReplies : null;

  return (
    <div className={cn("flex w-full flex-col", out ? "items-end" : "items-start", className)}>
      <div
        className={cn(
          "relative max-w-[88%] rounded-lg px-2.5 pb-1.5 pt-1.5 text-ink shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]",
          out ? "rounded-tr-none bg-wa-bubble" : "rounded-tl-none bg-white",
          compact ? "text-[13px] leading-[1.4]" : "text-[13.5px] leading-[1.45]",
          replies && quickRepliesAs === "buttons" && "rounded-b-none",
        )}
      >
        {/* tail */}
        <svg
          aria-hidden
          viewBox="0 0 8 13"
          className={cn(
            "absolute top-0 h-[13px] w-2",
            out ? "-right-2 text-wa-bubble" : "-left-2 -scale-x-100 text-white",
          )}
        >
          <path fill="currentColor" d="M0 0h8L1.5 9.5C.9 10.4 0 10 0 9V0Z" />
        </svg>

        <div className="space-y-1">
          {lines.map((line, i) => (
            <p key={i} className="whitespace-pre-line break-words">
              {richText(line)}
            </p>
          ))}
        </div>

        {replies && quickRepliesAs === "pills" && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {replies.map((r) => (
              <span
                key={r}
                className="rounded-chip border border-wa-head/25 bg-white/70 px-2.5 py-0.5 text-[12px] font-semibold text-wa-head"
              >
                {r}
              </span>
            ))}
          </div>
        )}

        <p className="-mb-0.5 mt-0.5 flex items-center justify-end gap-1 text-[11px] leading-none text-ink/55">
          <span className="tabular-nums">{time}</span>
          {out && (
            <>
              <TbChecks aria-hidden className="h-4 w-4 text-poste" />
              <span className="sr-only">lida</span>
            </>
          )}
        </p>
      </div>

      {replies && quickRepliesAs === "buttons" && (
        <div className="mt-px flex w-full max-w-[88%] flex-col gap-px overflow-hidden rounded-b-lg">
          {replies.map((r) => (
            <span
              key={r}
              className="flex h-9 items-center justify-center bg-white text-[13px] font-semibold text-poste shadow-[0_1px_0.5px_rgb(11_20_26/0.13)]"
            >
              {r}
            </span>
          ))}
        </div>
      )}
    </div>
  );
}

/** Subtle doodle-like texture used behind WhatsApp chats. */
export const waWallpaper =
  "bg-wa-bg bg-[radial-gradient(rgb(29_23_22/0.045)_1px,transparent_1.2px)] [background-size:14px_14px]";

type WhatsAppBubbleProps = { message: WhatsAppMessage; className?: string; compact?: boolean };

/** Static WhatsApp conversation snippet: header strip + one sent message. No hooks (safe in server components). */
export function WhatsAppBubble({ message, className, compact = false }: WhatsAppBubbleProps) {
  return (
    <figure
      aria-label="Mensagem de WhatsApp de exemplo"
      className={cn(
        "overflow-hidden rounded-tile border border-ink/10 shadow-lift",
        compact ? "w-full max-w-[320px]" : "w-full max-w-[360px]",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-center gap-2.5 bg-wa-head text-card",
          compact ? "px-3 py-2" : "px-3.5 py-2.5",
        )}
      >
        <span
          aria-hidden
          className={cn(
            "grid shrink-0 place-items-center rounded-full bg-card/15",
            compact ? "h-8 w-8" : "h-9 w-9",
          )}
        >
          <TbBrandWhatsapp className={compact ? "h-[18px] w-[18px]" : "h-5 w-5"} />
        </span>
        <span className="min-w-0 leading-tight">
          <span className="block truncate text-[14px] font-bold">{message.contactName}</span>
          <span className="block text-[11px] text-card/75">WhatsApp</span>
        </span>
      </div>
      <div className={cn(waWallpaper, compact ? "px-3 pb-3 pt-2.5" : "px-3.5 pb-4 pt-3")}>
        <WaMessage
          lines={message.lines}
          time={message.time}
          quickReplies={message.quickReplies}
          compact={compact}
          className="pr-2"
        />
      </div>
    </figure>
  );
}
