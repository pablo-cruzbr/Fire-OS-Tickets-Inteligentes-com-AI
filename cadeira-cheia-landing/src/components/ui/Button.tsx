import type { ComponentProps, JSX, ReactNode } from "react";
import { cn } from "@/lib/cn";

export type ButtonVariant = "primary" | "secondary" | "ghost" | "onDark";
export type ButtonSize = "md" | "lg";

const variants: Record<ButtonVariant, string> = {
  primary:
    "bg-couro text-card shadow-[inset_0_1px_0_rgb(255_255_255/.12),0_1px_2px_rgb(29_23_22/.18),0_8px_20px_-10px_rgb(122_27_34/.6)] hover:bg-couro-claro",
  secondary: "border border-line-strong bg-card text-ink shadow-[0_1px_2px_rgb(29_23_22/.04)] hover:border-ink",
  ghost: "text-ink hover:bg-ink/5",
  onDark: "bg-papel text-couro shadow-[0_1px_2px_rgb(0_0_0/.2),0_10px_24px_-12px_rgb(0_0_0/.5)] hover:bg-card",
};

const sizes: Record<ButtonSize, string> = {
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className?: string): string {
  // `cn` doesn't merge utilities, so a ghost button placed on a dark band
  // (className sets text-papel) swaps its own light-surface colours out.
  const onDarkGhost = variant === "ghost" && !!className && /(^|\s)text-papel(\s|$)/.test(className);
  return cn(
    "group/btn inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-btn font-bold tracking-[-0.005em] transition-colors duration-200",
    "disabled:pointer-events-none disabled:opacity-60",
    onDarkGhost ? "hover:bg-papel/10" : variants[variant],
    sizes[size],
    className,
  );
}

type ButtonLinkProps = ComponentProps<"a"> & {
  href: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  iconRight?: ReactNode;
};

export function ButtonLink({
  href,
  variant,
  size,
  iconRight,
  className,
  children,
  target,
  rel,
  ...rest
}: ButtonLinkProps): JSX.Element {
  const external = href.startsWith("https://wa.me");
  return (
    <a
      href={href}
      target={external ? "_blank" : target}
      rel={external ? "noopener noreferrer" : rel}
      className={buttonClasses(variant, size, className)}
      {...rest}
    >
      {children}
      {iconRight ? (
        <span aria-hidden="true" className="inline-flex transition-transform duration-200 group-hover/btn:translate-x-0.5">
          {iconRight}
        </span>
      ) : null}
    </a>
  );
}

type ButtonProps = ComponentProps<"button"> & { variant?: ButtonVariant; size?: ButtonSize };

export function Button({ variant, size, className, type = "button", ...rest }: ButtonProps): JSX.Element {
  return <button type={type} className={buttonClasses(variant, size, className)} {...rest} />;
}
