import type { JSX } from "react";
import { Badge, IconTile } from "@/components/ui";
import { cn } from "@/lib/cn";
import type { AppFeature } from "./content";

export function FeatureList({
  items,
  planLabel,
  tone = "couro",
  className,
}: {
  items: AppFeature[];
  planLabel?: string;
  tone?: "couro" | "poste" | "ok";
  className?: string;
}): JSX.Element {
  return (
    <ul className={cn("flex flex-col divide-y divide-line", className)}>
      {items.map((item) => (
        <li key={item.title} className="flex gap-4 py-5 first:pt-0 last:pb-0">
          <IconTile name={item.icon} tone={tone} />
          <div className="min-w-0">
            <h3 className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-sans text-title font-bold text-ink">
              {item.title}
              {item.plan && planLabel ? <Badge tone="couro">{planLabel}</Badge> : null}
            </h3>
            <p className="mt-1 text-body">{item.text}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}
