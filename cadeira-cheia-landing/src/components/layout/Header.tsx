import type { JSX } from "react";
import { TbArrowRight } from "react-icons/tb";
import { Logo } from "@/components/brand/Logo";
import { ButtonLink } from "@/components/ui";
import { nav } from "@/features/landing/content";
import { MobileMenu } from "./MobileMenu";

export function Header(): JSX.Element {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-papel/85 backdrop-blur-md supports-[backdrop-filter]:bg-papel/75">
      <div className="container-page relative flex h-16 items-center gap-4 lg:h-[72px]">
        <a href="/" aria-label="Cortaí, início" className="-ml-1 inline-flex min-h-11 items-center rounded-btn px-1">
          <Logo />
        </a>

        <nav aria-label="Principal" className="mx-auto hidden lg:flex">
          <ul className="flex items-center gap-1">
            {nav.items.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="inline-flex h-11 items-center rounded-btn px-3 text-sm font-semibold text-ink/80 transition-colors hover:text-couro"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <ButtonLink href={nav.login.href} variant="ghost" className="max-sm:hidden">
            {nav.login.label}
          </ButtonLink>
          <ButtonLink href={nav.cta.href} variant="primary" className="max-[419px]:hidden max-sm:px-4">
            {/* Short label on phones and at lg–xl, where the 5 nav links leave less room. */}
            <span className="max-sm:hidden lg:max-xl:hidden">{nav.cta.label}</span>
            <span className="hidden max-sm:inline lg:max-xl:inline">{nav.ctaShort}</span>
            <TbArrowRight aria-hidden="true" className="h-4 w-4 max-sm:hidden lg:max-xl:hidden" />
          </ButtonLink>
          <MobileMenu
            items={nav.items}
            login={nav.login}
            cta={nav.cta}
            openLabel={nav.menuOpenLabel}
            closeLabel={nav.menuCloseLabel}
          />
        </div>
      </div>
    </header>
  );
}
