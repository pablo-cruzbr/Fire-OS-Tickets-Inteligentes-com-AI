import type { JSX } from "react";
import { agenda } from "@/features/landing/content";
import { AgendaDay } from "@/features/landing/mocks/AgendaDay";
import { v2Agenda } from "../content";
import { V2Checks, V2Heading } from "../components/ui";

/** Agenda on a dark walnut "counter": the light agenda card sits on wood under a warm lamp. */
export function AgendaV2(): JSX.Element {
  return (
    <section id="agenda" aria-labelledby="agenda-title" className="bg-walnut-wood relative isolate overflow-hidden py-24 md:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_70%_40%,rgb(217_163_91/.16),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgb(18_11_7/.75)_100%)]"
      />
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-50" />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
        <div>
          <V2Heading id="agenda" eyebrow={agenda.eyebrow} title={agenda.title} lead={agenda.lead} />
          <V2Checks items={agenda.bullets} className="mt-10 flex-col gap-y-4 text-base font-medium" />
          <p className="mt-10 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.22em] text-smoke">
            <span aria-hidden="true" className="h-px w-10 bg-brass/60" />
            {v2Agenda.woodNote}
          </p>
        </div>

        <div className="relative min-w-0">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 -z-10 rounded-[36px] bg-[radial-gradient(closest-side,rgb(217_163_91/.25),transparent)] blur-2xl"
          />
          <div className="rounded-[28px] bg-cream/10 p-2 shadow-deep ring-1 ring-cream/15 backdrop-blur-sm sm:p-3 [&>figure>p]:text-cream motion-safe:transition-transform motion-safe:duration-500 lg:-rotate-1 lg:hover:rotate-0">
            <AgendaDay demo={agenda.demo} />
          </div>
        </div>
      </div>
    </section>
  );
}
