import type { JSX } from "react";
import { TbBrandWhatsapp, TbPlus } from "react-icons/tb";
import { ButtonLink, Section, SectionHeading } from "@/components/ui";
import { faq } from "@/features/landing/content";

const paragraphs = (answer: string) => answer.split("\n\n").filter(Boolean);

export function FaqSection(): JSX.Element {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.items.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: { "@type": "Answer", text: item.a },
    })),
  };

  return (
    <Section id="perguntas" tone="card" containerClassName="grid gap-12 lg:grid-cols-[.8fr_1.2fr] lg:gap-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\u003c") }}
      />
      <div className="flex flex-col items-start gap-8 self-start lg:sticky lg:top-24">
        <SectionHeading id="perguntas" eyebrow={faq.eyebrow} title={faq.title} lead={faq.lead} />
        <ButtonLink href={faq.contactCta.href} variant="secondary" size="lg">
          <TbBrandWhatsapp aria-hidden="true" className="h-5 w-5 text-ok" />
          {faq.contactCta.label}
        </ButtonLink>
      </div>

      <div className="border-t border-line">
        {faq.items.map((item) => (
          <details key={item.q} name="faq" className="group border-b border-line">
            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 py-4 font-bold text-ink transition-colors hover:text-couro [&::-webkit-details-marker]:hidden">
              <span className="text-[1.0625rem] leading-snug">{item.q}</span>
              <span
                aria-hidden="true"
                className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line-strong text-couro transition-colors group-open:border-couro group-open:bg-couro group-open:text-card"
              >
                <TbPlus className="h-4 w-4 group-open:rotate-45 motion-safe:transition-transform motion-safe:duration-200" />
              </span>
            </summary>
            <div className="max-w-2xl pr-12">
              {paragraphs(item.a).map((p) => (
                <p key={p} className="pb-5 text-body">
                  {p}
                </p>
              ))}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}
