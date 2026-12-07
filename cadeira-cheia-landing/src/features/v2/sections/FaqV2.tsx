import Image from "next/image";
import type { JSX } from "react";
import { TbBrandWhatsapp, TbPlus } from "react-icons/tb";
import { faq } from "@/features/landing/content";
import { V2ButtonLink, V2Heading } from "../components/ui";
import { v2Photo } from "../photos";

export function FaqV2(): JSX.Element {
  const pole = v2Photo("barber-pole");
  return (
    <section
      id="perguntas"
      aria-labelledby="perguntas-title"
      className="on-light relative isolate overflow-hidden bg-parchment py-24 text-sepia md:py-32"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-grain opacity-80" />
      <div className="container-page grid gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <V2Heading id="perguntas" tone="light" eyebrow={faq.eyebrow} title={faq.title} lead={faq.lead} />
          <V2ButtonLink
            href={faq.contactCta.href}
            variant="ink"
            size="lg"
            className="mt-8"
            iconRight={<TbBrandWhatsapp className="h-5 w-5" />}
          >
            {faq.contactCta.label}
          </V2ButtonLink>
          {pole ? (
            <div className="relative mt-10 hidden aspect-[5/4] max-w-sm overflow-hidden rounded-[26px] shadow-paper ring-1 ring-sepia/15 lg:block">
              <Image src={pole.src} alt={pole.alt} fill sizes="24rem" className="object-cover" />
            </div>
          ) : null}
        </div>

        <div className="border-t border-sepia/20">
          {faq.items.map((item) => (
            <details key={item.q} name="faq-v2" className="group border-b border-sepia/20">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-[1.3125rem] leading-snug text-espresso transition-colors hover:text-oxblood [&::-webkit-details-marker]:hidden">
                {item.q}
                <span
                  aria-hidden="true"
                  className="grid h-10 w-10 shrink-0 place-items-center rounded-full border border-sepia/25 text-oxblood transition-[transform,background-color,color] duration-300 group-open:rotate-45 group-open:bg-oxblood group-open:text-parchment"
                >
                  <TbPlus className="h-5 w-5" />
                </span>
              </summary>
              <div className="max-w-prose pb-6 pr-14">
                {item.a.split("\n\n").map((para) => (
                  <p key={para} className="mt-0 pb-3 text-sepia last:pb-0">
                    {para}
                  </p>
                ))}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
