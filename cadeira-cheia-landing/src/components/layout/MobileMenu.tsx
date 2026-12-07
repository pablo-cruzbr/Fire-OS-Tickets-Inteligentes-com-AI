"use client";

import { useCallback, useEffect, useRef, useState, type JSX } from "react";
import { TbArrowUpRight, TbMenu2, TbX } from "react-icons/tb";
import { ButtonLink } from "@/components/ui/Button";
import type { Cta, NavItem } from "@/features/landing/content";

export function MobileMenu({
  items,
  login,
  cta,
  openLabel,
  closeLabel,
}: {
  items: NavItem[];
  login: Cta;
  cta: Cta;
  openLabel: string;
  closeLabel: string;
}): JSX.Element {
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
    const onResize = () => {
      if (mq.matches) close(false);
    };
    document.addEventListener("keydown", onKey);
    mq.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("keydown", onKey);
      mq.removeEventListener("change", onResize);
    };
  }, [open, close]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? closeLabel : openLabel}
        onClick={() => setOpen((v) => !v)}
        className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-btn text-ink transition-colors hover:bg-ink/5"
      >
        {open ? <TbX aria-hidden="true" className="h-6 w-6" /> : <TbMenu2 aria-hidden="true" className="h-6 w-6" />}
      </button>

      <div
        id="menu-mobile"
        hidden={!open}
        className="absolute inset-x-0 top-full border-b border-line bg-card shadow-lift motion-safe:animate-fade-up"
      >
        <nav aria-label="Menu" className="container-page py-3">
          <ul className="flex flex-col divide-y divide-line">
            {items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => close(false)}
                  className="flex h-12 items-center justify-between text-base font-semibold text-ink transition-colors hover:text-couro"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={login.href}
                onClick={() => close(false)}
                className="flex h-12 items-center justify-between text-base font-semibold text-couro"
              >
                {login.label}
                <TbArrowUpRight aria-hidden="true" className="h-5 w-5" />
              </a>
            </li>
          </ul>
          <ButtonLink href={cta.href} size="lg" onClick={() => close(false)} className="mb-2 mt-3 w-full">
            {cta.label}
          </ButtonLink>
        </nav>
      </div>
    </div>
  );
}
