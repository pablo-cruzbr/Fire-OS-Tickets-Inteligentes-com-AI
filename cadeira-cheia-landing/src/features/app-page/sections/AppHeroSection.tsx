import type { JSX, ReactNode } from "react";
import { TbArrowRight, TbDeviceMobileDown } from "react-icons/tb";
import { ButtonLink, Eyebrow } from "@/components/ui";
import { PhoneFrame } from "@/features/landing/mocks/PhoneFrame";
import { appHero } from "../content";
import { BarberAgendaScreen } from "../mocks/BarberAgendaScreen";
import { ClientBookingScreen } from "../mocks/ClientBookingScreen";
import { StoreBadges } from "../StoreBadges";

function highlightTitle(title: string, highlight: string): ReactNode {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <em className="text-couro italic">{highlight}</em>
      {title.slice(at + highlight.length)}
    </>
  );
}

export function AppHeroSection(): JSX.Element {
  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="bg-grain relative isolate overflow-hidden bg-papel pb-20 pt-14 md:pb-24 md:pt-20"
    >
      {/* warm glow behind the phones */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_55%_60%_at_78%_45%,rgb(224_169_94/.35),transparent_70%)]"
      />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-10">
        <div className="flex flex-col items-start">
          <span aria-hidden="true" className="bg-pole mb-6 h-1.5 w-16 rounded-chip" />
          <Eyebrow>{appHero.eyebrow}</Eyebrow>
          <h1 id="inicio-title" className="mt-5 max-w-[16ch] text-hero">
            {highlightTitle(appHero.title, appHero.titleHighlight)}
          </h1>
          <p className="mt-6 max-w-xl text-lead text-body">{appHero.lead}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink
              href={appHero.primaryCta.href}
              size="lg"
              iconRight={<TbArrowRight className="h-5 w-5" />}
            >
              {appHero.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={appHero.secondaryCta.href} variant="secondary" size="lg">
              <TbDeviceMobileDown aria-hidden="true" className="h-5 w-5" />
              {appHero.secondaryCta.label}
            </ButtonLink>
          </div>

          <StoreBadges className="mt-8" />
          <p className="mt-3 max-w-md text-sm text-muted">{appHero.pwaNote}</p>
        </div>

        {/* Two phones: barber (front) + client (behind). Mobile shows only the barber screen. */}
        <div className="relative mx-auto h-[650px] w-full max-w-[300px] sm:max-w-[560px]">
          <div className="absolute right-0 top-14 hidden w-[300px] rotate-[4deg] sm:block">
            <PhoneFrame label="Exemplo da página de agendamento do cliente">
              <ClientBookingScreen />
            </PhoneFrame>
          </div>
          <div className="absolute left-0 top-0 z-10 w-[300px] -rotate-2">
            <PhoneFrame label="Exemplo do app do barbeiro com a agenda do dia">
              <BarberAgendaScreen />
            </PhoneFrame>
          </div>
        </div>
      </div>
    </section>
  );
}
