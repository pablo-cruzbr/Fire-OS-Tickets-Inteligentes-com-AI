import type { JSX, ReactNode } from "react";
import { cn } from "@/lib/cn";

type SectionTone = "papel" | "card" | "ink" | "couro";

const tones: Record<SectionTone, string> = {
  papel: "bg-papel",
  card: "bg-card",
  ink: "tone-dark bg-ink text-papel/90",
  couro: "tone-dark bg-couro text-papel/90",
};

export function Section({
  id,
  tone = "papel",
  className,
  containerClassName,
  children,
}: {
  id: string;
  tone?: SectionTone;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}): JSX.Element {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn("section-y relative", tones[tone], className)}>
      <div className={cn("container-page", containerClassName)}>{children}</div>
    </section>
  );
}
