import Image from "next/image";
import type { JSX } from "react";
import { Badge, IconTile, Section, SectionHeading } from "@/components/ui";
import { features } from "@/features/landing/content";

export function FeaturesSection(): JSX.Element {
  return (
    <Section id="recursos" tone="papel" className="bg-grain">
      <SectionHeading
        id="recursos"
        eyebrow={features.eyebrow}
        title={features.title}
        lead={features.lead}
        align="center"
      />

      <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <li className="relative min-h-64 overflow-hidden rounded-card bg-ink shadow-card lg:row-span-2">
          <Image
            src={features.image.src}
            alt={features.image.alt}
            fill
            sizes="(min-width:1024px) 33vw, (min-width:640px) 50vw, 100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 rounded-card ring-1 ring-inset ring-ink/10" />
          <span aria-hidden="true" className="bg-pole absolute inset-x-0 top-0 h-1.5" />
        </li>

        {features.items.map((item) => (
          <li
            key={item.title}
            className="group flex flex-col rounded-card border border-line bg-card p-6 shadow-card transition-[border-color,box-shadow] duration-300 hover:border-line-strong hover:shadow-lift"
          >
            <div className="flex items-start justify-between gap-3">
              <IconTile name={item.icon} tone="poste" />
              <Badge tone={item.plan === "essencial" ? "neutral" : "couro"}>{features.planLabel[item.plan]}</Badge>
            </div>
            <h3 className="mt-5 font-sans text-title font-bold text-ink">{item.title}</h3>
            <p className="mt-2 text-[0.9375rem] leading-relaxed text-body">{item.text}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
