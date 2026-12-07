"use client";

import { useState, type ReactNode } from "react";
import { TbHeadset, TbUserPlus } from "react-icons/tb";
import { Badge, ButtonLink, CheckList, Section, SectionHeading, VisuallyHidden } from "@/components/ui";
import { pricing, type Plan } from "@/features/landing/content";
import { cn } from "@/lib/cn";
import { annualPerMonth, annualTotal, fill, formatBRL } from "@/lib/format";

type Billing = "monthly" | "annual";

/** "R$ 82,50" → ["R$", "82,50"] so the currency sign can be set smaller than the amount. */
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
}) {
  return (
    <label className="relative inline-flex">
      <input
        type="radio"
        name="billing"
        value={value}
        checked={billing === value}
        onChange={() => onChange(value)}
        className="peer sr-only"
      />
      <span
        className={cn(
          "inline-flex min-h-11 select-none items-center gap-2 rounded-chip px-5 text-sm font-bold text-body transition-colors",
          "hover:text-ink peer-checked:bg-ink peer-checked:text-papel peer-checked:shadow-card",
          "peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-poste",
          "cursor-pointer",
        )}
      >
        {children}
      </span>
    </label>
  );
}

function PlanCard({ plan, billing }: { plan: Plan; billing: Billing }) {
  const annual = billing === "annual";
  const [currency, amount] = splitCurrency(annual ? annualPerMonth(plan.monthly) : plan.monthly);

  return (
    <article
      aria-labelledby={`plano-${plan.id}`}
      className={cn(
        "relative flex flex-col rounded-card bg-card p-6",
        plan.highlighted ? "border-2 border-couro shadow-lift" : "border border-line shadow-card",
      )}
    >
      {plan.highlighted && (
        <p className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-chip bg-couro px-3.5 py-1 text-xs font-bold text-card shadow-card">
          {pricing.highlightBadge}
        </p>
      )}

      <h3 id={`plano-${plan.id}`} className="text-h3">
        {plan.name}
      </h3>
      <p className="mt-1 min-h-[3em] text-sm text-muted">{plan.audience}</p>

      <div className="mt-5">
        <p className="flex items-baseline gap-1 text-ink">
          <span className="self-start pt-1.5 text-lg font-bold">{currency}</span>
          <span className="font-display text-price tabular-nums">{amount}</span>
          <span className="text-sm font-semibold text-muted">{pricing.perMonth}</span>
        </p>
        <div className="mt-2 min-h-[3.25rem] text-sm">
          {annual ? (
            <>
              <p className="text-muted">{fill(pricing.annualNote, { total: formatBRL(annualTotal(plan.monthly)) })}</p>
              <Badge tone="ok" className="mt-1.5">
                {fill(pricing.annualSaving, { valor: formatBRL(plan.monthly * 2) })}
              </Badge>
            </>
          ) : (
            <p className="text-muted">{pricing.monthlyNote}</p>
          )}
        </div>
      </div>

      <ButtonLink
        href={plan.cta.href}
        variant={plan.highlighted ? "primary" : "secondary"}
        className="mt-5 w-full"
      >
        {plan.cta.label}
      </ButtonLink>

      <hr className="my-6 border-line" />

      <p className="text-sm font-bold text-ink">{plan.barbers}</p>
      <p className="mt-0.5 text-sm font-bold text-ink">{plan.reminders}</p>
      {plan.includesPrevious && <p className="mt-4 text-sm text-muted">{plan.includesPrevious}</p>}
      <CheckList items={plan.features} className="mt-3 text-sm" />

      <p className="mt-auto flex items-center gap-2 pt-6 text-sm text-muted">
        <TbHeadset aria-hidden className="h-4 w-4 shrink-0 text-poste" />
        {plan.support}
      </p>
    </article>
  );
}

export function PricingSection() {
  const [billing, setBilling] = useState<Billing>("monthly");
  const [changed, setChanged] = useState(false);

  const onChange = (b: Billing) => {
    setBilling(b);
    setChanged(true);
  };

  return (
    <Section id="planos" tone="papel">
      <SectionHeading
        id="planos"
        eyebrow={pricing.eyebrow}
        title={pricing.title}
        lead={pricing.lead}
        align="center"
        className="mx-auto"
      />

      <fieldset className="mt-10 flex justify-center">
        <VisuallyHidden as="legend">{pricing.billing.legend}</VisuallyHidden>
        <div className="inline-flex items-center gap-1 rounded-chip border border-line bg-card p-1 shadow-card">
          <BillingOption value="monthly" billing={billing} onChange={onChange}>
            {pricing.billing.monthly}
          </BillingOption>
          <BillingOption value="annual" billing={billing} onChange={onChange}>
            {pricing.billing.annual}
            <Badge tone="ok">{pricing.billing.annualBadge}</Badge>
          </BillingOption>
        </div>
      </fieldset>
      <p className="sr-only" aria-live="polite" aria-atomic="true">
        {changed ? (billing === "monthly" ? pricing.srMonthly : pricing.srAnnual) : ""}
      </p>

      <div className="mt-12 grid items-stretch gap-4 md:grid-cols-2 xl:grid-cols-4">
        {pricing.plans.map((plan) => (
          <PlanCard key={plan.id} plan={plan} billing={billing} />
        ))}
      </div>

      <div className="mt-10 flex flex-col items-center gap-4 text-center">
        <p className="inline-flex items-center gap-2 rounded-chip border border-line bg-card px-4 py-2 text-sm font-semibold text-ink">
          <TbUserPlus aria-hidden className="h-4 w-4 text-couro" />
          {fill(pricing.extraBarber.label, { preco: formatBRL(pricing.extraBarber.price) })}
        </p>
        <CheckList items={pricing.trialFacts} inline className="justify-center" />
      </div>
    </Section>
  );
}
