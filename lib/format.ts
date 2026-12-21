import type { DurationEstimate } from "@/lib/calculator";
import type { Locale, PluralForms } from "@/lib/content/types";

export function interpolate(
  template: string,
  values: Record<string, string | number>,
): string {
  return template.replace(/\{(\w+)\}/g, (_, key: string) =>
    key in values ? String(values[key]) : `{${key}}`,
  );
}

export function numberLocale(locale: Locale): string {
  return locale === "fr" ? "fr-FR" : "en-US";
}

export function formatNumber(value: number, locale: Locale): string {
  return new Intl.NumberFormat(numberLocale(locale), {
    maximumFractionDigits: 0,
  }).format(value);
}

export function formatDuration(
  duration: DurationEstimate,
  forms: PluralForms,
  locale: Locale,
): string {
  const category = new Intl.PluralRules(locale).select(duration.count);
  const template = forms[category] ?? forms.other;
  return interpolate(template, { n: formatNumber(duration.count, locale) });
}

export function formatCostRange(
  cost: { min: number; max: number },
  template: string,
  currency: string,
  locale: Locale,
): string {
  return interpolate(template, {
    min: formatNumber(cost.min, locale),
    max: formatNumber(cost.max, locale),
    currency,
  });
}
