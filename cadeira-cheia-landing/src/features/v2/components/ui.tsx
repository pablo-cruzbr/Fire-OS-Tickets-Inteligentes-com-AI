import type { ComponentProps, JSX, ReactNode } from "react";
import { TbCheck } from "react-icons/tb";
import { cn } from "@/lib/cn";

export type V2ButtonVariant = "brass" | "glass" | "outlineCream" | "outlineDark" | "ink";

const variants: Record<V2ButtonVariant, string> = {
  // Espresso on brass: 8.7:1.
  brass:
    "bg-brass text-espresso shadow-[inset_0_1px_0_rgb(255_255_255/.35),0_10px_30px_-10px_rgb(217_163_91/.55)] hover:bg-brass-2",
  // Cream on translucent espresso (used only over dark scrims).
  glass: "border border-cream/30 bg-espresso/30 text-cream backdrop-blur-md hover:border-cream/60 hover:bg-cream/10",
  outlineCream: "border border-cream/25 bg-transparent text-cream hover:border-brass hover:text-brass",
  // On parchment.
  outlineDark: "border border-sepia/30 bg-transparent text-espresso hover:border-espresso hover:bg-espresso/5",
  ink: "bg-espresso text-cream hover:bg-walnut",
};

export function v2ButtonClasses(variant: V2ButtonVariant = "brass", size: "md" | "lg" = "md", className?: string): string {
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full font-bold tracking-[-0.005em]",
    "transition-[background-color,border-color,color,transform,box-shadow] duration-300 motion-safe:hover:-translate-y-0.5",
    size === "lg" ? "h-14 px-8 text-base" : "h-11 px-5 text-sm",
    variants[variant],
    className,
  );
}

type V2ButtonLinkProps = ComponentProps<"a"> & {
  href: string;
  variant?: V2ButtonVariant;
  size?: "md" | "lg";
  iconRight?: ReactNode;
};

export function V2ButtonLink({
  href,
  variant,
  size,
  iconRight,
  className,
  children,
  ...rest
}: V2ButtonLinkProps): JSX.Element {
  const external = href.startsWith("https://wa.me");
  return (
    <a
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      className={v2ButtonClasses(variant, size, className)}
      {...rest}
    >
      {children}
      {iconRight ? (
        <span aria-hidden="true" className="inline-flex transition-transform duration-300 group-hover/btn:translate-x-1">
          {iconRight}
        </span>
      ) : null}
    </a>
  );
}

/** Eyebrow with a short barber-pole tick. tone="dark" = on espresso, "light" = on parchment. */
export function V2Eyebrow({
  children,
  tone = "dark",
  className,
}: {
  children: ReactNode;
  tone?: "dark" | "light";
  className?: string;
}): JSX.Element {
  return (
    <p
      className={cn(
        "inline-flex items-center gap-3 text-[0.75rem] font-bold uppercase tracking-[0.22em]",
        tone === "dark" ? "text-brass" : "text-oxblood",
        className,
      )}
    >
      <span aria-hidden="true" className="bg-pole-fine h-[3px] w-8 rounded-full opacity-90" />
      {children}
    </p>
  );
}

/** Section heading (always an h2 with id `${id}-title`). */
export function V2Heading({
  id,
  eyebrow,
  title,
  lead,
  tone = "dark",
  align = "left",
  className,
}: {
  id: string;
  eyebrow?: string;
  title: ReactNode;
  lead?: string;
  tone?: "dark" | "light";
  align?: "left" | "center";
  className?: string;
}): JSX.Element {
  return (
    <div className={cn(align === "center" && "mx-auto text-center [&>p:first-child]:justify-center", "max-w-2xl", className)}>
      {eyebrow ? <V2Eyebrow tone={tone}>{eyebrow}</V2Eyebrow> : null}
      <h2
        id={`${id}-title`}
        className={cn("mt-5 font-display text-h2x", tone === "dark" ? "text-cream" : "text-espresso")}
      >
        {title}
      </h2>
      {lead ? (
        <p className={cn("mt-5 text-lead", tone === "dark" ? "text-smoke" : "text-sepia", align === "center" && "mx-auto")}>
          {lead}
        </p>
      ) : null}
    </div>
  );
}

/** Renders `title` with `highlight` (an exact substring) set in italic brass. */
export function highlight(title: string, part: string, className = "text-brass"): ReactNode {
  const at = part ? title.indexOf(part) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <em className={cn("italic", className)}>{part}</em>
      {title.slice(at + part.length)}
    </>
  );
}

export function V2Checks({
  items,
  tone = "dark",
  className,
}: {
  items: string[];
  tone?: "dark" | "light";
  className?: string;
}): JSX.Element {
  return (
    <ul className={cn("flex flex-wrap gap-x-6 gap-y-2.5 text-sm font-semibold", className)}>
      {items.map((item) => (
        <li key={item} className={cn("flex items-center gap-2", tone === "dark" ? "text-cream/90" : "text-sepia")}>
          <span
            aria-hidden="true"
            className={cn(
              "grid h-5 w-5 place-items-center rounded-full",
              tone === "dark" ? "bg-brass/15 text-brass ring-1 ring-brass/40" : "bg-oxblood text-parchment",
            )}
          >
            <TbCheck className="h-3.5 w-3.5" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

/** Thin barber-pole rule used as a section seam. */
export function PoleSeam({ className }: { className?: string }): JSX.Element {
  return <div aria-hidden="true" className={cn("bg-pole-fine h-1 w-full opacity-80", className)} />;
}
