import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { JSX, ReactNode } from "react";
import { TbArrowRight, TbBellRinging, TbCalendarEvent } from "react-icons/tb";
import { agenda, hero } from "@/features/landing/content";
import { WhatsAppBubble } from "@/features/landing/mocks/WhatsAppBubble";
import { cn } from "@/lib/cn";
import { v2Hero } from "../content";
import { highlight, V2ButtonLink, V2Checks, V2Eyebrow } from "../components/ui";

const publicFile = (rel: string) => fs.existsSync(path.join(process.cwd(), "public", rel));

/** Glassy agenda chip floating over the film. */
function GlassAgendaChip({ className }: { className?: string }): JSX.Element {
  const { time, text, status } = hero.agendaChip;
  return (
    <div
      className={cn(
        "w-[272px] rounded-[22px] bg-espresso/55 p-4 text-cream shadow-deep ring-1 ring-cream/15 backdrop-blur-xl",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.16em] text-smoke">
        <TbCalendarEvent aria-hidden="true" className="h-3.5 w-3.5 text-brass" />
        {agenda.demo.dateLabel}
      </p>
      <div className="mt-3 flex items-center gap-3 rounded-2xl bg-cream/[0.07] py-2.5 pl-3 pr-2.5 ring-1 ring-inset ring-cream/10">
        <span className="font-display text-[1.75rem] leading-none text-cream">{time}</span>
        <span className="min-w-0 flex-1 truncate text-sm font-bold">{text}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-brass/15 px-2.5 py-1 text-[0.6875rem] font-bold text-brass ring-1 ring-inset ring-brass/40">
          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-brass" />
          {agenda.demo.statusLabels[status]}
        </span>
      </div>
      <p className="mt-3 flex items-center gap-1.5 text-xs text-smoke">
        <TbBellRinging aria-hidden="true" className="h-4 w-4 text-brass" />
        Lembrete no WhatsApp 2 horas antes
      </p>
    </div>
  );
}

function GlassFrame({ children, className }: { children: ReactNode; className?: string }): JSX.Element {
  return (
    <div className={cn("rounded-[24px] bg-cream/10 p-2 shadow-deep ring-1 ring-cream/20 backdrop-blur-md", className)}>
      {children}
    </div>
  );
}

export function HeroV2(): JSX.Element {
  const hasVideo = publicFile("videos/hero.mp4");
  const hasWebm = hasVideo && publicFile("videos/hero.webm");

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-espresso"
    >
      {/* Film: still image is poster, fallback and reduced-motion view. */}
      <div className="absolute inset-0 -z-20">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          sizes="100vw"
          className="object-cover object-[70%_50%]"
        />
        {hasVideo ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            poster={hero.image.src}
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[70%_50%] motion-reduce:hidden"
          >
            {hasWebm ? <source src="/videos/hero.webm" type="video/webm" /> : null}
            <source src="/videos/hero.mp4" type="video/mp4" />
          </video>
        ) : null}
      </div>

      {/* Colour grade, vignette, lamp glow, grain. Together they keep text AA on any frame. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#3b1a0b] opacity-35 mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-espresso/95 via-espresso/70 to-espresso/5 max-lg:via-espresso/80 max-lg:to-espresso/55"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_70%_at_65%_45%,transparent_35%,rgb(18_11_7/.9)_100%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_82%_8%,rgb(217_163_91/.28),transparent_38%)] mix-blend-screen motion-safe:animate-flicker"
      />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-56 bg-linear-to-t from-espresso to-transparent" />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-70 mix-blend-overlay" />

      <div className="container-page grid w-full items-center gap-12 pb-24 pt-32 lg:grid-cols-[1.15fr_.85fr] lg:pb-28 lg:pt-36">
        <div className="flex flex-col items-start">
          <V2Eyebrow className="motion-safe:animate-rise">{v2Hero.eyebrow}</V2Eyebrow>
          <h1
            id="inicio-title"
            className="mt-6 max-w-[13ch] font-display text-display text-cream [text-shadow:0_2px_30px_rgb(18_11_7/.6)] motion-safe:animate-rise motion-safe:[animation-delay:120ms]"
          >
            {highlight(v2Hero.title, v2Hero.titleHighlight)}
          </h1>
          <p className="mt-7 max-w-xl text-lead text-cream/85 motion-safe:animate-rise motion-safe:[animation-delay:240ms]">
            {v2Hero.lead}
          </p>

          <div className="mt-10 flex w-full flex-col gap-3 sm:w-auto sm:flex-row motion-safe:animate-rise motion-safe:[animation-delay:360ms]">
            <V2ButtonLink
              href={v2Hero.primaryCta.href}
              variant="brass"
              size="lg"
              iconRight={<TbArrowRight className="h-5 w-5" />}
            >
              {v2Hero.primaryCta.label}
            </V2ButtonLink>
            <V2ButtonLink href={v2Hero.secondaryCta.href} variant="glass" size="lg">
              {v2Hero.secondaryCta.label}
            </V2ButtonLink>
          </div>

          <V2Checks items={v2Hero.checks} className="mt-9 motion-safe:animate-rise motion-safe:[animation-delay:480ms]" />

          <GlassFrame className="mt-12 w-full max-w-[336px] lg:hidden">
            <WhatsAppBubble compact message={hero.bubble} className="max-w-none shadow-none" />
          </GlassFrame>
        </div>

        <div className="relative hidden h-[460px] lg:block">
          <div className="absolute right-0 top-0 motion-safe:animate-rise motion-safe:[animation-delay:500ms]">
            <GlassAgendaChip className="motion-safe:animate-float-slow" />
          </div>
          <div className="absolute bottom-0 left-0 motion-safe:animate-rise motion-safe:[animation-delay:700ms]">
            <GlassFrame className="w-[320px] -rotate-2 motion-safe:animate-float">
              <WhatsAppBubble compact message={hero.bubble} className="max-w-none shadow-none" />
            </GlassFrame>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[0.6875rem] font-bold uppercase tracking-[0.3em] text-smoke md:flex"
      >
        {v2Hero.scrollCue}
        <span className="relative h-10 w-px overflow-hidden bg-cream/20">
          <span className="absolute inset-x-0 top-0 h-1/2 bg-brass motion-safe:animate-[float_2.4s_ease-in-out_infinite]" />
        </span>
      </div>
    </section>
  );
}
