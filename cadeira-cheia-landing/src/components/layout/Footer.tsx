import type { JSX } from "react";
import { Logo } from "@/components/brand/Logo";
import { footer } from "@/features/landing/content";

const PHOTO_CREDITS = "Ten, RDNE Stock project, Damian Barczak e Waves Barbershop (Unsplash e Pexels)";

export function Footer(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <footer className="tone-dark relative bg-ink text-papel/80">
      <div aria-hidden="true" className="bg-pole h-2" />
      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div className="flex max-w-sm flex-col gap-4">
          <a href="/" aria-label="Cortaí, voltar ao início" className="inline-flex w-fit">
            <Logo tone="papel" />
          </a>
          <p className="text-sm leading-relaxed text-papel/70">{footer.tagline}</p>
        </div>
        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <p className="text-eyebrow font-bold uppercase text-papel/60">{col.title}</p>
            <ul className="mt-4 flex flex-col">
              {col.links.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <li key={link.href + link.label}>
                    <a
                      href={link.href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className="inline-flex min-h-11 items-center text-sm font-semibold text-papel/85 transition-colors hover:text-papel"
                    >
                      {link.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-papel/10">
        <div className="container-page flex flex-col gap-2 py-6 text-xs text-papel/60 sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal.replace("{ano}", String(year))}</p>
          <p>
            <span className="font-semibold text-papel/70">Créditos das fotos:</span> {PHOTO_CREDITS}.
          </p>
        </div>
      </div>
    </footer>
  );
}
