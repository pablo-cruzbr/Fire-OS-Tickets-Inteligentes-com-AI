"use client";

import { useState, type JSX, type ReactNode } from "react";
import { TbArrowRight, TbCheck, TbHeadset, TbUserPlus } from "react-icons/tb";
import { pricing, type ImageRef, type Plan } from "@/features/landing/content";
import Image from "next/image";
import { cn } from "@/lib/cn";
import { annualPerMonth, annualTotal, fill, formatBRL } from "@/lib/format";
import { V2Checks, V2Heading, v2ButtonClasses } from "../components/ui";

type Billing = "monthly" | "annual";

function splitCurrency(value: number): [string, string] {
  const formatted = formatBRL(value);
  const match = formatted.match(/^(\D*?)\s*([\d.,]+)$/u);
  return match ? [match[1].trim(), match[2]] : ["", formatted];
}

function BillingOption({
  value,
  billing,
  onChange,
  children,
}: {
  value: Billing;
  billing: Billing;
  onChange: (b: Billing) => void;
  children: ReactNode;
}): JSX.Element {
  return (
    <label className="relative inline-flex">
      <input
        type="radio"
        name="billing-v2"
        value={value}
        checked={billing === value}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        className={cn(
          "inline-flex min-h-11 cursor-pointer select-none items-center gap-2 rounded-full px-5 text-sm font-bold text-smoke transition-colors duration-300",
          "hover:text-cream peer-checked:bg-brass peer-checked:text-espresso peer-checked:shadow-[0_8px_24px_-10px_rgb(217_163_91/.7)]",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-brass",
        )}
      >
        {children}
      </span>
    </label>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }): JSX.Element {
  const annual = billing === "annual";
  const hi = !!plan.highlighted;
  const [currency, amount] = splitCurrency(annual ? annualPerMonth(plan.monthly) : plan.monthly);

  return (
    <article
      aria-labelledby={`plano-v2-${plan.id}`}
      className={cn(
        "relative flex flex-col rounded-[26px] p-7 transition-[transform,box-shadow,border-color] duration-500 motion-safe:hover:-translate-y-1",
        hi
          ? "bg-[linear-gradient(170deg,#3a2416_0%,#2a1a10_45%,#1a100a_100%)] shadow-glow ring-1 ring-brass/70 xl:-my-4 xl:py-11"
          : "bg-walnut/60 ring-1 ring-cream/10 hover:ring-cream/25",
      )}
    >
      {hi ? (
        <>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-8 -top-px h-px bg-linear-to-r from-transparent via-brass to-transparent"
          />
          <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-brass px-4 py-1 text-xs font-bold text-espresso shadow-[0_8px_24px_-8px_rgb(217_163_91/.8)]">
            {pricing.highlightBadge}
          </p>
        </>
      ) : null}

      <h3 id={`plano-v2-${plan.id}`} className={cn("font-display text-h3", hi ? "text-brass" : "text-cream")}>
        {plan.name}
      </h3>
      <p className="mt-1 min-h-[3em] text-sm text-smoke">{plan.audience}</p>

      <div className="mt-6">
        <p className="flex items-baseline gap-1 text-cream">
          <span className="self-start pt-1.5 text-lg font-bold text-smoke">{currency}</span>
          <span className="font-display text-price tabular-nums">{amount}</span>
          <span className="text-sm font-semibold text-smoke">{pricing.perMonth}</span>
        </p>
        {annual ? (
          <p className="mt-2 text-sm text-smoke">
            {fill(pricing.annualNote, { total: formatBRL(annualTotal(plan.monthly)) })}
            <br />
            <span className="font-bold text-brass">{fill(pricing.annualSaving, { valor: formatBRL(plan.monthly * 2) })}</span>
          </p>
        ) : (
          <p className="mt-2 text-sm text-smoke">
            {pricing.monthlyNote}
            <br />
            <span aria-hidden="true">&nbsp;</span>
          </p>
        )}
      </div>

      <a
        href={plan.cta.href}
        className={v2ButtonClasses(
          hi ? "brass" : "outlineCream",
          "md",
          "mt-6 w-full",
        )}
      >
        {plan.cta.label}
        <TbArrowRight aria-hidden="true" className="h-4 w-4" />
      </a>

      <hr className="my-6 border-cream/10" />

      <p className="text-sm font-bold text-cream">{plan.barbers}</p>
      <p className="mt-1 text-sm font-bold text-cream">{plan.reminders}</p>
      {plan.includesPrevious ? <p className="mt-4 text-sm text-smoke">{plan.includesPrevious}</p> : null}
      <ul className="mt-3 space-y-2.5 text-sm text-cream/90">
        {plan.features.map((f) => (
          <li key={f} className="flex gap-2.5">
            <TbCheck aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
            {f}
          </li>
        ))}
      </ul>
      <p className="mt-auto flex items-center gap-2 pt-6 text-sm text-smoke">
        <TbHeadset aria-hidden="true" className="h-4 w-4 text-brass" />
        {plan.support}
      </p>
    </article>
  );
}

export function PricingV2({ backdrop }: { backdrop?: ImageRef | null }): JSX.Element {
  const [billing, setBilling] = useState<Billing>("monthly");

  return (
    <section id="planos" aria-labelledby="planos-title" className="relative isolate overflow-hidden bg-espresso py-24 md:py-32">
      {backdrop ? (
        <div aria-hidden="true" className="absolute inset-x-0 top-0 -z-20 h-[36rem]">
          <Image src={backdrop.src} alt="" fill sizes="100vw" className="object-cover opacity-45 sepia-[.3]" />
          <div className="absolute inset-0 bg-linear-to-b from-espresso/60 via-espresso/80 to-espresso" />
        </div>
      ) : null}
      <div aria-hidden="true" className="bg-film-grain pointer-events-none absolute inset-0 -z-10 opacity-50" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 -z-10 h-[40rem] w-[70rem] max-w-[160vw] -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgb(122_42_30/.45),transparent_65%)]"
      />

      <div className="container-page">
        <V2Heading id="planos" align="center" eyebrow={pricing.eyebrow} title={pricing.title} lead={pricing.lead} />

        <fieldset className="mt-10 flex justify-center">
          <legend className="sr-only">{pricing.billing.legend}</legend>
          <div className="inline-flex flex-wrap justify-center gap-1 rounded-full bg-walnut/80 p-1 ring-1 ring-cream/10">
            <BillingOption value="monthly" billing={billing} onChange={setBilling}>
              {pricing.billing.monthly}
            </BillingOption>
            <BillingOption value="annual" billing={billing} onChange={setBilling}>
              {pricing.billing.annual}
              <span className="rounded-full bg-oxblood px-2 py-0.5 text-[0.6875rem] font-bold text-cream">
                {pricing.billing.annualBadge}
              </span>
            </BillingOption>
          </div>
        </fieldset>
        <p className="sr-only" aria-live="polite">
          {billing === "annual" ? pricing.srAnnual : pricing.srMonthly}
        </p>

        <div className="mt-16 grid items-stretch gap-5 md:grid-cols-2 xl:grid-cols-4">
          {pricing.plans.map((plan) => (
            <PlanCard key={plan.id} plan={plan} billing={billing} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center gap-5 text-center">
          <p className="inline-flex items-center gap-2 text-sm font-semibold text-cream">
            <TbUserPlus aria-hidden="true" className="h-5 w-5 text-brass" />
            {fill(pricing.extraBarber.label, { preco: formatBRL(pricing.extraBarber.price) })}
          </p>
          <V2Checks items={pricing.trialFacts} className="justify-center" />
        </div>
      </div>
    </section>
  );
}
