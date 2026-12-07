import type { JSX } from "react";
import { TbCheck } from "react-icons/tb";
import { cn } from "@/lib/cn";

export function CheckList({
  items,
  tone = "light",
  className,
  inline = false,
}: {
  items: string[];
  tone?: "light" | "dark";
  className?: string;
  inline?: boolean;
}): JSX.Element {
  const dark = tone === "dark";
  return (
    <ul
      className={cn(
        inline ? "flex flex-wrap gap-x-6 gap-y-2.5" : "flex flex-col gap-3",
        "text-sm font-semibold",
        dark ? "text-papel/90" : "text-body",
        className,
      )}
    >
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2.5">
          <span
            aria-hidden="true"
            className={cn(
              "mt-px inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
              dark ? "bg-papel/15 text-papel" : "bg-ok-50 text-ok",
            )}
          >
            <TbCheck className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}
