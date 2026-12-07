import type { JSX } from "react";
import { TbArrowBackUp, TbArrowUpRight } from "react-icons/tb";
import { Logo } from "@/components/brand/Logo";
import { footer, links } from "@/features/landing/content";
import { v2Footer, v2Nav } from "../content";

export function V2Footer(): JSX.Element {
  const year = new Date().getFullYear();
  return (
    <footer className="relative isolate overflow-hidden bg-espresso text-smoke">
      <div aria-hidden="true" className="bg-pole-fine h-1 opacity-70" />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-80 w-[60rem] max-w-[140vw] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(217_163_91/.12),transparent)]"
      />

      <div className="container-page grid gap-12 py-16 md:grid-cols-[1.4fr_1fr_1fr] md:py-20">
        <div>
          <Logo tone="papel" />
          <p className="mt-5 max-w-sm font-display text-2xl leading-snug text-cream">{footer.tagline}</p>
          <a
            href={links.signup}
            className="mt-6 inline-flex h-11 items-center gap-1.5 text-sm font-bold text-brass transition-colors hover:text-brass-2"
          >
            Testar 14 dias grátis
            <TbArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </a>
        </div>

        {footer.columns.map((col) => (
          <nav key={col.title} aria-label={col.title}>
            <h2 className="font-sans text-xs font-bold uppercase tracking-[0.22em] text-brass">{col.title}</h2>
            <ul className="mt-4 space-y-1">
              {col.links.map((l) => {
                const external = l.href.startsWith("https://wa.me");
                return (
                  <li key={l.label}>
                    <a
                      href={l.href}
                      target={external ? "_blank" : undefined}
                      rel={external ? "noopener noreferrer" : undefined}
                      className="inline-flex min-h-11 items-center text-cream/85 transition-colors hover:text-brass"
                    >
                      {l.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </nav>
        ))}
      </div>

      <div className="border-t border-cream/10">
        <div className="container-page flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>{footer.legal.replace("{ano}", String(year))}</p>
          <a
            href={v2Nav.versionLink.href}
            className="inline-flex min-h-11 items-center gap-1.5 font-semibold text-cream/85 transition-colors hover:text-brass"
          >
            <TbArrowBackUp aria-hidden="true" className="h-4 w-4" />
            {v2Nav.versionLink.label}
          </a>
        </div>
        <p className="container-page pb-8 text-xs text-smoke">{v2Footer.credits}</p>
      </div>
    </footer>
  );
}
