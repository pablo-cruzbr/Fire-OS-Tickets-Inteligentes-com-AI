import Image from "next/image";
import type { JSX } from "react";
import { Section, SectionHeading } from "@/components/ui";
import { barberSection as s } from "../content";
import { FeatureList } from "../FeatureList";

export function BarberSection(): JSX.Element {
  return (
    <Section id="para-o-barbeiro" tone="card" containerClassName="grid items-center gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
      <div className="relative">
        <div className="relative aspect-[4/5] overflow-hidden rounded-card shadow-lift ring-1 ring-ink/5">
          <Image
            src={s.image.src}
            alt={s.image.alt}
            fill
            sizes="(min-width:1024px) 40vw, 100vw"
            className="object-cover object-[50%_35%]"
          />
        </div>
        <span aria-hidden="true" className="bg-pole absolute -left-3 bottom-12 h-24 w-3 rounded-chip ring-2 ring-card" />
      </div>

      <div>
        <SectionHeading id="para-o-barbeiro" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <FeatureList items={s.items} planLabel={s.planLabel} className="mt-10" />
      </div>
    </Section>
  );
}
