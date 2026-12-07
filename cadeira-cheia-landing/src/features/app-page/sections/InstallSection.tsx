import type { JSX } from "react";
import { TbBrandAndroid, TbBrandApple, TbBrandChrome, TbBrandSafari, TbDotsVertical, TbShare2 } from "react-icons/tb";
import { Section, SectionHeading } from "@/components/ui";
import { install as s, type InstallGuide } from "../content";

const guideIcons = {
  iphone: { device: TbBrandApple, browser: TbBrandSafari, action: TbShare2 },
  android: { device: TbBrandAndroid, browser: TbBrandChrome, action: TbDotsVertical },
} as const;

function GuideCard({ guide }: { guide: InstallGuide }): JSX.Element {
  const icons = guideIcons[guide.id];
  const DeviceIcon = icons.device;
  const BrowserIcon = icons.browser;
  const ActionIcon = icons.action;
  return (
    <article
      aria-labelledby={`instalar-${guide.id}`}
      className="flex flex-col rounded-card border border-line bg-card p-6 shadow-card md:p-8"
    >
      <div className="flex items-center gap-3">
        <span aria-hidden className="grid h-11 w-11 place-items-center rounded-tile bg-ink text-papel">
          <DeviceIcon className="h-6 w-6" />
        </span>
        <div>
          <h3 id={`instalar-${guide.id}`} className="text-h3">
            {guide.title}
          </h3>
          <p className="flex items-center gap-1.5 text-sm font-semibold text-muted">
            <BrowserIcon aria-hidden className="h-4 w-4" />
            pelo {guide.browser}
          </p>
        </div>
      </div>
      <ol className="mt-6 flex flex-col gap-4">
        {guide.steps.map((step, i) => (
          <li key={step} className="flex items-start gap-3.5">
            <span
              aria-hidden
              className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line-strong font-display text-lg leading-none text-couro"
            >
              {i + 1}
            </span>
            <span className="pt-1 text-body">
              {step}
              {i === 1 ? (
                <ActionIcon
                  aria-hidden
                  className="ml-1.5 inline h-[18px] w-[18px] -translate-y-px rounded bg-papel p-0.5 text-ink ring-1 ring-line"
                />
              ) : null}
            </span>
          </li>
        ))}
      </ol>
    </article>
  );
}

export function InstallSection(): JSX.Element {
  return (
    <Section id="como-instalar" tone="papel">
      <SectionHeading id="como-instalar" eyebrow={s.eyebrow} title={s.title} lead={s.lead} align="center" />
      <ul className="mx-auto mt-8 flex max-w-3xl flex-col gap-2 text-center text-sm text-body sm:flex-row sm:justify-center sm:gap-6">
        {s.who.map((w) => (
          <li key={w.label}>
            <strong className="font-bold text-ink">{w.label}:</strong> {w.text}
          </li>
        ))}
      </ul>
      <div className="mx-auto mt-10 grid max-w-5xl gap-4 md:grid-cols-2">
        {s.guides.map((g) => (
          <GuideCard key={g.id} guide={g} />
        ))}
      </div>
    </Section>
  );
}
