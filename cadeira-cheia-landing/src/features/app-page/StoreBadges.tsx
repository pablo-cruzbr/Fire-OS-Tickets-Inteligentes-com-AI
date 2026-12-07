import type { JSX } from "react";
import { TbBrandApple, TbBrandGooglePlay } from "react-icons/tb";
import { cn } from "@/lib/cn";
import { appHero } from "./content";

const storeIcons = { apple: TbBrandApple, google: TbBrandGooglePlay } as const;

/** App Store / Google Play badges shown as "Em breve": plain text, not links (the native app isn't published yet). */
export function StoreBadges({ tone = "light", className }: { tone?: "light" | "dark"; className?: string }): JSX.Element {
  const dark = tone === "dark";
  return (
    <ul aria-label={appHero.storesLabel} className={cn("flex flex-wrap gap-3", className)}>
      {appHero.stores.map((store) => {
        const StoreIcon = storeIcons[store.id];
        return (
          <li
            key={store.id}
            className={cn(
              "relative inline-flex h-13 cursor-default select-none items-center gap-2.5 rounded-btn border border-dashed pl-3.5 pr-4",
              dark ? "border-papel/35 text-papel/70" : "border-line-strong bg-card/60 text-ink/60",
            )}
          >
            <StoreIcon aria-hidden className="h-6 w-6 shrink-0" />
            <span className="leading-none">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.08em]">{store.kicker}</span>
              <span className="mt-0.5 block text-[15px] font-bold">{store.name}</span>
            </span>
            <span
              className={cn(
                "ml-1 rounded-chip px-2 py-0.5 text-[10.5px] font-bold leading-4",
                dark ? "bg-ambar text-ink" : "bg-couro-50 text-couro ring-1 ring-inset ring-couro/15",
              )}
            >
              {appHero.soonLabel}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
