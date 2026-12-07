import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { JSX, ReactNode } from "react";
import { TbArrowRight, TbCalendarEvent } from "react-icons/tb";
import { Badge, ButtonLink, CheckList, Eyebrow, statusTone } from "@/components/ui";
import { agenda, hero } from "@/features/landing/content";
import { WhatsAppBubble } from "@/features/landing/mocks/WhatsAppBubble";
import { cn } from "@/lib/cn";

const publicFile = (rel: string) => fs.existsSync(path.join(process.cwd(), "public", rel));

/** Renders `title` with `highlight` (an exact substring) set in italic rosé. */
function highlightTitle(title: string, highlight: string): ReactNode {
  const at = highlight ? title.indexOf(highlight) : -1;
  if (at < 0) return title;
  return (
    <>
      {title.slice(0, at)}
      <em className="text-ambar italic">{highlight}</em>
      {title.slice(at + highlight.length)}
    </>
  );
}

function AgendaChip({ className }: { className?: string }): JSX.Element {
  const { time, text, status } = hero.agendaChip;
  return (
    <div
      className={cn(
        "w-[248px] rounded-tile border border-line bg-card p-3 text-body shadow-lift",
        className,
      )}
    >
      <p className="flex items-center gap-1.5 text-[0.6875rem] font-bold uppercase tracking-[0.1em] text-muted">
        <TbCalendarEvent aria-hidden="true" className="h-3.5 w-3.5" />
        {agenda.demo.dateLabel}
      </p>
      <div className="mt-2 flex items-center gap-3 rounded-[10px] border-l-[3px] border-poste bg-papel py-2 pl-3 pr-2.5">
        <span className="font-display text-2xl leading-none text-ink">{time}</span>
        <span className="min-w-0 flex-1 truncate text-sm font-bold text-ink">{text}</span>
        <Badge tone={statusTone[status]}>{agenda.demo.statusLabels[status]}</Badge>
      </div>
    </div>
  );
}

export function HeroSection(): JSX.Element {
  const hasVideo = publicFile("videos/hero.mp4");
  const hasWebm = hasVideo && publicFile("videos/hero.webm");

  return (
    <section
      id="inicio"
      aria-labelledby="inicio-title"
      className="tone-dark relative isolate flex min-h-[88svh] items-center overflow-hidden bg-ink"
    >
      {/* Background media: still image is the poster, fallback and reduced-motion view. */}
      <div className="absolute inset-0 -z-10">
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

      {/* Scrims keep text AA on any frame. */}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-r from-ink/90 via-madeira/60 to-madeira/10" />
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-linear-to-t from-ink/85 via-ink/45 to-ink/30 lg:hidden" />
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-t from-ink/60 to-transparent max-lg:hidden" />

      <div className="container-page grid items-center gap-10 py-20 sm:py-24 lg:grid-cols-[1.1fr_.9fr]">
        <div className="relative flex flex-col items-start motion-safe:animate-fade-up">
          <span
            aria-hidden="true"
            className="bg-pole absolute -left-5 top-1 bottom-1 hidden w-1.5 rounded-chip opacity-90 xl:-left-8 lg:block"
          />
          <Eyebrow tone="dark">{hero.eyebrow}</Eyebrow>
          <h1 id="inicio-title" className="mt-5 max-w-[15ch] text-hero text-papel">
            {highlightTitle(hero.title, hero.titleHighlight)}
          </h1>
          <p className="mt-6 max-w-xl text-lead text-papel/85">{hero.lead}</p>

          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink
              href={hero.primaryCta.href}
              variant="onDark"
              size="lg"
              iconRight={<TbArrowRight className="h-5 w-5" />}
            >
              {hero.primaryCta.label}
            </ButtonLink>
            <ButtonLink
              href={hero.secondaryCta.href}
              variant="ghost"
              size="lg"
              className="border border-papel/40 text-papel backdrop-blur-sm"
            >
              {hero.secondaryCta.label}
            </ButtonLink>
          </div>

          <CheckList items={hero.checks} tone="dark" inline className="mt-8" />

          <WhatsAppBubble compact message={hero.bubble} className="mt-10 w-full max-w-[320px] shadow-lift lg:hidden" />
        </div>

        <div className="relative hidden h-[420px] lg:block">
          <AgendaChip className="absolute right-0 top-2 motion-safe:animate-fade-up [animation-delay:200ms]" />
          <WhatsAppBubble
            compact
            message={hero.bubble}
            className="absolute bottom-2 left-0 w-[300px] shadow-lift motion-safe:animate-fade-up [animation-delay:350ms]"
          />
        </div>
      </div>

      <div aria-hidden="true" className="bg-pole absolute inset-x-0 bottom-0 h-1.5 opacity-90" />
    </section>
  );
}
