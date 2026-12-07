import type { JSX } from "react";
import { TbArrowBackUp } from "react-icons/tb";
import { Logo } from "@/components/brand/Logo";
import { v2Nav } from "../content";
import { V2ButtonLink } from "./ui";
import { V2MobileMenu } from "./V2MobileMenu";

/** Fixed translucent espresso bar that floats over the hero video. */
export function V2Header(): JSX.Element {
  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="border-b border-cream/10 bg-espresso/70 backdrop-blur-xl backdrop-saturate-150">
        <div className="container-page relative flex h-16 items-center gap-4 lg:h-[72px]">
          <a href="#inicio" aria-label="Cortaí, início" className="-ml-1 rounded-full p-1">
            <Logo tone="papel" />
          </a>

          <a
            href={v2Nav.versionLink.href}
            className="hidden h-11 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-smoke transition-colors hover:text-cream sm:inline-flex"
          >
            <TbArrowBackUp aria-hidden="true" className="h-4 w-4" />
            {v2Nav.versionLink.short}
          </a>

          <nav aria-label="Principal" className="ml-auto hidden lg:block">
            <ul className="flex items-center">
              {v2Nav.items.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="relative inline-flex h-11 items-center px-3 text-sm font-semibold text-cream/80 transition-colors after:absolute after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:scale-x-0 after:bg-brass after:transition-transform after:duration-300 hover:text-cream hover:after:scale-x-100"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="ml-auto flex items-center gap-1 lg:ml-2">
            <a
              href={v2Nav.login.href}
              className="hidden h-11 items-center rounded-full px-4 text-sm font-bold text-cream transition-colors hover:bg-cream/10 sm:inline-flex"
            >
              {v2Nav.login.label}
            </a>
            <V2ButtonLink href={v2Nav.cta.href} variant="brass" className="px-4 max-[419px]:hidden sm:px-5">
              <span className="sm:hidden">{v2Nav.ctaShort}</span>
              <span className="hidden sm:inline">{v2Nav.cta.label}</span>
            </V2ButtonLink>
            <V2MobileMenu nav={v2Nav} />
          </div>
        </div>
      </div>
      <div aria-hidden="true" className="bg-pole-fine h-[2px] opacity-60" />
    </header>
  );
}
