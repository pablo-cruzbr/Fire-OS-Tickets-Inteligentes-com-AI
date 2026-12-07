"use client";

import { useCallback, useEffect, useRef, useState, type JSX } from "react";
import { TbArrowBackUp, TbArrowUpRight, TbMenu2, TbX } from "react-icons/tb";
import type { V2Nav } from "../content";
import { v2ButtonClasses } from "./ui";

export function V2MobileMenu({ nav }: { nav: V2Nav }): JSX.Element {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const close = useCallback((returnFocus: boolean) => {
    setOpen(false);
    if (returnFocus) toggleRef.current?.focus();
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close(true);
    };
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => {
      if (mq.matches) close(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onChange);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onChange);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile-v2"
        aria-label={open ? "Fechar menu" : "Abrir menu"}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-cream transition-colors hover:bg-cream/10"
      >
        {open ? <TbX aria-hidden="true" className="h-6 w-6" /> : <TbMenu2 aria-hidden="true" className="h-6 w-6" />}
      </button>

      <div
        id="menu-mobile-v2"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-cream/10 bg-espresso/95 shadow-deep backdrop-blur-xl motion-safe:animate-fade-up"
      >
        <nav aria-label="Menu" className="container-page py-3">
          <ul className="flex flex-col divide-y divide-cream/10">
            {nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  className="flex h-12 items-center font-display text-xl text-cream transition-colors hover:text-brass"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={nav.login.href}
                onClick={() => close(false)}
                className="flex h-12 items-center justify-between text-base font-semibold text-brass"
              >
                {nav.login.label}
                <TbArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </li>
            <li>
              <a
                href={nav.versionLink.href}
                className="flex h-12 items-center gap-2 text-sm font-semibold text-smoke transition-colors hover:text-cream"
              >
                <TbArrowBackUp aria-hidden="true" className="h-5 w-5" />
                {nav.versionLink.label}
              </a>
            </li>
          </ul>
          <a
            href={nav.cta.href}
            onClick={() => close(false)}
            className={v2ButtonClasses("brass", "lg", "mb-2 mt-3 w-full")}
          >
            {nav.cta.label}
          </a>
        </nav>
      </div>
    </div>
  );
}
