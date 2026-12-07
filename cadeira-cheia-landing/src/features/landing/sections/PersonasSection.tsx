import fs from "node:fs";
import path from "node:path";
import Image from "next/image";
import type { JSX } from "react";
import { Badge, IconTile, Section, SectionHeading } from "@/components/ui";
import { personas, pricing, type ImageRef } from "@/features/landing/content";

const SMILE: ImageRef = {
  src: "/images/barber-smile.webp",
  alt: "Barbeiro sorrindo ao lado da cadeira na própria barbearia",
};

export function PersonasSection(): JSX.Element {
  const hasSmile = fs.existsSync(path.join(process.cwd(), "public/images/barber-smile.webp"));
  const image = hasSmile ? SMILE : personas.image;
  const planName = (id: string) => pricing.plans.find((p) => p.id === id)?.name;

  return (
    <Section id="para-quem" tone="card" containerClassName="grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
      <div className="flex flex-col gap-10 self-start lg:sticky lg:top-24">
        <SectionHeading id="para-quem" eyebrow={personas.eyebrow} title={personas.title} lead={personas.lead} />
        <div className="relative aspect-[4/3] overflow-hidden rounded-card bg-line shadow-lift">
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width:1024px) 40vw, 100vw"
            className={hasSmile ? "object-cover object-[50%_25%]" : "object-cover"}
          />
          <div aria-hidden="true" className="absolute inset-0 rounded-card ring-1 ring-inset ring-ink/10" />
        </div>
      </div>

      <ul className="flex flex-col gap-4">
        {personas.items.map((persona) => {
          const plan = persona.plan ? planName(persona.plan) : undefined;
          return (
            <li
              key={persona.id}
              className="flex gap-5 rounded-card border border-line bg-papel/40 p-6 transition-colors duration-300 hover:border-line-strong hover:bg-card sm:p-7"
            >
              <IconTile name={persona.icon} tone="couro" className="max-sm:hidden" />
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-3 sm:block">
                  <IconTile name={persona.icon} tone="couro" className="sm:hidden" />
                  <div>
                    <h3 className="text-h3">{persona.title}</h3>
                    <p className="mt-0.5 text-sm font-semibold text-muted">{persona.subtitle}</p>
                  </div>
                </div>
                <p className="mt-3 text-body">{persona.text}</p>
                {plan ? (
                  <p className="mt-4 flex flex-wrap items-center gap-2 border-t border-dashed border-line-strong pt-4 text-sm font-semibold text-muted">
                    {personas.planPrefix}
                    <Badge tone="couro">{plan}</Badge>
                  </p>
                ) : null}
              </div>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}
