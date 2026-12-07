import Image from "next/image";
import type { JSX } from "react";
import { IconTile, Section, SectionHeading } from "@/components/ui";
import { problem } from "@/features/landing/content";

export function ProblemSection(): JSX.Element {
  return (
    <Section id="problema" tone="ink" containerClassName="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
      <div className="relative">
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line shadow-lift ring-1 ring-ink/5">
          <Image
            src={problem.image.src}
            alt={problem.image.alt}
            fill
            sizes="(min-width:1024px) 50vw, 100vw"
            className="object-cover object-[30%_75%]"
          />
          <div aria-hidden="true" className="absolute inset-0 rounded-card ring-1 ring-inset ring-ink/10" />
        </div>
        <span
          aria-hidden="true"
          className="bg-pole absolute -bottom-3 left-8 h-6 w-24 rounded-chip shadow-card ring-4 ring-card"
        />
      </div>

      <div>
        <SectionHeading id="problema" eyebrow={problem.eyebrow} title={problem.title} lead={problem.lead} tone="dark" />
        <ul className="mt-10 flex flex-col">
          {problem.pains.map((pain) => (
            <li key={pain.title} className="flex gap-4 border-t border-line py-6 first:border-t-0 first:pt-0 sm:gap-5">
              <IconTile name={pain.icon} tone="couro" />
              <div>
                <h3 className="font-sans text-title font-bold text-papel">{pain.title}</h3>
                <p className="mt-1.5 text-papel/75">{pain.text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-6 border-l-2 border-ambar pl-5 font-display text-h3 text-ambar">{problem.closing}</p>
      </div>
    </Section>
  );
}
