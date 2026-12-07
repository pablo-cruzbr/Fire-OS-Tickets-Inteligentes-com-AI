import type { JSX } from "react";
import { Section, SectionHeading } from "@/components/ui";
import { bookingDemo } from "@/features/landing/content";
import { BookingPhone } from "@/features/landing/mocks/BookingPhone";
import { PhoneFrame } from "@/features/landing/mocks/PhoneFrame";
import { WhatsAppBubble } from "@/features/landing/mocks/WhatsAppBubble";
import { clientSection as s } from "../content";
import { FeatureList } from "../FeatureList";

export function ClientSection(): JSX.Element {
  return (
    <Section id="para-o-cliente" tone="papel" containerClassName="grid items-center gap-14 lg:grid-cols-[1.1fr_.9fr] lg:gap-16">
      <div>
        <SectionHeading id="para-o-cliente" eyebrow={s.eyebrow} title={s.title} lead={s.lead} />
        <FeatureList items={s.items} tone="poste" className="mt-10" />
      </div>

      <figure className="relative mx-auto flex w-full max-w-[340px] flex-col items-center">
        <PhoneFrame label={s.phoneLabel}>
          <BookingPhone content={bookingDemo} />
        </PhoneFrame>
        <WhatsAppBubble
          compact
          message={{
            contactName: bookingDemo.whatsapp.contactName,
            lines: [bookingDemo.whatsapp.reminder],
            time: s.reminderTime,
            quickReplies: bookingDemo.whatsapp.quickReplies,
          }}
          className="mt-6 max-w-[300px]"
        />
        <figcaption className="mt-5 text-center text-sm text-muted">{s.caption}</figcaption>
      </figure>
    </Section>
  );
}
