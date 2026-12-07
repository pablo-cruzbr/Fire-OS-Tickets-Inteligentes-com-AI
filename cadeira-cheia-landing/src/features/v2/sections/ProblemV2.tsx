import Image from "next/image";
import type { JSX } from "react";
import { Icon } from "@/components/ui/Icon";
import { problem } from "@/features/landing/content";
import { v2Problem } from "../content";
import { V2Eyebrow } from "../components/ui";

export function ProblemV2(): JSX.Element {
  return (
    <section
      id="problema"
      aria-labelledby="problema-title"
      className="relative isolate overflow-hidden bg-espresso py-24 md:py-32"
    >
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="container-page grid items-center gap-14 lg:grid-cols-[.95fr_1.05fr] lg:gap-20">
        <div className="relative">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[28px] shadow-deep ring-1 ring-cream/10">
            <Image
              src={problem.image.src}
              alt={problem.image.alt}
              fill
              sizes="(min-width:1024px) 45vw, 100vw"
              className="object-cover object-[30%_75%] sepia-[.25] saturate-[.9]"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-espresso/85 via-transparent to-transparent" />
            <p className="absolute inset-x-6 bottom-6 font-display text-[clamp(1.5rem,1.1rem+1.4vw,2.25rem)] leading-tight text-cream">
              {v2Problem.closing}
            </p>
          </div>
          <span
            aria-hidden="true"
            className="absolute -left-3 top-10 -z-10 h-2/3 w-2/3 rounded-[28px] bg-oxblood/40 blur-3xl"
          />
        </div>

        <div>
          <V2Eyebrow>{problem.eyebrow}</V2Eyebrow>
          <h2 id="problema-title" className="mt-5 font-display text-h2x text-cream">
            {v2Problem.title}
          </h2>
          <p className="mt-5 max-w-xl text-lead text-smoke">{problem.lead}</p>

          <ol className="mt-12 divide-y divide-cream/10 border-y border-cream/10">
            {problem.pains.map((pain, i) => (
              <li key={pain.title} className="group grid grid-cols-[3.5rem_1fr] gap-x-5 py-7">
                <span
                  aria-hidden="true"
                  className="font-display text-5xl leading-none text-brass/80 transition-colors group-hover:text-brass"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="flex items-center gap-2.5 font-sans text-title font-bold text-cream">
                    <Icon name={pain.icon} className="h-5 w-5 text-brass" />
                    {pain.title}
                  </h3>
                  <p className="mt-2 text-smoke">{pain.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
