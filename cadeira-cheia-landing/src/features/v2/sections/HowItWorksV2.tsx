import type { JSX } from "react";
import { TbHandFinger } from "react-icons/tb";
import { Icon } from "@/components/ui/Icon";
import { bookingDemo, howItWorks } from "@/features/landing/content";
import { BookingPhone } from "@/features/landing/mocks/BookingPhone";
import { PhoneFrame } from "@/features/landing/mocks/PhoneFrame";
import { v2HowItWorks } from "../content";
import { V2Heading } from "../components/ui";

export function HowItWorksV2(): JSX.Element {
  return (
    <section
      id="como-funciona"
      aria-labelledby="como-funciona-title"
      className="relative isolate overflow-hidden bg-espresso-2 py-24 md:py-32"
    >
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div className="container-page grid items-center gap-16 lg:grid-cols-[1fr_auto] lg:gap-24">
        <div>
          <V2Heading id="como-funciona" eyebrow={howItWorks.eyebrow} title={howItWorks.title} lead={howItWorks.lead} />

          <ol className="mt-12 grid gap-4">
            {howItWorks.steps.map((step, i) => (
              <li
                key={step.title}
                className="group relative grid grid-cols-[auto_1fr] gap-x-5 rounded-[22px] border border-cream/10 bg-walnut/50 p-6 transition-[border-color,background-color,transform] duration-300 hover:border-brass/40 hover:bg-walnut motion-safe:hover:-translate-y-0.5"
              >
                <span
                  aria-hidden="true"
                  className="grid h-14 w-14 place-items-center rounded-full border border-brass/50 bg-espresso font-display text-2xl leading-none text-brass shadow-[0_0_0_6px_rgb(217_163_91/.06)] transition-shadow duration-300 group-hover:shadow-[0_0_0_8px_rgb(217_163_91/.12)]"
                >
                  {i + 1}
                </span>
                <div className="pt-1">
                  <h3 className="flex items-center gap-2 font-sans text-title font-bold text-cream">
                    <span className="sr-only">Passo {i + 1}: </span>
                    {step.title}
                    <Icon name={step.icon} className="h-5 w-5 text-brass" />
                  </h3>
                  <p className="mt-1.5 max-w-prose text-smoke">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <figure className="relative mx-auto flex flex-col items-center lg:mx-0">
          {/* Warm spotlight: lamp cone from above + pool of light on the "counter". */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 left-1/2 -z-10 h-[46rem] w-[34rem] max-w-[120vw] -translate-x-1/2 bg-[conic-gradient(from_180deg_at_50%_0%,transparent_155deg,rgb(217_163_91/.22)_180deg,transparent_205deg)] blur-2xl"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[34rem] w-[34rem] max-w-[120vw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgb(217_163_91/.30),rgb(122_42_30/.25)_55%,transparent)] motion-safe:animate-flicker"
          />
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-6 left-1/2 -z-10 h-10 w-64 -translate-x-1/2 rounded-[50%] bg-black/70 blur-xl"
          />

          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-brass/40 bg-espresso/60 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-brass backdrop-blur">
            <TbHandFinger aria-hidden="true" className="h-4 w-4" />
            {v2HowItWorks.spotlightNote}
          </p>
          <PhoneFrame
            label="Demonstração do agendamento online"
            className="relative ring-1 ring-brass/30 shadow-[0_50px_100px_-30px_rgb(0_0_0/.9),0_0_80px_-20px_rgb(217_163_91/.35)]"
          >
            <BookingPhone content={bookingDemo} />
          </PhoneFrame>
          <figcaption className="mt-7 max-w-[300px] text-center text-sm text-smoke">{howItWorks.demoCaption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
