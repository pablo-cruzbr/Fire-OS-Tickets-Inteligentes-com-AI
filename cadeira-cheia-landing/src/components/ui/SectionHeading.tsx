import type { JSX, ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Eyebrow } from "./Badge";

export function SectionHeading({
  id,
  eyebrow,
  title,
  lead,
  align = "left",
  tone = "light",
  className,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}): JSX.Element {
  const center = align === "center";
  return (
    <div className={cn("flex flex-col gap-4", center ? "mx-auto max-w-3xl items-center text-center" : "max-w-2xl", className)}>
      {eyebrow ? <Eyebrow tone={tone}>{eyebrow}</Eyebrow> : null}
      <h2 id={`${id}-title`} className={cn("text-h2", tone === "dark" ? "text-papel" : "text-ink")}>
        {title}
      </h2>
      {lead ? (
        <p className={cn("text-lead", center && "max-w-2xl", tone === "dark" ? "text-papel/85" : "text-body")}>{lead}</p>
      ) : null}
    </div>
  );
}
