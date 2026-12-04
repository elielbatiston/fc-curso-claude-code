const LOCALE_BY_CURRENCY: Readonly<Record<string, string>> = {
  BRL: "pt-BR",
  USD: "en-US",
};

const DEFAULT_LOCALE = "en-US";

/**
 * Formats an integer amount in minor units (cents) as a localized price.
 * The locale is chosen from the currency (BRL → pt-BR, USD → en-US),
 * falling back to en-US for other ISO 4217 codes.
 */
export function formatPrice(cents: number, currency: string): string {
  if (!Number.isSafeInteger(cents)) {
    throw new RangeError(`cents must be a safe integer, received ${cents}`);
  }

  const code = currency.trim().toUpperCase();
  const locale = LOCALE_BY_CURRENCY[code] ?? DEFAULT_LOCALE;

  const formatter = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
  });

  const fractionDigits = formatter.resolvedOptions().maximumFractionDigits ?? 2;
  // Normalise -0 so zero never renders with a minus sign.
  const amount = cents === 0 ? 0 : cents / 10 ** fractionDigits;

  return formatter.format(amount);
}
