import { Icon, Section, SectionHeading } from "@/components/ui";
import { bookingDemo, howItWorks } from "@/features/landing/content";
import { BookingPhone } from "@/features/landing/mocks/BookingPhone";
import { PhoneFrame } from "@/features/landing/mocks/PhoneFrame";

export function HowItWorksSection() {
  return (
    <Section id="como-funciona" tone="papel" containerClassName="grid items-center gap-14 lg:grid-cols-[1fr_auto]">
      <div>
        <SectionHeading
          id="como-funciona"
          eyebrow={howItWorks.eyebrow}
          title={howItWorks.title}
          lead={howItWorks.lead}
        />

        <ol className="mt-10 space-y-0">
          {howItWorks.steps.map((step, i) => {
            const last = i === howItWorks.steps.length - 1;
            return (
              <li key={step.title} className="relative grid grid-cols-[48px_1fr] gap-x-5">
                {!last && (
                  <span
                    aria-hidden
                    className="absolute bottom-0 left-6 top-14 -translate-x-px border-l-2 border-dashed border-line-strong"
                  />
                )}
                <span
                  aria-hidden
                  className="grid h-12 w-12 place-items-center rounded-full border border-line-strong bg-card font-display text-2xl leading-none text-couro shadow-card"
                >
                  {i + 1}
                </span>
                <div className={last ? "pt-2" : "pb-9 pt-2"}>
                  <h3 className="flex items-center gap-2 font-sans text-title font-bold text-ink">
                    <span className="sr-only">Passo {i + 1}: </span>
                    {step.title}
                    <Icon name={step.icon} className="h-5 w-5 shrink-0 text-poste" />
                  </h3>
                  <p className="mt-1.5 max-w-prose text-body">{step.text}</p>
                </div>
              </li>
            );
          })}
        </ol>
      </div>

      <figure className="mx-auto flex flex-col items-center lg:mx-0">
        <div className="relative">
          <span
            aria-hidden
            className="absolute -inset-x-4 -inset-y-8 sm:-inset-x-10 rounded-[48px] bg-[radial-gradient(closest-side,var(--color-couro-50),transparent)]"
          />
          <PhoneFrame label="Demonstração do agendamento online" className="relative">
            <BookingPhone content={bookingDemo} />
          </PhoneFrame>
        </div>
        <figcaption className="mt-5 max-w-[300px] text-center text-sm text-muted">
          {howItWorks.demoCaption}
        </figcaption>
      </figure>
    </Section>
  );
}
