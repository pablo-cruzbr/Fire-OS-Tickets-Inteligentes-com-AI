const brlInteger = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 0,
  maximumFractionDigits: 2,
});

const brlDecimal = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

/** R$ 55 · R$ 82,50 · R$ 1.690 — no cents when the value is a whole number. */
export function formatBRL(value: number): string {
  return Number.isInteger(value) ? brlInteger.format(value) : brlDecimal.format(value);
}

/** Annual plan = 10 monthly payments (2 months free), shown per month. */
export function annualPerMonth(monthly: number): number {
  return Math.round(((monthly * 10) / 12) * 100) / 100;
}

/** Total charged once a year for the annual plan. */
export function annualTotal(monthly: number): number {
  return monthly * 10;
}

/** Replaces every `{key}` in the template with the matching value; unknown keys are left as-is. */
export function fill(template: string, vars: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    Object.prototype.hasOwnProperty.call(vars, key) ? String(vars[key]) : match,
  );
}
