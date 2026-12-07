import { CheckList, Section, SectionHeading } from "@/components/ui";
import { agenda } from "@/features/landing/content";
import { AgendaDay } from "@/features/landing/mocks/AgendaDay";

export function AgendaSection() {
  return (
    <Section id="agenda" tone="ink" containerClassName="grid items-center gap-12 lg:grid-cols-[.8fr_1.2fr]">
      <div>
        <SectionHeading id="agenda" eyebrow={agenda.eyebrow} title={agenda.title} lead={agenda.lead} tone="dark" />
        <CheckList items={agenda.bullets} tone="dark" className="mt-8" />
      </div>
      <AgendaDay demo={agenda.demo} className="min-w-0" />
    </Section>
  );
}
