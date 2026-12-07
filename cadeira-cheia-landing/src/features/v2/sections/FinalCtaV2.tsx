import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { JSX } from "react";
import { TbArrowRight, TbBrandWhatsapp } from "react-icons/tb";
import { v2FinalCta } from "../content";
import { V2ButtonLink, V2Checks, V2Eyebrow } from "../components/ui";

const hasCtaVideo = () => fs.existsSync(path.join(process.cwd(), "public/videos/final-cta.mp4"));

export function FinalCtaV2(): JSX.Element {
  const video = hasCtaVideo();
  return (
    <section
      id="teste-gratis"
      aria-labelledby="teste-gratis-title"
      className="relative isolate flex min-h-[85svh] items-center overflow-hidden bg-espresso"
    >
      <div className="absolute inset-0 -z-20">
        {/* Photo: shown under reduced motion (or when there is no video). */}
        <Image
          src={v2FinalCta.image.src}
          alt={v2FinalCta.image.alt}
          fill
          sizes="100vw"
          className={video ? "hidden object-cover object-[60%_35%] motion-reduce:block" : "object-cover object-[60%_35%]"}
        />
        {video ? (
          <video
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[35%_50%] motion-reduce:hidden"
          >
            <source src="/videos/final-cta.mp4" type="video/mp4" />
          </video>
        ) : null}
      </div>
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-[#3b1a0b] opacity-35 mix-blend-multiply" />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-espresso/95 via-espresso/75 to-espresso/20 max-md:via-espresso/85 max-md:to-espresso/60"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_70%_50%,transparent_30%,rgb(18_11_7/.85)_100%)]"
      />
      <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-10 h-40 bg-linear-to-b from-espresso to-transparent" />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-70 mix-blend-overlay" />

      <div className="container-page py-28">
        <div className="max-w-2xl">
          <V2Eyebrow>{v2FinalCta.eyebrow}</V2Eyebrow>
          <h2 id="teste-gratis-title" className="mt-6 font-display text-display text-cream">
            {v2FinalCta.title}
          </h2>
          <p className="mt-7 max-w-xl text-lead text-cream/85">{v2FinalCta.lead}</p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <V2ButtonLink
              href={v2FinalCta.primaryCta.href}
              variant="brass"
              size="lg"
              iconRight={<TbArrowRight className="h-5 w-5" />}
            >
              {v2FinalCta.primaryCta.label}
            </V2ButtonLink>
            <V2ButtonLink
              href={v2FinalCta.secondaryCta.href}
              variant="glass"
              size="lg"
              iconRight={<TbBrandWhatsapp className="h-5 w-5" />}
            >
              {v2FinalCta.secondaryCta.label}
            </V2ButtonLink>
          </div>
          <V2Checks items={v2FinalCta.checks} className="mt-9" />
        </div>
      </div>
    </section>
  );
}
