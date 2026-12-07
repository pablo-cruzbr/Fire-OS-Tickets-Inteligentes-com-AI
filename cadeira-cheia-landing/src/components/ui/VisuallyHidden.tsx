import type { JSX, ReactNode } from "react";

export function VisuallyHidden({
  children,
  as: Tag = "span",
}: {
  children: ReactNode;
  as?: "span" | "legend" | "div";
}): JSX.Element {
  return <Tag className="sr-only">{children}</Tag>;
}
