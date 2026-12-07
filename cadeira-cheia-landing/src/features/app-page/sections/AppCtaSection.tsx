import Image from "next/image";
import type { JSX } from "react";
import { TbArrowRight } from "react-icons/tb";
import { ButtonLink, CheckList, Eyebrow } from "@/components/ui";
import { appCta as s } from "../content";

export function AppCtaSection(): JSX.Element {
  return (
    <section
      id="teste-gratis"
      aria-labelledby="teste-gratis-title"
      className="section-y tone-dark relative isolate overflow-hidden bg-couro text-papel/90"
    >
      <div aria-hidden="true" className="bg-pole absolute inset-x-0 top-0 h-2" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_70%_60%_at_20%_10%,rgb(255_255_255/.09),transparent_60%),radial-gradient(ellipse_80%_70%_at_100%_100%,rgb(29_23_22/.45),transparent_70%)]"
      />

      <div className="container-page grid items-center gap-12 lg:grid-cols-[1.2fr_.8fr] lg:gap-16">
        <div className="flex flex-col items-start">
          <Eyebrow tone="dark">{s.eyebrow}</Eyebrow>
          <h2 id="teste-gratis-title" className="mt-5 max-w-[18ch] text-h2 text-papel">
            {s.title}
          </h2>
          <p className="mt-5 max-w-xl text-lead text-papel/85">{s.lead}</p>
          <div className="mt-9 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <ButtonLink href={s.primaryCta.href} variant="onDark" size="lg" iconRight={<TbArrowRight className="h-5 w-5" />}>
              {s.primaryCta.label}
            </ButtonLink>
            <ButtonLink href={s.secondaryCta.href} variant="ghost" size="lg" className="border border-papel/40 text-papel">
              {s.secondaryCta.label}
            </ButtonLink>
          </div>
          <CheckList items={s.checks} tone="dark" inline className="mt-8" />
        </div>

        <div className="relative mx-auto w-full max-w-md max-sm:hidden">
          <div className="relative aspect-square overflow-hidden rounded-card shadow-[0_40px_80px_-32px_rgb(0_0_0/.6)] ring-1 ring-papel/20">
            <Image
              src={s.image.src}
              alt={s.image.alt}
              fill
              sizes="(min-width:1024px) 35vw, 100vw"
              className="object-cover object-[50%_35%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
